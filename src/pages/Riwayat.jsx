import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Riwayat = () => {
  const navigate = useNavigate();
  // State for the top filter tabs (Biaya, Trip, Aduan). 
  // In the screenshot, 'TRIP' is active, but the title says "Laporan keuangan". 
  // Let's just mock the UI to look exactly like the screenshot.
  const [activeTab, setActiveTab] = useState('TRIP');

  return (
    <div className="bg-[#fcfcfc] min-h-screen flex flex-col font-montserrat pb-24">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#176a58] to-[#2ca389] px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gray-900 border border-white/20 flex items-center justify-center overflow-hidden">
             <i className="fa-solid fa-user-tie text-white/50 text-xl mt-2"></i>
          </div>
          <div>
            <p className="text-white text-[16px] font-bold tracking-wide">Andre R.H.</p>
          </div>
        </div>
        <button onClick={() => navigate('/notifikasi')} className="focus:outline-none">
          <i className="fa-regular fa-bell text-white text-xl"></i>
        </button>
      </div>

      <div className="px-5 pt-8">
        
        {/* Top Tabs (Biaya, Trip, Aduan) */}
        <div className="flex justify-between items-center px-4 mb-10">
          
          {/* BIAYA */}
          <div 
            className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => navigate('/riwayat-biaya')}
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${activeTab === 'BIAYA' ? 'bg-[#20836D] shadow-md' : 'bg-[#F0F2F1]'}`}>
              <i className={`fa-solid fa-money-bill-1-wave text-2xl ${activeTab === 'BIAYA' ? 'text-white' : 'text-[#4A645C]'}`}></i>
            </div>
            <span className={`text-[11px] font-bold tracking-widest ${activeTab === 'BIAYA' ? 'text-[#20836D]' : 'text-gray-600'}`}>BIAYA</span>
          </div>

          {/* TRIP */}
          <div 
            className="flex flex-col items-center cursor-pointer relative"
            onClick={() => setActiveTab('TRIP')}
          >
            {/* Active Highlight Card */}
            {activeTab === 'TRIP' && (
              <div className="absolute inset-0 -m-3 border border-gray-100 bg-white rounded-[28px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] -z-10"></div>
            )}
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all ${activeTab === 'TRIP' ? 'bg-[#20836D] shadow-md' : 'bg-[#F0F2F1]'}`}>
              <i className={`fa-solid fa-truck text-2xl ${activeTab === 'TRIP' ? 'text-white' : 'text-[#4A645C]'}`}></i>
            </div>
            <span className={`text-[11px] font-bold tracking-widest ${activeTab === 'TRIP' ? 'text-[#20836D]' : 'text-gray-600'}`}>TRIP</span>
          </div>

          {/* ADUAN */}
          <div 
            className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => setActiveTab('ADUAN')}
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${activeTab === 'ADUAN' ? 'bg-[#20836D] shadow-md' : 'bg-[#F0F2F1]'}`}>
              <i className={`fa-solid fa-triangle-exclamation text-2xl ${activeTab === 'ADUAN' ? 'text-white' : 'text-[#4A645C]'}`}></i>
            </div>
            <span className={`text-[11px] font-bold tracking-widest ${activeTab === 'ADUAN' ? 'text-[#20836D]' : 'text-gray-600'}`}>ADUAN</span>
          </div>

        </div>

        {/* Title & Filter */}
        <div className="mb-6">
          <h2 className="text-[19px] font-extrabold text-[#111] tracking-tight mb-1">Aktivitas Terbaru</h2>
          <div className="flex justify-between items-center">
            <p className="text-[13px] font-medium text-gray-500">Laporan keuangan 7 hari terakhir</p>
            <button className="text-[12px] font-extrabold text-[#156150] hover:opacity-80 transition">Rentang Waktu</button>
          </div>
        </div>

        {/* Activity List */}
        <div className="flex flex-col gap-4">
          
          {/* Item 1 */}
          <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#F5F7F6] flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-gas-pump text-[#156150] text-lg"></i>
              </div>
              <div>
                <p className="text-[15px] font-bold text-gray-900 mb-0.5 leading-snug">Isi Pertamax -<br/>SPBU 31.124</p>
                <p className="text-[11px] font-medium text-gray-500">10:45 • Bahan Bakar</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-[15px] font-extrabold text-black mb-1.5">Rp 350.000</p>
              <div className="bg-[#e9f5f1] text-[#1a7661] text-[9px] font-extrabold tracking-widest uppercase px-2 py-1 rounded">
                BERHASIL
              </div>
            </div>
          </div>

          {/* Item 2 */}
          <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#F5F7F6] flex items-center justify-center flex-shrink-0">
                <span className="text-[#156150] text-xl font-extrabold">P</span>
              </div>
              <div>
                <p className="text-[15px] font-bold text-gray-900 mb-0.5 leading-snug">Parkir RS Medika</p>
                <p className="text-[11px] font-medium text-gray-500">08:20 • Tol/Parkir</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-[15px] font-extrabold text-black mb-1.5">Rp 15.000</p>
              <div className="bg-[#e9f5f1] text-[#1a7661] text-[9px] font-extrabold tracking-widest uppercase px-2 py-1 rounded">
                BERHASIL
              </div>
            </div>
          </div>

          {/* Item 3 */}
          <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#F5F7F6] flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-van-shuttle text-[#156150] text-lg"></i>
              </div>
              <div>
                <p className="text-[15px] font-bold text-gray-900 mb-0.5 leading-snug">Kesehatan</p>
                <p className="text-[11px] font-medium text-gray-500">07.00 • RS Sardjito</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-[15px] font-extrabold text-black mb-1.5">Rp 150.000</p>
              <div className="bg-[#e9f5f1] text-[#1a7661] text-[9px] font-extrabold tracking-widest uppercase px-2 py-1 rounded">
                BERHASIL
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Riwayat;
