import React from 'react';
import { useNavigate } from 'react-router-dom';

const Beranda = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col pb-32 font-montserrat">

      {/* Header (Green Area) */}
      <div className="bg-gradient-to-r from-[#176a58] to-[#2ca389] px-6 pt-12 pb-16 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-900 border-2 border-white/20 flex items-center justify-center overflow-hidden shadow-inner">
               <i className="fa-solid fa-user-tie text-white/50 text-2xl mt-2"></i>
            </div>
            <div>
              <p className="text-white text-[11px] font-medium opacity-90 mb-0.5">Selamat datang,</p>
              <p className="text-white text-[17px] font-bold tracking-wide">Andre R.H.</p>
            </div>
          </div>
          <button onClick={() => navigate('/notifikasi')} className="focus:outline-none">
            <i className="fa-regular fa-bell text-white text-xl"></i>
          </button>
        </div>
      </div>

      {/* Trip Bulan Ini Card - Overlapping Header */}
      <div className="mx-5 -mt-8 bg-[#20836D] rounded-[24px] p-6 shadow-xl shadow-[#20836D]/20 relative z-10">
        <div className="flex items-center justify-between mb-2">
          <p className="text-white text-[12px] font-medium tracking-wide">Trip Bulan Ini</p>
          <i className="fa-regular fa-calendar text-white/80 text-lg"></i>
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-white text-[42px] font-extrabold tracking-tight leading-none">142</span>
          <div className="bg-white/20 px-2.5 py-1 rounded-full flex items-center justify-center">
            <span className="text-white text-[10px] font-bold flex items-center gap-0.5">
              <i className="fa-solid fa-arrow-trend-up text-[9px]"></i> 12%
            </span>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="mx-8 mt-8 flex justify-between items-center">
        <div className="flex flex-col items-center">
          <p className="text-[10px] font-extrabold text-gray-800 tracking-widest uppercase mb-2">HARI INI</p>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-[#111]">08</span>
            <span className="text-[11px] font-bold text-[#10b981]">-2</span>
          </div>
        </div>
        <div className="w-px h-10 bg-gray-200"></div>
        <div className="flex flex-col items-center">
          <p className="text-[10px] font-extrabold text-gray-800 tracking-widest uppercase mb-2">MINGGU INI</p>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-[#111]">42</span>
            <span className="text-[11px] font-bold text-red-500">-4%</span>
          </div>
        </div>
        <div className="w-px h-10 bg-gray-200"></div>
        <div className="flex flex-col items-center">
          <p className="text-[10px] font-extrabold text-gray-800 tracking-widest uppercase mb-2">BULAN INI</p>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-[#111]">63</span>
            <span className="text-[11px] font-bold text-red-500">-6%</span>
          </div>
        </div>
      </div>

      {/* Jenis-Jenis Layanan */}
      <div className="mx-5 mt-10">
        <h2 className="text-[18px] font-extrabold text-[#111] mb-4 tracking-tight">Jenis-Jenis Layanan</h2>
        <div className="bg-[#F5F7F6] rounded-[32px] p-5">
          {[
            { icon: 'fa-kit-medical', label: 'Gawat Darurat', count: 84 },
            { icon: 'fa-truck-medical', label: 'Antar Jemput Pasien', count: 12 },
            { icon: 'fa-bed-pulse', label: 'Jenazah', count: 28 },
            { icon: 'fa-wheelchair', label: 'Alat Medis', count: 14 },
            { icon: 'fa-ellipsis', label: 'Lainnya', count: 32, isGray: true },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl flex items-center justify-between p-4 mb-3 shadow-[0_2px_10px_rgba(0,0,0,0.02)] last:mb-0">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.isGray ? 'bg-gray-200' : 'bg-[#409b88]'}`}>
                  <i className={`fa-solid ${item.icon} ${item.isGray ? 'text-gray-500' : 'text-white'} text-sm`}></i>
                </div>
                <span className="text-[15px] font-bold text-gray-800">{item.label}</span>
              </div>
              <span className="text-[17px] font-extrabold text-black">{item.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pengeluaran Unit */}
      <div className="mx-5 mt-10">
        <h2 className="text-[18px] font-extrabold text-[#111] mb-4 tracking-tight">Pengeluaran Unit</h2>
        <div className="flex gap-4">
          {/* Minggu Ini Card */}
          <div className="flex-1 bg-[#EBEBEB] rounded-[24px] p-5 shadow-sm">
            <p className="text-[10px] font-extrabold text-gray-500 tracking-widest uppercase mb-3">MINGGU INI</p>
            <p className="text-[22px] font-extrabold text-black leading-none mb-4">Rp2.450.000</p>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-receipt text-[#1a7661] text-sm"></i>
              <p className="text-[11px] font-bold text-[#1a7661]">14 Transaksi</p>
            </div>
          </div>
          {/* Bulan Ini Card (Slightly clipped looking) */}
          <div className="w-[35%] bg-[#20836D] rounded-[24px] rounded-r-none p-5 shadow-sm flex flex-col justify-between overflow-hidden relative">
            <p className="text-[10px] font-extrabold text-white/80 tracking-widest uppercase mb-3">BULAN INI</p>
            <p className="text-[22px] font-extrabold text-white leading-none mb-4">Rp9.8<span className="opacity-50 text-sm tracking-tighter">...</span></p>
            <div className="flex items-center gap-2 whitespace-nowrap">
               <i className="fa-solid fa-receipt text-white text-sm"></i>
               <p className="text-[11px] font-bold text-white">Total Bi<span className="opacity-50">...</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Status Servis */}
      <div className="mx-5 mt-8">
        <div className="bg-[#F5F7F6] rounded-[28px] p-6 shadow-sm flex items-center justify-between">
          <div>
            <h3 className="text-[16px] font-extrabold text-black mb-0.5">Status Servis</h3>
            <p className="text-[15px] font-extrabold text-black mb-5">UNIT-DIY-01</p>
            
            <div className="mb-3">
              <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-0.5">JADWAL SERVIS</p>
              <p className="text-[13px] font-bold text-[#c94b4b]">15 Mei 2024</p>
            </div>
            
            <div>
              <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-0.5">TERAKHIR SERVIS</p>
              <p className="text-[13px] font-bold text-[#20836D]">12 Feb 2024</p>
            </div>
          </div>
          
          <div className="relative w-28 h-28 flex items-center justify-center">
            {/* Background Circle */}
            <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#D1DFDB" strokeWidth="6" />
              {/* Progress Circle (85%) */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="#20836D" strokeWidth="6"
                strokeDasharray="213.6" strokeDashoffset="32" strokeLinecap="round" />
            </svg>
            <i className="fa-solid fa-wrench text-[#20836D] text-3xl"></i>
            {/* Badge 85% */}
            <div className="absolute bottom-1 right-0 bg-[#20836D] text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-[#F5F7F6]">
              85%
            </div>
          </div>
        </div>
      </div>

      {/* Top Unit */}
      <div className="mx-5 mt-8 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[18px] font-extrabold text-[#111] tracking-tight">Top Unit</h2>
          <button onClick={() => navigate('/detail-top-unit')} className="text-[11px] font-extrabold text-[#20836D] tracking-widest focus:outline-none">DETAIL LENGKAP</button>
        </div>
        
        <div className="flex flex-col gap-6">
          {/* Unit 1 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="https://placehold.co/150x150/176a58/white?text=AMB" alt="Ambulance" className="w-14 h-14 rounded-full object-cover border-2 border-gray-100" />
              <div>
                <p className="text-[15px] font-extrabold text-black mb-0.5">AMB-KULONPROGO-02</p>
                <p className="text-[11px] font-medium text-gray-500">Bambang S. • Toyota Hiace</p>
              </div>
            </div>
            <div className="flex flex-col items-end justify-center">
              <span className="text-[20px] font-extrabold text-black leading-none">48</span>
              <span className="text-[8px] font-bold text-gray-500 tracking-widest uppercase mt-1">TRIPS</span>
            </div>
          </div>
          
          {/* Divider */}
          <div className="w-full h-px bg-gray-100"></div>

          {/* Unit 2 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="https://placehold.co/150x150/2ca389/white?text=AMB" alt="Ambulance" className="w-14 h-14 rounded-full object-cover border-2 border-gray-100" />
              <div>
                <p className="text-[15px] font-extrabold text-black mb-0.5">AMB-SLEMAN-05</p>
                <p className="text-[11px] font-medium text-gray-500">Wawan K. • Mitsubishi L300</p>
              </div>
            </div>
            <div className="flex flex-col items-end justify-center">
              <span className="text-[20px] font-extrabold text-black leading-none">42</span>
              <span className="text-[8px] font-bold text-gray-500 tracking-widest uppercase mt-1">TRIPS</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Beranda;
