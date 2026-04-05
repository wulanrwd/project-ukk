import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const LoginPage = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await api.post('/login', { identifier, password });
      
      const { access_token, user } = response.data;
      
      localStorage.setItem('auth_token', access_token);
      localStorage.setItem('user_role', user.role);
      
      if (['student', 'teacher'].includes(user.role)) {
        navigate('/dashboard');
      } else {
        navigate('/admin');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please verify your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      
      {/* Left Side (Gradient and Logo) */}
      <div className="hidden md:flex md:w-1/2 relative bg-gradient-to-br from-rose-500 to-purple-800 overflow-hidden items-center justify-center">
        {/* Curved overlay to create the arc shape from the design */}
        <div className="absolute top-0 right-0 bottom-0 w-[25%] bg-white" style={{ borderRadius: '100% 0 0 100% / 50% 0 0 50%' }}></div>
        
        <div className="relative z-10 flex flex-col items-center text-white px-10 text-center mr-16">
          {/* Megaphone Icon */}
          <svg className="w-16 h-16 mb-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M7.333 3.5V2H6v1.5H3a1 1 0 00-1 1v5a1 1 0 001 1h1.565l2.422 4.037A1 1 0 007.844 15H9a1 1 0 001-1v-1h.333c1.9 0 3.737-.589 5.257-1.638C16.94 10.435 18 8.812 18 7c0-1.812-1.06-3.435-2.41-4.362A9.97 9.97 0 0010.333 1H9a1 1 0 00-1 1v1.5h-.667zm3.667 8V3.5h.333c1.332 0 2.62.41 3.667 1.135C15.89 5.244 16.5 6.068 16.5 7s-.61 1.756-1.5 2.365a6.52 6.52 0 01-3.667 1.135h-.333z" />
          </svg>
          <h1 className="text-3xl font-bold mb-2 tracking-wide leading-snug">
            Selamat Datang di<br />SIGMA
          </h1>
          <p className="text-sm tracking-widest font-medium uppercase mt-2 text-rose-100">
            Sistem Informasi Gangguan dan Masalah
          </p>
        </div>
      </div>

      {/* Right Side (Form) */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md bg-[#f0f0f0] rounded-[2.5rem] p-10 sm:p-14 shadow-lg">
          
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10 tracking-wide">
            Login
          </h2>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm relative">
                {error}
              </div>
            )}

            <div className="space-y-5">
              
              {/* Username Field */}
              <div>
                <label className="flex items-center text-sm font-bold text-gray-900 mb-2">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                  Username / NISN / NIP
                </label>
                <input
                  type="text"
                  required
                  className="w-full bg-[#e8e4e1] text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-400 placeholder-gray-500 text-sm"
                  placeholder="Masukkan Username ..."
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="flex items-center text-sm font-bold text-gray-900 mb-2">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    className="w-full bg-[#e8e4e1] text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-400 placeholder-gray-500 text-sm pr-10"
                    placeholder="Masukkan Password ..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {/* Eye icon for password */}
                  <div 
                    className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-gray-500"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>

            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#da3232] text-white font-bold text-sm px-8 py-2.5 rounded-xl hover:bg-red-700 transition disabled:opacity-50"
              >
                {isLoading ? 'Loading...' : 'Masuk'}
              </button>
            </div>

            <div className="text-center mt-6 text-xs text-gray-600 font-medium">
              Belum punya akun? <Link to="/register" className="text-red-600 hover:underline hover:text-red-700 font-bold uppercase">Daftar Disini</Link>
            </div>

          </form>
        </div>
      </div>

    </div>
  );
};

export default LoginPage;
