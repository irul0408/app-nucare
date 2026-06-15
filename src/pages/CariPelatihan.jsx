import React from 'react';
import { useNavigate } from 'react-router-dom';

const CariPelatihan = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col pb-10 font-montserrat">
      {/* Header */}
      <div className="bg-[#247668] px-4 py-4 flex items-center gap-3 sticky top-0 z-20">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center shrink-0">
          <i className="fa-solid fa-arrow-left text-[#0a2923] text-lg"></i>
        </button>
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <i className="fa-solid fa-magnifying-glass text-gray-500 text-[14px]"></i>
          </div>
          <input 
            type="text" 
            className="w-full bg-[#f4f6f5] text-[#111] text-[14px] rounded-full pl-10 pr-4 py-2 focus:outline-none placeholder-gray-500 font-medium" 
            placeholder="Cari Pelatihan..." 
            autoFocus
          />
        </div>
      </div>

      <div className="px-5 mt-6">
        
        {/* Pencarian Terakhir */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-extrabold text-[#111]">Pencarian Terakhir</h3>
            <button className="text-[12px] font-bold text-[#111]">Hapus Semua</button>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="bg-[#f5f7f6] rounded-[16px] px-4 py-3.5 flex items-center gap-3 cursor-pointer">
              <i className="fa-solid fa-clock-rotate-left text-gray-600 text-[14px]"></i>
              <span className="text-[13px] text-[#111] font-medium">BHD (Bantuan Hidup Dasar)</span>
            </div>
            <div className="bg-[#f5f7f6] rounded-[16px] px-4 py-3.5 flex items-center gap-3 cursor-pointer">
              <i className="fa-solid fa-clock-rotate-left text-gray-600 text-[14px]"></i>
              <span className="text-[13px] text-[#111] font-medium">Defensive Driving</span>
            </div>
            <div className="bg-[#f5f7f6] rounded-[16px] px-4 py-3.5 flex items-center gap-3 cursor-pointer">
              <i className="fa-solid fa-clock-rotate-left text-gray-600 text-[14px]"></i>
              <span className="text-[13px] text-[#111] font-medium">Sertifikasi Driver Ambulans</span>
            </div>
          </div>
        </div>

        {/* Saran Untuk Anda */}
        <div>
          <h3 className="text-[16px] font-extrabold text-[#111] mb-4">Saran Untuk Anda</h3>
          
          <div className="flex flex-col gap-4">
            
            {/* Card 1 */}
            <div className="bg-white rounded-[20px] shadow-[0_2px_15px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden">
              <div className="relative h-[150px]">
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop" alt="Resusitasi" className="w-full h-full object-cover" />
                <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 rounded">
                  <span className="text-white text-[9px] font-extrabold tracking-widest uppercase">8 MODUL</span>
                </div>
              </div>
              <div className="p-4">
                <span className="text-[#1c6453] text-[9px] font-extrabold tracking-widest uppercase mb-1.5 block">KESEHATAN</span>
                <h4 className="text-[16px] font-bold text-[#111] leading-tight mb-3">Manajemen Trauma & Resusitasi Cepat</h4>
                <div className="flex items-center gap-4 text-gray-600 text-[12px] font-medium">
                  <div className="flex items-center gap-1.5">
                    <i className="fa-regular fa-clock"></i>
                    <span>4j 30m</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <i className="fa-regular fa-star"></i>
                    <span>4.9</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-[20px] shadow-[0_2px_15px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden">
              <div className="relative h-[150px]">
                <img src="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=800&auto=format&fit=crop" alt="Armada" className="w-full h-full object-cover" />
                <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 rounded">
                  <span className="text-white text-[9px] font-extrabold tracking-widest uppercase">5 MODUL</span>
                </div>
              </div>
              <div className="p-4">
                <span className="text-[#2c5344] text-[9px] font-extrabold tracking-widest uppercase mb-1.5 block">OPERASIONAL</span>
                <h4 className="text-[16px] font-bold text-[#111] leading-tight mb-3">Protokol Penanganan Armada Darurat</h4>
                <div className="flex items-center gap-4 text-gray-600 text-[12px] font-medium">
                  <div className="flex items-center gap-1.5">
                    <i className="fa-regular fa-clock"></i>
                    <span>2j 15m</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <i className="fa-regular fa-star"></i>
                    <span>4.8</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#f5f7f6] rounded-[24px] overflow-hidden shadow-sm border border-gray-50">
              <div className="h-[180px] relative bg-[#153a33]">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" alt="Pusat Kendali" className="w-full h-full object-cover mix-blend-multiply opacity-80" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="bg-[#2a7a6c] px-2 py-1 rounded">
                    <span className="text-white text-[9px] font-extrabold tracking-wider uppercase">BARU</span>
                  </div>
                  <span className="text-[#2a7a6c] text-[10px] font-extrabold tracking-widest uppercase">SERTIFIKASI KHUSUS</span>
                </div>
                <h4 className="text-[18px] font-extrabold text-[#111] leading-tight mb-2">Kesiapsiagaan Krisis & Evakuasi Skala Besar</h4>
                <p className="text-[13px] text-gray-500 leading-relaxed mb-6">
                  Pelatihan mendalam mengenai koordinasi antar unit dalam skenario darurat nasional...
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-gray-700 text-[12px] font-bold">
                    <div className="flex items-center gap-1.5">
                      <i className="fa-solid fa-layer-group text-[14px]"></i>
                      <span>12 Modul</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <i className="fa-solid fa-award text-[14px]"></i>
                      <span>Sertifikat BNSP</span>
                    </div>
                  </div>
                  <button className="w-9 h-9 rounded-full bg-[#2a7a6c] flex items-center justify-center shrink-0 shadow-md">
                    <i className="fa-solid fa-chevron-right text-white text-[14px]"></i>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CariPelatihan;
