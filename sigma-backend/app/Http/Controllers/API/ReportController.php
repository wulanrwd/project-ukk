<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Report;
use App\Models\Category;

class ReportController extends Controller
{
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
            $rules['photo'] = 'required|image|mimes:jpeg,png,jpg|max:2048';
        } else {
            $rules['photo'] = 'nullable|image|mimes:jpeg,png,jpg|max:2048';
        }

        $request->validate($rules);

        $photoPath = null;
        if ($request->hasFile('photo')) {
            $photoPath = $request->file('photo')->store('reports', 'public');
        }

        $report = Report::create([
            'user_id' => auth()->id(),
            'title' => $request->title,
            'category_id' => $request->category_id,
            'description' => $request->description,
            'photo_path' => $photoPath,
            'is_anonymous' => $request->is_anonymous ?? false,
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

        return response()->json(['message' => 'Comment added', 'comment' => $comment->load('user')], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,in_progress,resolved,rejected',
            'response' => 'nullable|string',
        ]);

        $user = auth()->user();
        $report = Report::with('category')->findOrFail($id);
        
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

        $report->update(['status' => $request->status]);

        // If admin/division head provides a response, add it as a comment
        if ($request->filled('response')) {
            $report->comments()->create([
                'user_id' => $user->id,
                'body' => $request->response,
            ]);
        }

        return response()->json([
            'message' => 'Status updated successfully', 
            'data' => $report->load(['category', 'user', 'comments.user'])
        ]);
    }
}
