<?php

namespace App\Exports;

use App\Models\Report;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class ReportsExport implements FromQuery, WithHeadings, WithMapping, WithStyles
{
    protected array $filters;
    protected $user;

    public function __construct(array $filters, $user)
    {
        $this->filters = $filters;
        $this->user = $user;
    }

    public function query()
    {
        $query = Report::with(['category', 'user', 'comments.user']);

        // Role-based filtering (same logic as ReportController::index)
        if ($this->user->role === 'admin') {
            // Admin sees all
        } elseif (in_array($this->user->role, ['tatib', 'bk', 'osis', 'sarpras'])) {
            $role = $this->user->role;
            $query->whereHas('category', function ($q) use ($role) {
                $q->where('handled_by', $role);
            });
        }

        // Apply filters
        if (!empty($this->filters['status'])) {
            $query->where('status', $this->filters['status']);
        }

        if (!empty($this->filters['search'])) {
            $search = $this->filters['search'];
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('id', 'like', "%{$search}%");
            });
        }

        if (!empty($this->filters['category'])) {
            $query->where('category_id', $this->filters['category']);
        }

        if (!empty($this->filters['divisi'])) {
            $divisi = $this->filters['divisi'];
            $query->whereHas('category', function ($q) use ($divisi) {
                $q->where('handled_by', $divisi);
            });
        }

        return $query->latest();
    }

    public function headings(): array
    {
        return [
            'ID',
            'Judul',
            'Kategori',
            'Pelapor',
            'Tanggal Pengajuan',
            'Status',
            'Tanggapan Admin',
            'Tanggal Selesai',
        ];
    }

    public function map($report): array
    {
        $statusMap = [
            'pending'     => 'Baru',
            'in_progress' => 'Diproses',
            'resolved'    => 'Selesai',
            'rejected'    => 'Ditolak',
        ];

        // Get the last admin comment as the response
        $adminResponse = $report->comments
            ->filter(fn($c) => $c->user && !in_array($c->user->role, ['student', 'teacher']))
            ->last();

        return [
            $report->id,
            $report->title ?? 'Tanpa Judul',
            $report->category->name ?? '-',
            $report->is_anonymous ? 'Anonim' : ($report->user->name ?? 'Unknown'),
            $report->created_at->format('d/m/Y H:i'),
            $statusMap[$report->status] ?? $report->status,
            $adminResponse ? $adminResponse->body : '-',
            in_array($report->status, ['resolved', 'rejected'])
                ? $report->updated_at->format('d/m/Y H:i')
                : '-',
        ];
    }

    public function styles(Worksheet $sheet)
    {
        return [
            1 => ['font' => ['bold' => true, 'size' => 12]],
        ];
    }
}
