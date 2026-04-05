<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Notification;
use App\Models\Report;
use App\Models\Category;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /**
     * Get notifications for the logged-in user (student/teacher)
     */
    public function userNotifications(Request $request)
    {
        $user = $request->user();

        $notifications = Notification::where('user_id', $user->id)
            ->with('report.category')
            ->orderBy('created_at', 'desc')
            ->take(20)
            ->get();

        $unreadCount = Notification::where('user_id', $user->id)
            ->where('is_read', false)
            ->count();

        return response()->json([
            'notifications' => $notifications,
            'unread_count' => $unreadCount,
        ]);
    }

    /**
     * Mark a notification as read
     */
    public function markRead(Request $request, $id)
    {
        $user = $request->user();
        $notification = Notification::where('id', $id)
            ->where('user_id', $user->id)
            ->firstOrFail();
        $notification->update(['is_read' => true]);
        return response()->json(['message' => 'Marked as read']);
    }

    /**
     * Mark all notifications as read
     */
    public function markAllRead(Request $request)
    {
        $user = $request->user();
        Notification::where('user_id', $user->id)
            ->where('is_read', false)
            ->update(['is_read' => true]);
        return response()->json(['message' => 'All marked as read']);
    }

    /**
     * Get notifications for admin (new reports incoming to their division)
     */
    public function adminNotifications(Request $request)
    {
        $user = $request->user();

        if (!in_array($user->role, ['admin', 'tatib', 'bk', 'osis', 'sarpras'])) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Build query for recent reports
        $query = Report::with(['category', 'user'])
            ->orderBy('created_at', 'desc')
            ->take(15);

        if ($user->role === 'admin') {
            // Super admin sees all
        } else {
            // Division head sees only their division's reports
            $query->whereHas('category', function ($q) use ($user) {
                $q->where('handled_by', $user->role);
            });
        }

        $recentReports = $query->get()->map(function ($report) {
            return [
                'id'         => $report->id,
                'title'      => $report->title,
                'status'     => $report->status,
                'category'   => $report->category->name ?? '-',
                'reporter'   => $report->is_anonymous ? 'Anonim' : ($report->user->name ?? 'Unknown'),
                'created_at' => $report->created_at,
            ];
        });

        // Unread: pending reports in last 7 days
        $unreadQuery = Report::where('status', 'pending')
            ->where('created_at', '>=', now()->subDays(7));

        if ($user->role !== 'admin') {
            $unreadQuery->whereHas('category', function ($q) use ($user) {
                $q->where('handled_by', $user->role);
            });
        }

        $unreadCount = $unreadQuery->count();

        return response()->json([
            'recent_reports' => $recentReports,
            'unread_count'   => $unreadCount,
        ]);
    }
}
