import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen flex flex-col items-center pt-10 pb-6 relative" style={{ backgroundColor: '#ffffff' }}>

      <div className="flex flex-col items-center justify-center mb-8">
        <img src="/logo.png" alt="Logo Nusa Care" className="w-28 h-28 object-contain mb-2" />
        <h1 className="text-2xl font-extrabold text-[#0a865d] tracking-tight">
          NUSA CARE
        </h1>
      </div>

      <div className="bg-[#F5F7F6] w-[90%] max-w-md rounded-[30px] p-8 card-shadow flex-grow mb-6">
        
        <h2 className="text-[22px] font-bold text-gray-900 mb-1">Selamat datang, Driver</h2>
        <p className="text-sm text-gray-500 mb-8">Silahkan login untuk melanjutkan</p>

        <form action="#" method="POST" onSubmit={(e) => { e.preventDefault(); navigate('/beranda'); }}>
          
          <div className="mb-5">
            <label className="block text-[11px] font-bold text-gray-700 tracking-wider mb-2">ID DRIVER / NO. HP</label>
            <div className="flex items-center bg-[#E9EDEB] rounded-xl px-4 py-3.5 focus-within:ring-2 focus-within:ring-[#0a865d] transition-all">
              <i className="fa-regular fa-id-badge text-gray-500 text-lg"></i>
              <input type="text" placeholder="Masukkan ID atau nomor HP" className="bg-transparent border-none outline-none w-full ml-3 text-sm text-gray-800 placeholder-gray-400" />
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-[11px] font-bold text-gray-700 tracking-wider mb-2">PASSWORD</label>
            <div className="flex items-center bg-[#E9EDEB] rounded-xl px-4 py-3.5 focus-within:ring-2 focus-within:ring-[#0a865d] transition-all">
              <i className="fa-solid fa-lock text-gray-500 text-lg"></i>
              <input type={showPassword ? "text" : "password"} id="passwordField" placeholder="••••••••" className="bg-transparent border-none outline-none w-full ml-3 text-sm text-gray-800 tracking-widest placeholder-gray-400" />
              <button type="button" onClick={togglePassword} className="focus:outline-none ml-2">
                <i id="eyeIcon" className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-gray-500 text-lg hover:text-gray-700`}></i>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between mb-8">
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#20836D]"></div>
              <span className="ml-2 text-[13px] text-gray-600">Ingat saya</span>
            </label>
            
            <a href="#" className="text-[13px] font-bold text-[#1a7661] hover:underline">Lupa kata sandi?</a>
          </div>

          <button type="submit" className="w-full bg-[#20836D] text-white font-bold text-[15px] py-3.5 rounded-2xl hover:bg-[#156150] transition-colors shadow-md">
            Login
          </button>

        </form>
      </div>

      <div className="text-center w-full pb-4">
        <p className="text-sm text-gray-500 mb-3">Kesulitan login?</p>
        <button onClick={() => navigate('/pusat-bantuan')} className="inline-flex bg-white border border-gray-100 rounded-full px-6 py-2.5 items-center justify-center mx-auto shadow-sm hover:shadow transition-shadow cursor-pointer">
          <i className="fa-solid fa-headset text-[#1a7661] mr-2"></i>
          <span className="text-sm font-bold text-[#1a7661]">HubungiBantuan</span>
        </button>
      </div>

    </div>
  );
};

export default Login;
