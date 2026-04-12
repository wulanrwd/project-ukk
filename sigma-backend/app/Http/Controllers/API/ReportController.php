<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Report;
use App\Models\Category;
use App\Models\Notification;
use App\Services\PointService;

class ReportController extends Controller
{
    protected PointService $pointService;

    public function __construct(PointService $pointService)
    {
        $this->pointService = $pointService;
    }

    public function index()
    {
        $user = auth()->user();
        
        if (in_array($user->role, ['student', 'teacher'])) {
            // Regular users only see their own reports
            $reports = Report::with(['category', 'comments.user'])
                ->where('user_id', $user->id)
                ->latest()
                ->get();
        } elseif ($user->role === 'admin') {
            // Super admin sees ALL reports
            $reports = Report::with(['category', 'user', 'comments.user'])
                ->latest()
                ->get();
        } else {
            // Division heads (tatib, bk, sarpras, osis) only see reports
            // whose category is handled by their role
            $reports = Report::with(['category', 'user', 'comments.user'])
                ->whereHas('category', function ($query) use ($user) {
                    $query->where('handled_by', $user->role);
                })
                ->latest()
                ->get();
        }
        
        return response()->json($reports);
    }

    public function store(Request $request)
    {
        $category = Category::findOrFail($request->category_id);

        $rules = [
            'title' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'description' => 'required|string',
            'is_anonymous' => 'boolean'
        ];

        if ($category->requires_photo) {
            $rules['photos'] = 'required|array|min:1|max:3';
            $rules['photos.*'] = 'image|mimes:jpeg,png,jpg|max:2048';
        } else {
            $rules['photos'] = 'nullable|array|max:3';
            $rules['photos.*'] = 'image|mimes:jpeg,png,jpg|max:2048';
        }

        $request->validate($rules);

        $photoPaths = [];
        if ($request->hasFile('photos')) {
            foreach ($request->file('photos') as $photo) {
                $path = $photo->store('reports', 'public');
                $photoPaths[] = $path;
            }
        }

        $report = Report::create([
            'user_id' => auth()->id(),
            'title' => $request->title,
            'category_id' => $request->category_id,
            'description' => $request->description,
            'photo_paths' => count($photoPaths) > 0 ? $photoPaths : null,
            'photo_path' => count($photoPaths) > 0 ? $photoPaths[0] : null, // keep this for backward compatibility
            'is_anonymous' => $request->is_anonymous ?? false,
        ]);

        \App\Models\ActivityLog::create([
            'user_id' => auth()->id(),
            'action' => 'create_report',
            'description' => 'Membuat laporan keluhan baru dengan judul: ' . $request->title
        ]);

        return response()->json(['message' => 'Report submitted successfully', 'data' => $report], 201);
    }

    public function show($id)
    {
        $report = Report::with(['category', 'user', 'comments.user'])->findOrFail($id);
        
        $user = auth()->user();
        
        // Owner can always view
        if ($report->user_id === $user->id) {
            return response()->json($report);
        }
        
        // Admin can view all
        if ($user->role === 'admin') {
            return response()->json($report);
        }
        
        // Division heads can view reports in their category
        if (in_array($user->role, ['tatib', 'bk', 'osis', 'sarpras'])) {
            if ($report->category && $report->category->handled_by === $user->role) {
                return response()->json($report);
            }
        }

        return response()->json(['message' => 'Unauthorized'], 403);
    }

    public function addComment(Request $request, $id)
    {
        $request->validate([
            'body' => 'required|string'
        ]);

        $report = Report::findOrFail($id);

        $comment = $report->comments()->create([
            'user_id' => auth()->id(),
            'body' => $request->body,
        ]);

        if (auth()->user()->role !== 'student' && auth()->user()->role !== 'teacher') {
            Notification::create([
                'user_id' => $report->user_id,
                'report_id' => $report->id,
                'type' => 'new_comment',
                'title' => 'Pesan Baru dari Admin',
                'message' => 'Admin membalas laporan #'.$report->id.' Anda.',
            ]);
        }

        return response()->json(['message' => 'Comment added', 'comment' => $comment->load('user')], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $rules = [
            'status' => 'required|in:pending,in_progress,resolved,rejected',
            'response' => 'nullable|string',
        ];

        // Validate rejection_reason when status is rejected
        if ($request->status === 'rejected') {
            $rules['rejection_reason'] = 'required|in:unproven,irrelevant,fake';
        }

        $request->validate($rules);

        $user = auth()->user();
        $report = Report::with(['category', 'user'])->findOrFail($id);
        
        // Only admin or the responsible division head can update status
        if ($user->role === 'admin') {
            // Admin can update any report
        } elseif (in_array($user->role, ['tatib', 'bk', 'osis', 'sarpras'])) {
            if (!$report->category || $report->category->handled_by !== $user->role) {
                return response()->json(['message' => 'Anda tidak bertanggung jawab atas laporan ini'], 403);
            }
        } else {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $oldStatus = $report->status;

        // Build update data
        $updateData = ['status' => $request->status];
        if ($request->status === 'rejected' && $request->has('rejection_reason')) {
            $updateData['rejection_reason'] = $request->rejection_reason;
        }
        $report->update($updateData);

        // If admin/division head provides a response, add it as a comment
        if ($request->filled('response')) {
            $report->comments()->create([
                'user_id' => $user->id,
                'body' => $request->response,
            ]);
            
            Notification::create([
                'user_id' => $report->user_id,
                'report_id' => $report->id,
                'type' => 'new_comment',
                'title' => 'Tanggapan & Update Status',
                'message' => 'Admin mengubah status dan memberi tanggapan laporan #'.$report->id.'.',
                'old_status' => $oldStatus,
                'new_status' => $request->status,
            ]);
        } else {
            Notification::create([
                'user_id' => $report->user_id,
                'report_id' => $report->id,
                'type' => 'status_update',
                'title' => 'Status Laporan #'.$report->id.' Diperbarui',
                'message' => 'Laporan Anda telah diubah statusnya.',
                'old_status' => $oldStatus,
                'new_status' => $request->status,
            ]);
        }

        // === POINT SYSTEM INTEGRATION ===
        // Only award/deduct points for verified, non-anonymous reporters
        $reporter = $report->user;
        $canAwardPoints = $reporter
            && !$report->is_anonymous
            && in_array($reporter->role, ['student', 'teacher'])
            && $reporter->status === 'verified';

        if ($canAwardPoints) {
            $reportTitle = $report->title ?? 'Laporan #' . $report->id;

            if ($request->status === 'resolved') {
                // +10 points for resolved report
                $this->pointService->awardPoints(
                    $reporter->id,
                    $report->id,
                    10,
                    'Laporan diselesaikan: ' . $reportTitle,
                    'earned',
                    'Poin Diterima! 💎',
                    "Laporan kamu '{$reportTitle}' telah diselesaikan. Kamu mendapat +10 poin! 💎"
                );
            } elseif ($request->status === 'rejected' && $request->has('rejection_reason')) {
                $this->handleRejectionPoints($reporter->id, $report->id, $reportTitle, $request->rejection_reason);
            }
        }

        return response()->json([
            'message' => 'Status updated successfully', 
            'data' => $report->load(['category', 'user', 'comments.user'])
        ]);
    }

    /**
     * Handle point changes for rejected reports based on rejection reason.
     */
    private function handleRejectionPoints(int $userId, int $reportId, string $reportTitle, string $reason): void
    {
        switch ($reason) {
            case 'unproven':
                // 0 points, but still notify
                Notification::create([
                    'user_id'   => $userId,
                    'report_id' => $reportId,
                    'type'      => 'point_update',
                    'title'     => 'Info Poin',
                    'message'   => "Laporan kamu '{$reportTitle}' ditolak setelah investigasi. Tidak ada perubahan poin.",
                ]);
                break;

            case 'irrelevant':
                // -2 points
                $this->pointService->awardPoints(
                    $userId,
                    $reportId,
                    -2,
                    'Laporan tidak relevan: ' . $reportTitle,
                    'deducted',
                    'Pengurangan Poin',
                    "Laporan kamu '{$reportTitle}' ditolak (tidak relevan). -2 poin dikurangi."
                );
                break;

            case 'fake':
                // -10 points
                $this->pointService->awardPoints(
                    $userId,
                    $reportId,
                    -10,
                    'Laporan palsu/manipulatif: ' . $reportTitle,
                    'deducted',
                    'Pengurangan Poin',
                    "Laporan kamu '{$reportTitle}' ditolak karena terdeteksi tidak valid. -10 poin dikurangi."
                );
                break;
        }
    }
}
