<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\UserPoint;
use App\Models\PointTransaction;
use App\Models\KopsisMenu;
use App\Models\Redemption;
use App\Services\PointService;
use Illuminate\Support\Str;
use Carbon\Carbon;

class PointController extends Controller
{
    protected PointService $pointService;

    public function __construct(PointService $pointService)
    {
        $this->pointService = $pointService;
    }

    /**
     * GET /api/points
     * Get current user's point balance and recent transactions.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        // Only verified students/teachers can access points
        if (!in_array($user->role, ['student', 'teacher']) || $user->status !== 'verified') {
            return response()->json(['message' => 'Fitur poin hanya untuk pengguna terverifikasi'], 403);
        }

        $userPoint = UserPoint::firstOrCreate(
            ['user_id' => $user->id],
            ['total_points' => 0]
        );

        $recentTransactions = PointTransaction::where('user_id', $user->id)
            ->latest()
            ->take(5)
            ->get();

        // Dynamically check and expire any pending redemptions that have timed out
        $pendingRedemptions = Redemption::where('user_id', $user->id)
            ->where('status', 'pending')
            ->get();

        foreach ($pendingRedemptions as $redemption) {
            if (Carbon::now()->isAfter($redemption->expires_at)) {
                $this->pointService->refundRedemption($redemption);
            }
        }

        // Re-fetch the user point balance just in case a refund occurred
        $userPoint->refresh();

        // Fetch the currently active (unexpired) redemption, if any
        $activeRedemption = Redemption::where('user_id', $user->id)
            ->where('status', 'pending')
            ->with('kopsisMenu')
            ->first();

        return response()->json([
            'total_points' => $userPoint->total_points,
            'recent_transactions' => $recentTransactions,
            'active_redemption' => $activeRedemption,
        ]);
    }

    /**
     * GET /api/points/history
     * Get full paginated transaction history.
     */
    public function history(Request $request)
    {
        $user = $request->user();

        $transactions = PointTransaction::where('user_id', $user->id)
            ->latest()
            ->paginate(15);

        return response()->json($transactions);
    }

    /**
     * POST /api/redeem
     * Redeem a kopsis menu item.
     */
    public function redeem(Request $request)
    {
        $user = $request->user();

        if (!in_array($user->role, ['student', 'teacher']) || $user->status !== 'verified') {
            return response()->json(['message' => 'Fitur poin hanya untuk pengguna terverifikasi'], 403);
        }

        $request->validate([
            'kopsis_menu_id' => 'required|exists:kopsis_menus,id',
        ]);

        $menu = KopsisMenu::findOrFail($request->kopsis_menu_id);

        // Check menu is active
        if (!$menu->is_active) {
            return response()->json(['message' => 'Menu ini tidak tersedia saat ini'], 400);
        }

        // Check stock
        if ($menu->stock !== -1 && $menu->stock <= 0) {
            return response()->json(['message' => 'Stok menu ini sudah habis'], 400);
        }

        // Check user has enough points
        $userPoint = UserPoint::firstOrCreate(
            ['user_id' => $user->id],
            ['total_points' => 0]
        );

        if ($userPoint->total_points < $menu->points_required) {
            return response()->json(['message' => 'Poin kamu tidak cukup untuk menukarkan menu ini'], 400);
        }

        // Generate unique QR token
        $qrToken = 'SIGMA-RDM-' . Str::uuid();

        // Deduct points
        $this->pointService->awardPoints(
            $user->id,
            null,
            -$menu->points_required,
            "Penukaran: {$menu->name}",
            'redeemed',
            'Penukaran Poin Berhasil 🎉',
            "Kamu berhasil menukarkan {$menu->points_required} poin dengan '{$menu->name}' di Kopsis. Selamat menikmati! 🎉"
        );

        // Decrease stock if not unlimited
        if ($menu->stock !== -1) {
            $menu->decrement('stock');
        }

        // Create redemption record with 15 minute expiry
        $redemption = Redemption::create([
            'user_id'        => $user->id,
            'kopsis_menu_id' => $menu->id,
            'points_spent'   => $menu->points_required,
            'qr_token'       => $qrToken,
            'status'         => 'pending',
            'expires_at'     => Carbon::now()->addMinutes(15),
        ]);

        return response()->json([
            'message'    => 'Penukaran berhasil! Tunjukkan QR code ke petugas kopsis.',
            'redemption' => $redemption->load('kopsisMenu'),
            'qr_token'   => $qrToken,
            'expires_at' => $redemption->expires_at->toISOString(),
        ]);
    }

    /**
     * POST /api/redeem/verify
     * Kopsis operator scans QR code to verify redemption.
     */
    public function verify(Request $request)
    {
        $user = $request->user();

        // Only kopsis operators and admins can verify
        if (!in_array($user->role, ['kopsis', 'admin'])) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'qr_token' => 'required|string',
        ]);

        $redemption = Redemption::with(['user', 'kopsisMenu'])
            ->where('qr_token', $request->qr_token)
            ->first();

        if (!$redemption) {
            return response()->json([
                'success' => false,
                'message' => 'Token tidak valid atau tidak ditemukan.',
            ], 404);
        }

        // Check if already used
        if ($redemption->status === 'used') {
            return response()->json([
                'success' => false,
                'message' => 'QR code ini sudah pernah digunakan.',
            ], 400);
        }

        // Check if expired
        if ($redemption->status === 'expired' || Carbon::now()->isAfter($redemption->expires_at)) {
            // Auto-refund if still pending and just now expired
            if ($redemption->status === 'pending') {
                $this->pointService->refundRedemption($redemption);
            }
            return response()->json([
                'success' => false,
                'message' => 'QR code ini sudah kedaluwarsa. Poin telah dikembalikan.',
            ], 400);
        }

        // Mark as used
        $redemption->update([
            'status'  => 'used',
            'used_at' => Carbon::now(),
        ]);

        return response()->json([
            'success'     => true,
            'message'     => 'Penukaran berhasil diverifikasi!',
            'user_name'   => $redemption->user->name,
            'menu_name'   => $redemption->kopsisMenu->name,
            'points_spent' => $redemption->points_spent,
        ]);
    }

    /**
     * GET /api/kopsis-menus
     * List active kopsis menus for the redemption catalog.
     */
    public function menus()
    {
        $menus = KopsisMenu::where('is_active', true)
            ->orderBy('points_required')
            ->get();

        return response()->json($menus);
    }
}
