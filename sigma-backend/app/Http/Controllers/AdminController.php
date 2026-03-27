<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Report;
use App\Models\User;
use App\Models\Category;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class AdminController extends Controller
{
    /**
     * Get dashboard statistics
     */
    public function dashboard()
    {
        $user = auth()->user();
        if (!in_array($user->role, ['admin', 'tatib', 'bk', 'osis', 'sarpras'])) {
             return response()->json(['message' => 'Unauthorized'], 403);
        }

        $reports = Report::with('category')->get();
        
        $totalReports = $reports->count();
        $newReports = $reports->where('status', 'pending')->count();
        $inProgressReports = $reports->where('status', 'in_progress')->count();
        $resolvedReports = $reports->where('status', 'resolved')->count();
        $rejectedReports = $reports->where('status', 'rejected')->count();
        $activeUsers = User::whereIn('role', ['student', 'teacher'])->count();

        // Category breakdown for charts
        $categories = Category::withCount('reports')->get();
        $categoryLabels = $categories->pluck('name')->toArray();
        $categoryCounts = $categories->pluck('reports_count')->toArray();

        // Recent reports (last 5)
        $recentReports = Report::with(['category', 'user'])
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
     * Update admin settings
     */
    public function updateSettings(Request $request)
    {
        $user = auth()->user();
        
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'email', Rule::unique('users')->ignore($user->id)],
            'password' => 'nullable|string|min:6'
        ]);

        $user->name = $request->name;
        $user->email = $request->email;
        
        if ($request->filled('password')) {
            $user->password = Hash::make($request->password);
        }

        $user->save();

        return response()->json([
            'message' => 'Settings updated successfully',
            'user' => $user
        ]);
    }
}
