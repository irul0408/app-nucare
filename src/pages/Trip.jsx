import React from 'react';
import { useNavigate } from 'react-router-dom';

const Trip = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col pb-32 font-montserrat">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#176a58] to-[#80998f] px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#111] border border-white/20 flex items-center justify-center overflow-hidden">
            <i className="fa-solid fa-user-tie text-white/80 text-xl"></i>
          </div>
          <p className="text-white text-[16px] font-bold">AndreR.H.</p>
        </div>
        <button onClick={() => navigate('/notifikasi')} className="focus:outline-none">
          <i className="fa-regular fa-bell text-white text-xl"></i>
        </button>
      </div>

      {/* Main Content */}
      <div className="px-5 mt-6">
        
        {/* Offline Badge */}
        <div className="flex justify-center mb-5">
          <div className="bg-[#e4e6e5] px-4 py-1.5 rounded-full flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-gray-500"></div>
            <span className="text-[11px] font-extrabold text-[#333] tracking-widest">OFFLINE</span>
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-[#fcfdfc] border border-gray-100 rounded-[20px] p-5 shadow-sm mb-5">
          <p className="text-[10px] font-extrabold text-gray-600 tracking-widest mb-4">RINGKASAN 7 HARI TERAKHIR</p>
          <div className="flex gap-4">
            <div className="flex-1 bg-[#f4f6f4] rounded-[12px] p-4">
              <p className="text-[10px] font-extrabold text-gray-500 tracking-widest mb-1.5">TRIP</p>
              <p className="text-[26px] font-bold text-gray-800 leading-none">12</p>
            </div>
            <div className="flex-1 bg-[#f4f6f4] rounded-[12px] p-4">
              <p className="text-[10px] font-extrabold text-gray-500 tracking-widest mb-1.5">ONLINE</p>
              <p className="text-[22px] font-bold text-gray-800 leading-none mt-1">6j 42m</p>
            </div>
          </div>
        </div>

        {/* Mulai Online Button */}
        <button className="w-full bg-gradient-to-r from-[#176a58] to-[#7f998f] text-white rounded-[16px] py-4 shadow-md flex items-center justify-center gap-2 mb-8 focus:outline-none active:scale-[0.98] transition-transform">
          <i className="fa-solid fa-bolt text-lg"></i>
          <span className="text-[14px] font-extrabold tracking-widest">MULAI ONLINE</span>
        </button>

        {/* Orderan Hari Ini */}
        <h2 className="text-[24px] font-extrabold text-[#111] mb-5 tracking-tight">Orderan Hari Ini</h2>
        
        <div className="flex flex-col gap-4">
          {[1, 2].map((item) => (
            <div key={item} className="bg-[#f5f7f6] rounded-[24px] p-5">
              <h3 className="text-[17px] font-bold text-black mb-0.5">Agus Wijaya</h3>
              <p className="text-[13px] text-gray-600 mb-4">Kesehatan</p>
              
              <div className="flex items-center gap-6 mb-5">
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-location-dot text-black text-lg"></i>
                  <span className="text-[14px] text-gray-600">RS Sardjito</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-clock text-black text-lg"></i>
                  <span className="text-[14px] text-gray-600">07:00 WIB</span>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button onClick={() => navigate('/map-pesanan')} className="flex-1 bg-[#20836D] text-white text-[12px] font-bold rounded-full py-3.5 focus:outline-none active:opacity-80 transition-opacity">
                  Terima Pesanan
                </button>
                <button onClick={() => navigate('/data-lengkap-pasien')} className="flex-1 bg-white text-black text-[12px] font-bold rounded-full py-3.5 focus:outline-none active:bg-gray-50 transition-colors shadow-sm">
                  Data Lengkap Pasien
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Trip;
