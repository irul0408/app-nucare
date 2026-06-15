import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { icon: 'fa-house', label: 'BERANDA', path: '/beranda' },
    { icon: 'fa-clock-rotate-left', label: 'RIWAYAT', path: '/riwayat' },
    { icon: 'fa-truck', label: 'TRIP', path: '/trip' },
    { icon: 'fa-triangle-exclamation', label: 'ADUAN', path: '/aduan' },
    { icon: 'fa-user', label: 'AKUN', path: '/akun' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.06)] rounded-t-[30px] flex justify-around items-center px-2 py-3 z-50">
      {items.map((item) => {
        const active = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center gap-1 focus:outline-none w-[64px] h-[52px] rounded-2xl transition-all ${
              active ? 'bg-[#20836D] text-white shadow-md' : 'text-gray-500 bg-transparent'
            }`}
          >
            <i className={`fa-solid ${item.icon} ${active ? 'text-lg' : 'text-xl mb-0.5'}`}></i>
            <span className={`text-[8px] font-extrabold tracking-wider ${active ? 'text-white' : 'text-gray-500'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
