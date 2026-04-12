<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Report;
use App\Models\User;
use App\Models\Category;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class AdminController extends Controller
{
    /**
     * Get dashboard statistics
     */
    public function dashboard(Request $request)
    {
        $user = auth()->user();
        if (!in_array($user->role, ['admin', 'tatib', 'bk', 'osis', 'sarpras'])) {
             return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Period filter
        $period = $request->query('period', 'all');
        $dateFrom = $this->getDateFrom($period);

        $reportsQuery = Report::with('category');
        if ($dateFrom) {
            $reportsQuery->where('created_at', '>=', $dateFrom);
        }
        $reports = $reportsQuery->get();
        
        $totalReports = $reports->count();
        $newReports = $reports->where('status', 'pending')->count();
        $inProgressReports = $reports->where('status', 'in_progress')->count();
        $resolvedReports = $reports->where('status', 'resolved')->count();
        $rejectedReports = $reports->where('status', 'rejected')->count();
        $activeUsers = User::whereIn('role', ['student', 'teacher'])->count();

        // Category breakdown for charts (filtered by period)
        $categories = Category::all();
        $categoryLabels = [];
        $categoryCounts = [];
        foreach ($categories as $cat) {
            $categoryLabels[] = $cat->name;
            $countQuery = Report::where('category_id', $cat->id);
            if ($dateFrom) {
                $countQuery->where('created_at', '>=', $dateFrom);
            }
            $categoryCounts[] = $countQuery->count();
        }

        // Recent reports (last 5)
        $recentReportsQuery = Report::with(['category', 'user']);
        if ($dateFrom) {
            $recentReportsQuery->where('created_at', '>=', $dateFrom);
        }
        $recentReports = $recentReportsQuery
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($report) {
                return [
                    'id' => $report->id,
                    'title' => $report->title,
                    'category' => $report->category->name ?? '-',
                    'reporter' => $report->is_anonymous ? 'Anonim' : ($report->user->name ?? 'Unknown'),
                    'date' => $report->created_at->format('d M Y'),
                    'status' => $report->status,
                ];
            });

        return response()->json([
            'stats' => [
                'total' => $totalReports,
                'new' => $newReports,
                'in_progress' => $inProgressReports,
                'resolved' => $resolvedReports,
                'rejected' => $rejectedReports,
                'active_users' => $activeUsers,
            ],
            'category_labels' => $categoryLabels,
            'category_counts' => $categoryCounts,
            'recent_reports' => $recentReports,
        ]);
    }

    /**
     * Helper to compute date from period string
     */
    private function getDateFrom($period)
    {
        $now = Carbon::now();
        switch ($period) {
            case '1d': return $now->copy()->subDay();
            case '7d': return $now->copy()->subDays(7);
            case '30d': return $now->copy()->subDays(30);
            case '180d': return $now->copy()->subDays(180);
            default: return null; // 'all'
        }
    }

    /**
     * Get comprehensive statistics data
     */
    public function statistics(Request $request)
    {
        $user = auth()->user();
        if (!in_array($user->role, ['admin', 'tatib', 'bk', 'osis', 'sarpras'])) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $now = Carbon::now();
        $currentMonth = $now->month;
        $currentYear = $now->year;

        // Period filter
        $period = $request->query('period', 'all');
        $dateFrom = $this->getDateFrom($period);

        // --- Summary Cards ---
        $resolvedQuery = Report::where('status', 'resolved')
            ->whereMonth('updated_at', $currentMonth)
            ->whereYear('updated_at', $currentYear);
        if ($dateFrom) {
            $resolvedQuery->where('created_at', '>=', $dateFrom);
        }
        $resolvedThisMonth = $resolvedQuery->count();

        // 2. Waktu rata-rata penanganan
        $resolvedReportsQuery = Report::where('status', 'resolved')
            ->whereNotNull('created_at')
            ->whereNotNull('updated_at');
        if ($dateFrom) {
            $resolvedReportsQuery->where('created_at', '>=', $dateFrom);
        }
        $resolvedReports = $resolvedReportsQuery->get();
        
        $avgDays = 0;
        if ($resolvedReports->count() > 0) {
            $totalDays = $resolvedReports->sum(function ($report) {
                return $report->created_at->diffInHours($report->updated_at);
            });
            $avgHours = $totalDays / $resolvedReports->count();
            $avgDays = round($avgHours / 24, 1);
        }

        // 3. Kategori laporan terbanyak
        $topCategory = Category::withCount(['reports' => function($q) use ($dateFrom) {
                if ($dateFrom) {
                    $q->where('created_at', '>=', $dateFrom);
                }
            }])
            ->orderByDesc('reports_count')
            ->first();

        // --- Charts Data ---
        // Status distribution
        $statusQuery = function($status) use ($dateFrom) {
            $q = Report::where('status', $status);
            if ($dateFrom) $q->where('created_at', '>=', $dateFrom);
            return $q->count();
        };
        $statusCounts = [
            'pending' => $statusQuery('pending'),
            'in_progress' => $statusQuery('in_progress'),
            'resolved' => $statusQuery('resolved'),
            'rejected' => $statusQuery('rejected'),
        ];

        // Category breakdown
        $categories = Category::all();
        $categoryLabels = [];
        $categoryCounts = [];
        foreach ($categories as $cat) {
            $categoryLabels[] = $cat->name;
            $cq = Report::where('category_id', $cat->id);
            if ($dateFrom) $cq->where('created_at', '>=', $dateFrom);
            $categoryCounts[] = $cq->count();
        }

        // Divisi breakdown
        $divisiData = Category::select('handled_by', DB::raw('count(reports.id) as total'))
            ->leftJoin('reports', function($join) use ($dateFrom) {
                $join->on('categories.id', '=', 'reports.category_id');
                if ($dateFrom) {
                    $join->where('reports.created_at', '>=', $dateFrom);
                }
            })
            ->groupBy('handled_by')
            ->get();

        // Monthly trend (last 6 months)
        $monthlyTrend = [];
        for ($i = 5; $i >= 0; $i--) {
            $date = $now->copy()->subMonths($i);
            $month = $date->month;
            $year = $date->year;
            
            $monthlyTrend[] = [
                'label' => $date->translatedFormat('M Y'),
                'total' => Report::whereMonth('created_at', $month)->whereYear('created_at', $year)->count(),
                'resolved' => Report::where('status', 'resolved')->whereMonth('updated_at', $month)->whereYear('updated_at', $year)->count(),
            ];
        }

        // Total reports & users
        $totalReportsQuery = Report::query();
        if ($dateFrom) $totalReportsQuery->where('created_at', '>=', $dateFrom);
        $totalReports = $totalReportsQuery->count();
        $totalUsers = User::whereIn('role', ['student', 'teacher'])->count();
        $totalAdmins = User::whereNotIn('role', ['student', 'teacher'])->count();

        return response()->json([
            'summary' => [
                'resolved_this_month' => $resolvedThisMonth,
                'avg_handling_days' => $avgDays,
                'top_category' => $topCategory ? $topCategory->name : '-',
                'total_reports' => $totalReports,
                'total_users' => $totalUsers,
                'total_admins' => $totalAdmins,
            ],
            'status_counts' => $statusCounts,
            'category_labels' => $categoryLabels,
            'category_counts' => $categoryCounts,
            'divisi_data' => $divisiData,
            'monthly_trend' => $monthlyTrend,
        ]);
    }

    /**
     * Get all users (super admin only)
     */
    public function listUsers(Request $request)
    {
        $user = auth()->user();
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized. Super Admin only.'], 403);
        }

        $query = User::query();

        // Filter by role type
        if ($request->has('type')) {
            if ($request->type === 'user') {
                $query->whereIn('role', ['student', 'teacher']);
            } elseif ($request->type === 'admin') {
                $query->whereNotIn('role', ['student', 'teacher']);
            }
        }

        // Filter by specific role
        if ($request->has('role') && $request->role !== '') {
            $query->where('role', $request->role);
        }

        // Search by name or identifier
        if ($request->has('search') && $request->search !== '') {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('identifier', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $users = $query->withCount('reports')->latest()->get();

        return response()->json($users);
    }

    /**
     * Create a new admin user (super admin only)
     */
    public function createAdmin(Request $request)
    {
        $user = auth()->user();
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized. Super Admin only.'], 403);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'identifier' => 'required|string|max:255|unique:users,identifier',
            'email' => 'nullable|email|max:255',
            'password' => 'required|string|min:6',
            'role' => ['required', Rule::in(['admin', 'tatib', 'bk', 'sarpras', 'osis', 'kopsis'])],
        ]);

        $newUser = User::create([
            'name' => $request->name,
            'identifier' => $request->identifier,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
        ]);

        return response()->json([
            'message' => 'Admin berhasil ditambahkan',
            'user' => $newUser,
        ], 201);
    }

    /**
     * Delete a user (super admin only)
     */
    public function deleteUser($id)
    {
        $user = auth()->user();
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized. Super Admin only.'], 403);
        }

        $targetUser = User::findOrFail($id);

        // Prevent self-deletion
        if ($targetUser->id === $user->id) {
            return response()->json(['message' => 'Tidak bisa menghapus akun sendiri'], 400);
        }

        $targetUser->delete();

        return response()->json(['message' => 'User berhasil dihapus']);
    }

    /**
     * Delete a report (admin only)
     */
    public function deleteReport($id)
    {
        $user = auth()->user();
        if (!in_array($user->role, ['admin', 'tatib', 'bk', 'osis', 'sarpras'])) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $report = Report::findOrFail($id);
        
        // Delete associated photo if exists
        if ($report->photo_path) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($report->photo_path);
        }
        
        $report->delete();

        return response()->json(['message' => 'Laporan berhasil dihapus']);
    }

    /**
     * Update admin settings
     */
    public function updateSettings(Request $request)
    {
        $user = auth()->user();
        
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'email', Rule::unique('users')->ignore($user->id)],
            'identifier' => ['required', 'string', Rule::unique('users')->ignore($user->id)],
            'password' => 'nullable|string|min:6'
        ]);

        $user->name = $request->name;
        $user->email = $request->email;
        $user->identifier = $request->identifier;
        
        if ($request->filled('password')) {
            $user->password = Hash::make($request->password);
        }

        $user->save();

        return response()->json([
            'message' => 'Settings updated successfully',
            'user' => $user
        ]);
    }

    /**
     * Get list of pending users
     */
    public function listPendingUsers()
    {
        $user = auth()->user();
        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $pendingUsers = User::where('status', 'pending')
                            ->whereIn('role', ['student', 'teacher'])
                            ->with('teacherRoles')
                            ->latest()
                            ->get();

        return response()->json($pendingUsers);
    }

    /**
     * Verify a user
     */
    public function verifyUser($id)
    {
        $admin = auth()->user();
        if ($admin->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $user = User::findOrFail($id);
        $user->update(['status' => 'verified']);

        \App\Models\Notification::create([
            'user_id' => $user->id,
            'report_id' => null,
            'type' => 'profile_verified',
            'title' => 'Profil Anda Telah Diverifikasi',
            'message' => 'Sekarang Anda dapat membuat laporan keluhan pada sistem.',
        ]);

        return response()->json(['message' => 'User berhasil diverifikasi', 'user' => $user]);
    }

    /**
     * Reject a user
     */
    public function rejectUser(Request $request, $id)
    {
        $admin = auth()->user();
        if ($admin->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'reason' => 'required|string'
        ]);

        $user = User::findOrFail($id);
        $user->update(['status' => 'rejected']);

        \App\Models\Notification::create([
            'user_id' => $user->id,
            'report_id' => null,
            'type' => 'profile_rejected',
            'title' => 'Profil Anda Ditolak',
            'message' => 'Data tidak valid, silakan perbaiki profil. Alasan: ' . $request->reason,
        ]);

        return response()->json(['message' => 'User berhasil ditolak', 'user' => $user]);
    }
}
