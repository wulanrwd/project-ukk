import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    identifier: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: 'student'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    if (formData.password !== formData.password_confirmation) {
      setError('Password dan Konfirmasi Password tidak cocok!');
      setIsLoading(false);
      return;
    }

    try {
      const response = await api.post('/register', formData);
      setSuccess('Registrasi berhasil! Mengarahkan ke dashboard...');
      
      const { access_token, user } = response.data;
      localStorage.setItem('auth_token', access_token);
      localStorage.setItem('user_role', user.role);
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      if (err.response?.data?.errors) {
        const errors = err.response.data.errors;
        const msg = Object.values(errors).flat().join(', ');
        setError(msg);
      } else {
        setError(err.response?.data?.message || 'Registrasi gagal. Silakan coba lagi.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      
      <div className="hidden md:flex md:w-1/2 relative bg-gradient-to-br from-rose-500 to-purple-800 overflow-hidden items-center justify-center">
        <div className="absolute top-0 right-0 bottom-0 w-[25%] bg-white" style={{ borderRadius: '100% 0 0 100% / 50% 0 0 50%' }}></div>
        
        <div className="relative z-10 flex flex-col items-center text-white px-10 text-center mr-16">
          <svg className="w-16 h-16 mb-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M7.333 3.5V2H6v1.5H3a1 1 0 00-1 1v5a1 1 0 001 1h1.565l2.422 4.037A1 1 0 007.844 15H9a1 1 0 001-1v-1h.333c1.9 0 3.737-.589 5.257-1.638C16.94 10.435 18 8.812 18 7c0-1.812-1.06-3.435-2.41-4.362A9.97 9.97 0 0010.333 1H9a1 1 0 00-1 1v1.5h-.667zm3.667 8V3.5h.333c1.332 0 2.62.41 3.667 1.135C15.89 5.244 16.5 6.068 16.5 7s-.61 1.756-1.5 2.365a6.52 6.52 0 01-3.667 1.135h-.333z" />
          </svg>
          <h1 className="text-3xl font-bold mb-2 tracking-wide leading-snug">
            Bergabung dengan<br />SIGMA
          </h1>
          <p className="text-sm tracking-widest font-medium uppercase mt-2 text-rose-100">
            Sistem Informasi Gangguan dan Masalah
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-white overflow-y-auto">
        <div className="w-full max-w-md bg-[#f0f0f0] rounded-[2.5rem] p-8 sm:p-10 my-8 shadow-lg">
          
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8 tracking-wide">
            Daftar
          </h2>

          <form onSubmit={handleRegister} className="space-y-4">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm relative">
                {error}
              </div>
            )}
            {success && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded text-sm relative">
                {success}
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Nama Lengkap</label>
              <input
                type="text"
                name="name"
                required
                className="w-full bg-[#e8e4e1] text-gray-900 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 placeholder-gray-500 text-sm"
                placeholder="Masukkan Nama ..."
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Username / NISN / NIP</label>
              <input
                type="text"
                name="identifier"
                required
                className="w-full bg-[#e8e4e1] text-gray-900 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 placeholder-gray-500 text-sm"
                placeholder="Username untuk login"
                value={formData.identifier}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Email <span className="text-gray-500 font-normal">(Opsional)</span></label>
              <input
                type="email"
                name="email"
                className="w-full bg-[#e8e4e1] text-gray-900 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 placeholder-gray-500 text-sm"
                placeholder="Masukkan Email ..."
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Peran</label>
              <select
                name="role"
                className="w-full bg-[#e8e4e1] text-gray-900 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 text-sm"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="student">Siswa</option>
                <option value="teacher">Guru</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  className="w-full bg-[#e8e4e1] text-gray-900 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 placeholder-gray-500 text-sm pr-10"
                  placeholder="Password..."
                  value={formData.password}
                  onChange={handleChange}
                  minLength="6"
                />
                <div 
                  className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {showPassword ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    )}
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Konfirmasi Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password_confirmation"
                required
                className="w-full bg-[#e8e4e1] text-gray-900 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 placeholder-gray-500 text-sm"
                placeholder="Tulis ulang password..."
                value={formData.password_confirmation}
                onChange={handleChange}
                minLength="6"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#da3232] text-white font-bold text-sm px-8 py-3 rounded-xl hover:bg-red-700 transition disabled:opacity-50"
              >
                {isLoading ? 'Mendaftarkan...' : 'Daftar Sekarang'}
              </button>
            </div>

            <div className="text-center mt-6 text-xs text-gray-600 font-medium">
              Sudah punya akun? <Link to="/login" className="text-red-600 hover:underline hover:text-red-700 font-bold uppercase">Masuk Disini</Link>
            </div>

          </form>
        </div>
      </div>

    </div>
  );
};

export default RegisterPage;
