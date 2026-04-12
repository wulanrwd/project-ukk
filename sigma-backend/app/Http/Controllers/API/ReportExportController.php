<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Exports\ReportsExport;
use Maatwebsite\Excel\Facades\Excel;

class ReportExportController extends Controller
{
    /**
     * GET /api/admin/riwayat/export
     * Export filtered reports to Excel (.xlsx).
     */
    public function export(Request $request)
    {
        $user = auth()->user();
        if (!in_array($user->role, ['admin', 'tatib', 'bk', 'osis', 'sarpras'])) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $filters = [
            'status'   => $request->query('status'),
            'search'   => $request->query('search'),
            'category' => $request->query('category'),
            'divisi'   => $request->query('divisi'),
        ];

        $filename = 'laporan_sigma_' . date('Y-m-d_His') . '.xlsx';

        return Excel::download(new ReportsExport($filters, $user), $filename);
    }
}
