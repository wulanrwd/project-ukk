<?php

namespace App\Services;

use App\Models\User;
use App\Models\UserPoint;
use App\Models\PointTransaction;
use App\Models\Notification;
use App\Models\Redemption;

class PointService
{
    /**
     * Award (or deduct) points to a user and create a notification.
     *
     * @param int      $userId              The user receiving points
     * @param int|null $reportId            Related report ID (null for redemptions)
     * @param int      $change              Point change (positive = earn, negative = deduct)
     * @param string   $reason              Human-readable reason stored in transaction
     * @param string   $type                Transaction type: 'earned', 'deducted', 'redeemed'
     * @param string   $notificationTitle   Title for the notification
     * @param string   $notificationMessage Message for the notification
     */
    public function awardPoints(
        int $userId,
        ?int $reportId,
        int $change,
        string $reason,
        string $type,
        string $notificationTitle,
        string $notificationMessage
    ): void {
        // Create or get the user's point record (on-demand creation)
        $userPoint = UserPoint::firstOrCreate(
            ['user_id' => $userId],
            ['total_points' => 0]
        );

        // Update balance
        $userPoint->increment('total_points', $change);

        // Create ledger entry
        PointTransaction::create([
            'user_id'   => $userId,
            'report_id' => $reportId,
            'change'    => $change,
            'reason'    => $reason,
            'type'      => $type,
        ]);

        // Send notification to the user using the existing notification pattern
        Notification::create([
            'user_id'   => $userId,
            'report_id' => $reportId,
            'type'      => 'point_update',
            'title'     => $notificationTitle,
            'message'   => $notificationMessage,
        ]);

        // Check point floor: flag user if total_points <= -50
        if ($change < 0) {
            $this->checkPointFloor($userId, $userPoint->fresh());
        }
    }

    /**
     * Check if the user has crossed the -50 point threshold.
     * If so, flag the user and notify all super admins.
     */
    private function checkPointFloor(int $userId, UserPoint $userPoint): void
    {
        $user = User::find($userId);
        if (!$user) return;

        // Only flag if threshold is crossed AND user is not already flagged
        if ($userPoint->total_points <= -50 && !$user->is_flagged) {
            $user->update(['is_flagged' => true]);

            // Notify all super admins
            $admins = User::where('role', 'admin')->get();
            foreach ($admins as $admin) {
                Notification::create([
                    'user_id'   => $admin->id,
                    'report_id' => null,
                    'type'      => 'user_flagged',
                    'title'     => 'Peringatan: Pengguna Perlu Ditinjau',
                    'message'   => "⚠️ Pengguna '{$user->name}' telah mencapai batas minimum poin (-50). Akun ini perlu ditinjau.",
                ]);
            }
        }
    }

    /**
     * Refund points for an expired redemption.
     */
    public function refundRedemption(Redemption $redemption): void
    {
        if ($redemption->status !== 'pending') return;

        $redemption->update(['status' => 'expired']);

        $userPoint = UserPoint::firstOrCreate(
            ['user_id' => $redemption->user_id],
            ['total_points' => 0]
        );
        $userPoint->increment('total_points', $redemption->points_spent);

        PointTransaction::create([
            'user_id'   => $redemption->user_id,
            'report_id' => null,
            'change'    => $redemption->points_spent,
            'reason'    => 'Refund: Penukaran kedaluwarsa',
            'type'      => 'earned',
        ]);

        Notification::create([
            'user_id'   => $redemption->user_id,
            'report_id' => null,
            'type'      => 'point_update',
            'title'     => 'Poin Dikembalikan',
            'message'   => "Penukaran kamu kedaluwarsa. {$redemption->points_spent} poin telah dikembalikan.",
        ]);
    }
}
