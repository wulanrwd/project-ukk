import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReportDetailPage from './pages/ReportDetailPage';

// User Layout & Pages
import UserLayout from './layouts/UserLayout';
import Beranda from './pages/user/Beranda';
import BuatPengajuan from './pages/user/BuatPengajuan';
import StatusTanggapan from './pages/user/StatusTanggapan';
import ProfilSaya from './pages/user/ProfilSaya';
import PoinSaya from './pages/user/PoinSaya';

// Admin Layout & Pages
import AdminLayout from './layouts/AdminLayout';
import AdminIndex from './pages/admin/AdminIndex';
import PengajuanMasuk from './pages/admin/PengajuanMasuk';
import Statistik from './pages/admin/Statistik';
import RiwayatLaporan from './pages/admin/RiwayatLaporan';
import Pengaturan from './pages/admin/Pengaturan';
import KelolaUser from './pages/admin/KelolaUser';
import VerifikasiPengguna from './pages/admin/VerifikasiPengguna';
import KelolaKopsis from './pages/admin/KelolaKopsis';

// Kopsis Layout & Pages
import KopsisScanner from './pages/kopsis/KopsisScanner';

// Simple Private Route Component
const PrivateRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('auth_token');
  const role = localStorage.getItem('user_role');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* User Routes with Nested Layout */}
        <Route 
          path="/dashboard" 
          element={
            <PrivateRoute allowedRoles={['student', 'teacher']}>
              <UserLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Beranda />} />
          <Route path="buat-pengajuan" element={<BuatPengajuan />} />
          <Route path="status-tanggapan" element={<StatusTanggapan />} />
          <Route path="profil" element={<ProfilSaya />} />
          <Route path="poin" element={<PoinSaya />} />
          <Route path="reports/:id" element={<ReportDetailPage />} />
        </Route>

        {/* Admin Routes with Nested Layout */}
        <Route 
          path="/admin" 
          element={
            <PrivateRoute allowedRoles={['tatib', 'bk', 'osis', 'sarpras', 'admin', 'kopsis']}>
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<AdminIndex />} />
          <Route path="pengajuan" element={<PengajuanMasuk />} />
          <Route path="statistik" element={<Statistik />} />
          <Route path="riwayat" element={<RiwayatLaporan />} />
          <Route path="verifikasi" element={<VerifikasiPengguna />} />
          <Route path="kelola-user" element={<KelolaUser />} />
          <Route path="kopsis" element={<KelolaKopsis />} />
          <Route path="scanner" element={<KopsisScanner />} />
          <Route path="pengaturan" element={<Pengaturan />} />
          <Route path="reports/:id" element={<ReportDetailPage />} />
        </Route>

        {/* Default fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
