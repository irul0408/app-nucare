import React from 'react';
import { useNavigate } from 'react-router-dom';

const Privasi = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f8fafa] min-h-screen flex flex-col pb-10 font-montserrat">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#216757] to-[#308d7c] px-4 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <button aria-label="Kembali" onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center">
            <i className="fa-solid fa-arrow-left text-white text-lg"></i>
          </button>
          <h1 className="text-white text-[15px] font-bold tracking-widest uppercase">Privasi & Keamanan</h1>
        </div>
        <img src="https://randomuser.me/api/portraits/men/60.jpg" alt="Profile" className="w-8 h-8 rounded-full border border-white/50 object-cover" />
      </div>

      <div className="px-5 mt-8">
        
        {/* Title Section */}
        <h2 className="text-[28px] font-extrabold text-[#111] leading-tight mb-3">Lindungi Akun &<br/>Data Anda</h2>
        <p className="text-[13px] text-gray-500 leading-relaxed mb-8 pr-4">
          Kelola pengaturan keamanan untuk memastikan operasional logistik Anda tetap aman dan terlindungi setiap saat.
        </p>

        {/* Pengaturan Keamanan */}
        <div className="mb-8">
          <p className="text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-3 px-1">PENGATURAN KEAMANAN</p>
          <div className="flex flex-col gap-2.5">
            {/* Item 1 */}
            <div className="bg-white rounded-[20px] p-4 flex items-center gap-4 shadow-[0_2px_15px_rgba(0,0,0,0.02)] cursor-pointer active:bg-gray-50 transition-colors">
              <div className="w-[50px] h-[50px] rounded-[16px] bg-[#f0f6f4] flex items-center justify-center shrink-0">
                <i className="fa-solid fa-arrow-rotate-right text-[#237d6e] text-[20px]"></i>
              </div>
              <div className="flex-1">
                <h3 className="text-[15px] font-bold text-[#111] mb-0.5">Ubah Kata Sandi</h3>
                <p className="text-[12px] text-gray-500 leading-tight">Update berkala untuk keamanan ekstra</p>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-300 text-[12px]"></i>
            </div>
            
            {/* Item 2 */}
            <div className="bg-white rounded-[20px] p-4 flex items-center gap-4 shadow-[0_2px_15px_rgba(0,0,0,0.02)] cursor-pointer active:bg-gray-50 transition-colors">
              <div className="w-[50px] h-[50px] rounded-[16px] bg-[#f0f6f4] flex items-center justify-center shrink-0">
                <i className="fa-solid fa-shield-halved text-[#237d6e] text-[20px]"></i>
              </div>
              <div className="flex-1">
                <h3 className="text-[15px] font-bold text-[#111] mb-0.5">Verifikasi Dua Langkah</h3>
                <p className="text-[12px] text-gray-500 leading-tight">Tambah lapisan keamanan saat login</p>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-300 text-[12px]"></i>
            </div>

            {/* Item 3 */}
            <div className="bg-white rounded-[20px] p-4 flex items-center gap-4 shadow-[0_2px_15px_rgba(0,0,0,0.02)] cursor-pointer active:bg-gray-50 transition-colors">
              <div className="w-[50px] h-[50px] rounded-[16px] bg-[#f0f6f4] flex items-center justify-center shrink-0">
                <i className="fa-solid fa-desktop text-[#237d6e] text-[18px]"></i>
              </div>
              <div className="flex-1">
                <h3 className="text-[15px] font-bold text-[#111] mb-0.5">Perangkat Tertaut</h3>
                <p className="text-[12px] text-gray-500 leading-tight">Kelola perangkat yang aktif saat ini</p>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-300 text-[12px]"></i>
            </div>
          </div>
        </div>

        {/* Data & Izin */}
        <div className="mb-8">
          <p className="text-[10px] font-extrabold text-gray-400 tracking-widest uppercase mb-3 px-1">DATA & IZIN</p>
          <div className="flex flex-col gap-2.5">
            {/* Item 1 */}
            <div className="bg-white rounded-[20px] p-4 flex items-center gap-4 shadow-[0_2px_15px_rgba(0,0,0,0.02)] cursor-pointer active:bg-gray-50 transition-colors">
              <div className="w-[50px] h-[50px] rounded-[16px] bg-[#f0f6f4] flex items-center justify-center shrink-0">
                <i className="fa-solid fa-shield text-[#237d6e] text-[20px]"></i>
              </div>
              <div className="flex-1">
                <h3 className="text-[15px] font-bold text-[#111] mb-0.5">Privasi Data</h3>
                <p className="text-[12px] text-gray-500 leading-tight">Kelola data perjalanan dan identitas</p>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-300 text-[12px]"></i>
            </div>
            
            {/* Item 2 */}
            <div className="bg-white rounded-[20px] p-4 flex items-center gap-4 shadow-[0_2px_15px_rgba(0,0,0,0.02)] cursor-pointer active:bg-gray-50 transition-colors">
              <div className="w-[50px] h-[50px] rounded-[16px] bg-[#f0f6f4] flex items-center justify-center shrink-0">
                <i className="fa-solid fa-gear text-[#237d6e] text-[20px]"></i>
              </div>
              <div className="flex-1">
                <h3 className="text-[15px] font-bold text-[#111] mb-0.5">Izin Aplikasi</h3>
                <p className="text-[12px] text-gray-500 leading-tight">Lokasi, kamera, dan notifikasi</p>
              </div>
              <i className="fa-solid fa-chevron-right text-gray-300 text-[12px]"></i>
            </div>
          </div>
        </div>

        {/* Guardian Tips */}
        <div className="bg-gradient-to-br from-[#e8f1ec] to-[#d6e7df] rounded-[24px] p-6 relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/40 rounded-full blur-[20px] -mr-12 -mt-12"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-[#237d6e]/5 rounded-full blur-[20px] -mr-8 -mb-8"></div>
          
          <div className="flex items-center gap-2 mb-3 relative z-10">
            <i className="fa-solid fa-shield-virus text-[#1b6351] text-[16px]"></i>
            <span className="text-[#1b6351] text-[11px] font-extrabold tracking-widest uppercase">GUARDIAN TIPS</span>
          </div>
          <p className="text-[13px] text-[#297864] leading-relaxed relative z-10 font-medium">
            Pastikan Anda tidak membagikan kode OTP atau kata sandi kepada siapapun, termasuk petugas resmi Stoic Guardian. Kami tidak akan pernah meminta kredensial Anda.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Privasi;
