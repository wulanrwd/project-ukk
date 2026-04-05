import React, { useState, useEffect } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement,
    Filler,
} from 'chart.js';
import { Bar, Pie, Doughnut, Line } from 'react-chartjs-2';
import { CheckCircle2, Clock, AlertTriangle, Users, FileText, Shield, TrendingUp, Calendar } from 'lucide-react';
import api from '../../services/api';
import { useOutletContext } from 'react-router-dom';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    PointElement,
    LineElement,
    Filler,
    Title,
    Tooltip,
    Legend
);

const CHART_COLORS = ['#a5b4fc', '#fca5a5', '#fcd34d', '#99f6e4', '#c4b5fd', '#fda4af', '#93c5fd'];

const Statistik = () => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [period, setPeriod] = useState('all');

    const PERIOD_OPTIONS = [
        { value: 'all', label: 'Semua' },
        { value: '1d', label: 'Hari Ini' },
        { value: '7d', label: '7 Hari' },
        { value: '30d', label: '30 Hari' },
        { value: '180d', label: '6 Bulan' },
    ];

    useEffect(() => {
        fetchStatistics();
    }, [period]);

    const fetchStatistics = async () => {
        setIsLoading(true);
        try {
            const res = await api.get(`/admin/statistics?period=${period}`);
            setData(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
                <div style={{
                    width: 40, height: 40, border: '3px solid #f0e0dd', borderTopColor: '#e03131',
                    borderRadius: '50%', animation: 'spin 0.7s linear infinite'
                }}></div>
            </div>
        );
    }

    if (!data) {
        return <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>Gagal memuat statistik</div>;
    }

    const { summary, status_counts, category_labels, category_counts, divisi_data, monthly_trend } = data;

    // Summary cards data
    const summaryCards = [
        {
            icon: <CheckCircle2 size={22} />,
            value: summary.resolved_this_month,
            label: 'Laporan selesai bulan ini',
            bg: '#ecfdf5',
            color: '#059669',
            iconBg: '#d1fae5'
        },
        {
            icon: <Clock size={22} />,
            value: `${summary.avg_handling_days} Hari`,
            label: 'Waktu rata-rata penanganan',
            bg: '#fffbeb',
            color: '#d97706',
            iconBg: '#fef3c7'
        },
        {
            icon: <AlertTriangle size={22} />,
            value: summary.top_category,
            label: 'Laporan terbanyak',
            bg: '#eff6ff',
            color: '#3b82f6',
            iconBg: '#dbeafe'
        },
    ];

    // Status Doughnut
    const statusDoughnutData = {
        labels: ['Baru', 'Diproses', 'Selesai', 'Ditolak'],
        datasets: [{
            data: [status_counts.pending, status_counts.in_progress, status_counts.resolved, status_counts.rejected],
            backgroundColor: ['#818cf8', '#fbbf24', '#34d399', '#f87171'],
            borderWidth: 0,
            cutout: '65%',
        }]
    };

    // Bar chart - category
    const categoryBarData = {
        labels: category_labels,
        datasets: [{
            label: 'Jumlah Laporan',
            data: category_counts,
            backgroundColor: CHART_COLORS.slice(0, category_labels.length),
            borderRadius: 8,
            borderWidth: 0,
        }]
    };

    // Line chart - monthly trend
    const trendLineData = {
        labels: monthly_trend.map(m => m.label),
        datasets: [
            {
                label: 'Total Laporan',
                data: monthly_trend.map(m => m.total),
                borderColor: '#e03131',
                backgroundColor: 'rgba(224, 49, 49, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#e03131',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
            },
            {
                label: 'Diselesaikan',
                data: monthly_trend.map(m => m.resolved),
                borderColor: '#059669',
                backgroundColor: 'rgba(5, 150, 105, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#059669',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
            },
        ]
    };

    // Divisi pie chart
    const divisiPieData = {
        labels: divisi_data.map(d => d.handled_by?.toUpperCase() || 'N/A'),
        datasets: [{
            data: divisi_data.map(d => d.total),
            backgroundColor: ['#a5b4fc', '#fca5a5', '#fcd34d', '#99f6e4', '#c4b5fd', '#fda4af'],
            borderWidth: 0,
        }]
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Period Filter */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'white', borderRadius: 12, padding: '4px 6px', border: '1px solid #e5e7eb' }}>
                    <Calendar size={14} color="#6b7280" style={{ marginLeft: 6 }} />
                    {PERIOD_OPTIONS.map(opt => (
                        <button 
                            key={opt.value}
                            onClick={() => setPeriod(opt.value)}
                            style={{
                                padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer',
                                fontSize: 12, fontWeight: 600, transition: 'all 0.2s',
                                background: period === opt.value ? '#e03131' : 'transparent',
                                color: period === opt.value ? 'white' : '#6b7280',
                            }}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>
            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {summaryCards.map((card, i) => (
                    <div key={i} style={{
                        background: 'white', borderRadius: 16, padding: '20px 24px',
                        border: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: 16,
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                    }}>
                        <div style={{
                            width: 48, height: 48, borderRadius: 12,
                            backgroundColor: card.iconBg, color: card.color,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flexShrink: 0
                        }}>
                            {card.icon}
                        </div>
                        <div>
                            <div style={{ fontSize: 22, fontWeight: 700, color: '#111' }}>{card.value}</div>
                            <div style={{ fontSize: 13, color: '#6b7280' }}>{card.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                <div style={{ background: 'white', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb', textAlign: 'center' }}>
                    <FileText size={20} color="#3b82f6" style={{ margin: '0 auto 6px' }} />
                    <div style={{ fontSize: 20, fontWeight: 700 }}>{summary.total_reports}</div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>Total Laporan</div>
                </div>
                <div style={{ background: 'white', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb', textAlign: 'center' }}>
                    <Users size={20} color="#059669" style={{ margin: '0 auto 6px' }} />
                    <div style={{ fontSize: 20, fontWeight: 700 }}>{summary.total_users}</div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>Total Pengguna</div>
                </div>
                <div style={{ background: 'white', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb', textAlign: 'center' }}>
                    <Shield size={20} color="#d97706" style={{ margin: '0 auto 6px' }} />
                    <div style={{ fontSize: 20, fontWeight: 700 }}>{summary.total_admins}</div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>Total Admin</div>
                </div>
                <div style={{ background: 'white', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb', textAlign: 'center' }}>
                    <TrendingUp size={20} color="#e03131" style={{ margin: '0 auto 6px' }} />
                    <div style={{ fontSize: 20, fontWeight: 700 }}>{status_counts.pending + status_counts.in_progress}</div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>Belum Selesai</div>
                </div>
            </div>

            {/* Charts Row 1: Trend Line + Status Doughnut */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 24 }}>
                <div className="admin-chart-card">
                    <h2>Tren Laporan 6 Bulan Terakhir</h2>
                    <div style={{ height: 260 }}>
                        <Line
                            data={trendLineData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: { position: 'bottom', labels: { boxWidth: 12, usePointStyle: true, padding: 20 } }
                                },
                                scales: {
                                    y: { beginAtZero: true, grid: { color: '#f3f4f6' }, ticks: { stepSize: 1 } },
                                    x: { grid: { display: false } }
                                }
                            }}
                        />
                    </div>
                </div>

                <div className="admin-chart-card">
                    <h2>Distribusi Status</h2>
                    <div style={{ height: 220, display: 'flex', justifyContent: 'center' }}>
                        <Doughnut
                            data={statusDoughnutData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: { position: 'bottom', labels: { boxWidth: 12, usePointStyle: true, padding: 16, font: { size: 12 } } }
                                }
                            }}
                        />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 16 }}>
                        <div style={{ textAlign: 'center', padding: 8, background: '#f9fafb', borderRadius: 8 }}>
                            <div style={{ fontSize: 16, fontWeight: 700, color: '#34d399' }}>{status_counts.resolved}</div>
                            <div style={{ fontSize: 11, color: '#6b7280' }}>Selesai</div>
                        </div>
                        <div style={{ textAlign: 'center', padding: 8, background: '#f9fafb', borderRadius: 8 }}>
                            <div style={{ fontSize: 16, fontWeight: 700, color: '#f87171' }}>{status_counts.rejected}</div>
                            <div style={{ fontSize: 11, color: '#6b7280' }}>Ditolak</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Row 2: Category Bar + Divisi Pie */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24 }}>
                <div className="admin-chart-card">
                    <h2>
                        Laporan per Kategori
                        <span style={{ fontSize: 12, fontWeight: 400, color: '#999' }}>Total: {summary.total_reports}</span>
                    </h2>
                    <div style={{ height: 250 }}>
                        <Bar
                            data={categoryBarData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    y: { beginAtZero: true, grid: { color: '#f3f4f6' }, ticks: { stepSize: 1 } },
                                    x: { grid: { display: false } }
                                }
                            }}
                        />
                    </div>
                </div>

                <div className="admin-chart-card">
                    <h2>Distribusi per Divisi</h2>
                    <div style={{ height: 220, display: 'flex', justifyContent: 'center' }}>
                        <Pie
                            data={divisiPieData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: { position: 'bottom', labels: { boxWidth: 12, usePointStyle: true, padding: 14, font: { size: 11 } } }
                                }
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Statistik;
