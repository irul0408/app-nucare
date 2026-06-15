import React from 'react';
import { useNavigate } from 'react-router-dom';

const RiwayatBiaya = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col font-montserrat pb-28 relative">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#176a58] to-[#2ca389] px-6 py-5 flex items-center shadow-sm sticky top-0 z-50">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="mr-4 text-white hover:text-gray-200 transition focus:outline-none">
          <i className="fa-solid fa-arrow-left text-lg"></i>
        </button>
        <h1 className="text-white text-[17px] font-bold tracking-wide">Riwayat Biaya</h1>
      </div>

      <div className="px-5 pt-6 flex-grow">
        
        {/* Top Summary Card */}
        <div className="bg-[#20836D] rounded-[20px] p-6 shadow-[0_10px_25px_rgba(32,131,109,0.25)] relative overflow-hidden mb-6">
          {/* Decorative background shape */}
          <div className="absolute top-0 right-0 -mt-6 -mr-6 opacity-10">
            <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="20" y="20" width="80" height="80" rx="20" border="4" stroke="white" strokeWidth="10" />
              <rect x="50" y="50" width="80" height="80" rx="20" border="4" stroke="white" strokeWidth="10" />
            </svg>
          </div>

          <div className="relative z-10">
            <p className="text-[10px] font-extrabold text-[#7fc4b4] tracking-widest uppercase mb-1">TOTAL PENGELUARAN BULAN INI</p>
            <p className="text-[32px] font-extrabold text-white leading-none mb-3">Rp 2.450.000</p>
            <div className="inline-flex items-center gap-1.5 bg-[#156150]/60 px-3 py-1.5 rounded-full border border-white/10">
              <i className="fa-solid fa-arrow-trend-down text-[#7fc4b4] text-[10px]"></i>
              <span className="text-[11px] font-medium text-white/90">4% lebih rendah dari bulan lalu</span>
            </div>
          </div>
        </div>

        {/* Title & Filter */}
        <div className="mb-5">
          <h2 className="text-[18px] font-extrabold text-[#111] tracking-tight mb-0.5">Aktivitas Terbaru</h2>
          <div className="flex justify-between items-center">
            <p className="text-[13px] font-medium text-gray-500">Laporan keuangan 7 hari terakhir</p>
            <button className="text-[12px] font-extrabold text-[#156150] hover:opacity-80 transition">Rentang Waktu</button>
          </div>
        </div>

        {/* List of Activities Grouped by Date */}
        <div className="flex flex-col gap-6">
          
          {/* Group: 24 MEI 2024 */}
          <div>
            <h3 className="text-[10px] font-extrabold text-gray-500 tracking-widest uppercase mb-3 ml-1">24 MEI 2024</h3>
            <div className="flex flex-col gap-3">
              {/* Item 1 */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#F5F7F6] flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-gas-pump text-[#156150] text-lg"></i>
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-gray-900 mb-0.5 leading-tight">Isi Pertamax -<br/>SPBU 31.124</p>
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
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#F5F7F6] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#156150] text-lg font-extrabold">P</span>
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-gray-900 mb-0.5 leading-tight">Parkir RS Medika</p>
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
            </div>
          </div>

          {/* Group: 23 MEI 2024 */}
          <div>
            <h3 className="text-[10px] font-extrabold text-gray-500 tracking-widest uppercase mb-3 ml-1">23 MEI 2024</h3>
            <div className="flex flex-col gap-3">
              {/* Item 1 */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#F5F7F6] flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-wrench text-[#156150] text-lg"></i>
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-gray-900 mb-0.5 leading-tight">Ganti Oli Mesin</p>
                    <p className="text-[11px] font-medium text-gray-500">16:30 • Servis Rutin</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-[15px] font-extrabold text-black mb-1.5">Rp 650.000</p>
                  <div className="bg-[#f0f0f0] text-gray-500 text-[8px] font-extrabold tracking-widest uppercase px-2 py-1 rounded">
                    MENUNGGU VERIFIKASI
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#F5F7F6] flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-ticket text-[#156150] text-lg"></i>
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-gray-900 mb-0.5 leading-tight">E-Toll Topup</p>
                    <p className="text-[11px] font-medium text-gray-500">09:15 • Tol/Parkir</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-[15px] font-extrabold text-black mb-1.5">Rp 200.000</p>
                  <div className="bg-[#e9f5f1] text-[#1a7661] text-[9px] font-extrabold tracking-widest uppercase px-2 py-1 rounded">
                    BERHASIL
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Group: 22 MEI 2024 */}
          <div>
            <h3 className="text-[10px] font-extrabold text-gray-500 tracking-widest uppercase mb-3 ml-1">22 MEI 2024</h3>
            <div className="flex flex-col gap-3">
              {/* Item 1 */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#F5F7F6] flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-wrench text-[#156150] text-lg"></i>
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-gray-900 mb-0.5 leading-tight">Ganti Oli Mesin</p>
                    <p className="text-[11px] font-medium text-gray-500">16:30 • Servis Rutin</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-[15px] font-extrabold text-black mb-1.5">Rp 650.000</p>
                  <div className="bg-[#f0f0f0] text-gray-500 text-[8px] font-extrabold tracking-widest uppercase px-2 py-1 rounded">
                    MENUNGGU VERIFIKASI
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#F5F7F6] flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-ticket text-[#156150] text-lg"></i>
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-gray-900 mb-0.5 leading-tight">E-Toll Topup</p>
                    <p className="text-[11px] font-medium text-gray-500">09:15 • Tol/Parkir</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-[15px] font-extrabold text-black mb-1.5">Rp 200.000</p>
                  <div className="bg-[#e9f5f1] text-[#1a7661] text-[9px] font-extrabold tracking-widest uppercase px-2 py-1 rounded">
                    BERHASIL
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Ringkasan Berdasarkan Kategori */}
        <div className="mt-8 mb-4">
          <h3 className="text-[10px] font-extrabold text-gray-500 tracking-widest uppercase mb-4 ml-1">RINGKASAN BERDASARKAN KATEGORI</h3>
          <div className="flex gap-4">
            <div className="flex-1 bg-[#F5F7F6] rounded-2xl p-4 border border-gray-100">
              <i className="fa-solid fa-gas-pump text-[#20836D] text-lg mb-4"></i>
              <p className="text-[12px] font-medium text-gray-600 mb-1">BBM</p>
              <p className="text-[18px] font-extrabold text-gray-900">Rp 1.2M</p>
            </div>
            <div className="flex-1 bg-[#F5F7F6] rounded-2xl p-4 border border-gray-100">
              <i className="fa-solid fa-receipt text-[#20836D] text-lg mb-4"></i>
              <p className="text-[12px] font-medium text-gray-600 mb-1">Lainnya</p>
              <p className="text-[18px] font-extrabold text-gray-900">Rp 1.25M</p>
            </div>
          </div>
        </div>

      </div>

      {/* Floating Action Button (FAB) */}
      <div className="fixed bottom-24 right-6 z-40">
        <button onClick={() => navigate('/tambah-biaya')} className="w-14 h-14 bg-[#20836D] rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(32,131,109,0.4)] hover:bg-[#156150] transition-colors focus:outline-none">
          <i className="fa-solid fa-plus text-white text-2xl"></i>
        </button>
      </div>

    </div>
  );
};

export default RiwayatBiaya;
