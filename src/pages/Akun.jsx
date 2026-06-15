import React from 'react';
import { useNavigate } from 'react-router-dom';

const Akun = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: 'fa-graduation-cap', label: 'Pelatihan & Sertifikasi', path: '/pelatihan' },
    { icon: 'fa-circle-question', label: 'Pertanyaan Umum (FAQ)' },
    { icon: 'fa-circle-info', label: 'Tentang Kami', path: '/tentang-kami' },
    { icon: 'fa-shield-halved', label: 'Privasi & Keamanan', path: '/privasi' },
    { icon: 'fa-headset', label: 'Bantuan & Dukungan', path: '/bantuan' },
  ];

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col pb-32 font-montserrat">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2c6552] to-[#455f46] px-4 py-4 flex items-center justify-between sticky top-0 z-20">
        <button className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-solid fa-bars text-white text-lg"></i>
        </button>
        <h1 className="text-white text-[16px] font-bold tracking-wide">Account</h1>
        <button onClick={() => navigate('/notifikasi')} className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-regular fa-bell text-white text-lg"></i>
        </button>
      </div>

      <div className="px-5 mt-10 flex flex-col items-center">
        
        {/* Profile Info */}
        <div className="relative mb-4">
          <div className="w-[110px] h-[110px] rounded-full border-[3px] border-[#20836D] p-1">
            <img src="https://randomuser.me/api/portraits/men/60.jpg" alt="Profile" className="w-full h-full rounded-full object-cover" />
          </div>
          <div className="absolute bottom-0 right-1 w-8 h-8 bg-[#20836D] rounded-full border-[3px] border-white flex items-center justify-center shadow-sm">
            <i className="fa-solid fa-check text-white text-[11px]"></i>
          </div>
        </div>
        <h2 className="text-[24px] font-extrabold text-[#111] mb-1">Andre R.H</h2>
        <p className="text-[13px] text-gray-500 mb-8">Mitra Pengemudi Senior</p>

        {/* Level Section */}
        <div className="w-full mb-8">
          <h3 className="text-[15px] font-extrabold text-[#111] mb-4">Tingkatkan Level Anda</h3>
          <div className="w-full rounded-[20px] bg-gradient-to-r from-[#cba646] via-[#dfc469] to-[#c09935] p-6 relative overflow-hidden shadow-[0_8px_20px_rgba(203,166,70,0.3)]">
            
            {/* Shimmer Effect */}
            <div className="absolute top-0 right-16 bottom-0 w-24 bg-white/40 blur-lg -skew-x-[30deg]"></div>
            
            <div className="flex justify-between items-center relative z-10">
              <div>
                <h4 className="text-white text-[28px] font-extrabold italic tracking-tight mb-2 drop-shadow-sm">Gold Driver</h4>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-2 h-2 rounded-full bg-white shadow-sm"></div>
                  <div className="w-2 h-2 rounded-full bg-white shadow-sm"></div>
                  <div className="w-2 h-2 rounded-full bg-white/40"></div>
                  <span className="text-white text-[8px] font-bold tracking-widest uppercase ml-2">BRONZE • GOLD • PLATINUM</span>
                </div>
              </div>
              <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center border border-white/40 backdrop-blur-sm shrink-0">
                <i className="fa-solid fa-award text-white text-[20px]"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Menu List */}
        <div className="w-full bg-[#f6f8f7] rounded-[24px] p-2 mb-10 border border-gray-100">
          {menuItems.map((item, index) => (
            <button key={index} onClick={() => item.path && navigate(item.path)} className="w-full bg-white rounded-[18px] mb-2 last:mb-0 p-4 flex items-center justify-between shadow-[0_2px_8px_rgba(0,0,0,0.02)] focus:outline-none active:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#f4f7f6] flex items-center justify-center shrink-0">
                  <i className={`fa-solid ${item.icon} text-[#424d49] text-[16px]`}></i>
                </div>
                <span className="text-[14px] font-bold text-[#111]">{item.label}</span>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-400 text-[12px]"></i>
            </button>
          ))}
        </div>

        {/* Logout Button */}
        <button onClick={() => navigate('/login')} className="flex items-center justify-center gap-3 focus:outline-none active:opacity-70 transition-opacity mb-4">
          <i className="fa-solid fa-arrow-right-from-bracket text-[#a83232] text-xl rotate-180"></i>
          <span className="text-[#a83232] text-[15px] font-bold">Keluar Akun</span>
        </button>

      </div>
    </div>
  );
};

export default Akun;
