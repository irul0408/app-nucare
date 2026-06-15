import React from 'react';
import { useNavigate } from 'react-router-dom';

const Pelatihan = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col pb-10 font-montserrat">
      {/* Header */}
      <div className="bg-[#358d76] px-4 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <button aria-label="Kembali" onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center">
            <i className="fa-solid fa-arrow-left text-white text-lg"></i>
          </button>
          <h1 className="text-white text-[16px] font-bold tracking-wide">Pelatihan & Sertifikasi</h1>
        </div>
        <button aria-label="Cari Pelatihan" onClick={() => navigate('/cari-pelatihan')} className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-solid fa-magnifying-glass text-white text-lg"></i>
        </button>
      </div>

      <div className="px-5 mt-6">
        
        {/* Status Pembelajaran */}
        <div className="bg-[#fcfdfc] rounded-[16px] p-5 shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-gray-100 mb-8 relative overflow-hidden">
          {/* Watermark Icon (Simulated) */}
          <i className="fa-solid fa-graduation-cap absolute -right-6 -bottom-6 text-[120px] text-gray-100/50 -rotate-12 z-0"></i>
          
          <div className="relative z-10 flex items-end justify-between">
            <div className="flex-1 pr-4">
              <p className="text-[#1a6857] text-[9px] font-extrabold tracking-widest uppercase mb-1">STATUS PEMBELAJARAN</p>
              <h2 className="text-[18px] font-extrabold text-[#111] mb-2 leading-tight">Penyelamatan Medis Lanjutan</h2>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Selesaikan modul terakhir untuk mendapatkan sertifikasi khusus armada darurat.
              </p>
            </div>
            <div className="flex flex-col items-end shrink-0">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-[28px] font-extrabold text-[#1a6857] leading-none">85%</span>
              </div>
              <p className="text-[9px] font-bold text-gray-500 mb-2 text-right">Modul 4 dari 5</p>
              <div className="w-[80px] h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-[85%] h-full bg-[#1a6857] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Sertifikasi Aktif */}
        <div className="mb-8">
          <h3 className="text-[16px] font-extrabold text-[#111] mb-4">Sertifikasi Aktif</h3>
          <div className="grid grid-cols-2 gap-3">
            
            {/* Card 1 */}
            <div className="bg-white rounded-[16px] p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="w-8 h-8 rounded-full bg-[#f0f7f4] flex items-center justify-center">
                  <i className="fa-solid fa-shield-heart text-[#358d76] text-[13px]"></i>
                </div>
                <div className="bg-[#e2f3e8] px-2 py-1 rounded-full">
                  <span className="text-[#1a6857] text-[8px] font-extrabold tracking-wider uppercase">VALID</span>
                </div>
              </div>
              <h4 className="text-[13px] font-bold text-[#111] mb-1.5 leading-tight flex-1">Bantuan Hidup Dasar (BHD)</h4>
              <p className="text-[10px] text-gray-500">Berakhir: 12 Des 2025</p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-[16px] p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#c82333]"></div>
              <div className="flex items-start justify-between mb-4 pl-2">
                <div className="w-8 h-8 rounded-full bg-[#fceeed] flex items-center justify-center">
                  <i className="fa-solid fa-truck-medical text-[#c82333] text-[13px]"></i>
                </div>
                <div className="bg-[#fceeed] px-2 py-1 rounded-full flex items-center gap-1">
                  <span className="text-[#c82333] text-[8px] font-extrabold tracking-wider uppercase">SEGERA BERAKHIR</span>
                  <i className="fa-solid fa-triangle-exclamation text-[#c82333] text-[8px]"></i>
                </div>
              </div>
              <h4 className="text-[13px] font-bold text-[#111] mb-1.5 leading-tight flex-1 pl-2">Mengemudi Defensif</h4>
              <p className="text-[10px] text-gray-500 pl-2">Berakhir: 15 Okt 2024</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-[16px] p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="w-8 h-8 rounded-full bg-[#f0f7f4] flex items-center justify-center">
                  <i className="fa-solid fa-shield-virus text-[#358d76] text-[13px]"></i>
                </div>
                <div className="bg-[#e2f3e8] px-2 py-1 rounded-full">
                  <span className="text-[#1a6857] text-[8px] font-extrabold tracking-wider uppercase">VALID</span>
                </div>
              </div>
              <h4 className="text-[13px] font-bold text-[#111] mb-1.5 leading-tight flex-1">Protokol Keamanan Pasien</h4>
              <p className="text-[10px] text-gray-500">Berakhir: 28 Jan 2026</p>
            </div>

          </div>
        </div>

        {/* Pelatihan Tersedia */}
        <div>
          <h3 className="text-[16px] font-extrabold text-[#111] mb-4">Pelatihan Tersedia</h3>
          
          <div className="flex flex-col gap-4">
            {/* Training 1 */}
            <div className="bg-[#f5f8f7] rounded-[20px] overflow-hidden flex shadow-sm border border-gray-50 h-[160px]">
              <div className="w-[40%] bg-gray-300 relative">
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop" alt="Medis" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80" />
                <div className="absolute inset-0 bg-[#358d76]/40"></div>
              </div>
              <div className="w-[60%] p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="bg-[#dcf2e3] px-1.5 py-0.5 rounded flex items-center">
                      <span className="text-[#1a6857] text-[8px] font-extrabold tracking-wider uppercase">MEDIS</span>
                    </div>
                    <span className="text-[9px] text-gray-500 font-medium">• 4 Jam Belajar</span>
                  </div>
                  <h4 className="text-[14px] font-bold text-[#111] leading-tight mb-1">Penanganan Peralatan Medis</h4>
                  <p className="text-[9px] text-gray-500 leading-relaxed line-clamp-2">
                    Pelajari cara pengoperasian ventilator portabel dan monitor jantung selama transit darurat.
                  </p>
                </div>
                <button className="bg-[#42a38c] text-white text-[11px] font-bold px-4 py-2 rounded-full self-start focus:outline-none shadow-sm mt-2">
                  Ikuti Pelatihan
                </button>
              </div>
            </div>

            {/* Training 2 */}
            <div className="bg-[#f5f8f7] rounded-[20px] overflow-hidden flex shadow-sm border border-gray-50 h-[160px]">
              <div className="w-[60%] p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="bg-[#ecd6dc] px-1.5 py-0.5 rounded flex items-center">
                      <span className="text-[#8c3556] text-[8px] font-extrabold tracking-wider uppercase">OPERASIONAL</span>
                    </div>
                    <span className="text-[9px] text-gray-500 font-medium">• 2 Jam Belajar</span>
                  </div>
                  <h4 className="text-[14px] font-bold text-[#111] leading-tight mb-1">Protokol Kebersihan Armada</h4>
                  <p className="text-[9px] text-gray-500 leading-relaxed line-clamp-2">
                    Standar sanitasi tingkat rumah sakit untuk menjaga keamanan pengemudi dan penumpang.
                  </p>
                </div>
                <button className="bg-white text-[#1a6857] border border-[#1a6857] text-[11px] font-bold px-4 py-2 rounded-full self-start focus:outline-none shadow-sm mt-2">
                  Ikuti Pelatihan
                </button>
              </div>
              <div className="w-[40%] bg-[#1a2421] relative">
                <img src="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=600&auto=format&fit=crop" alt="Operasional" className="absolute inset-0 w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-[#0d1c17]/60"></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Pelatihan;
