import React from 'react';
import { useNavigate } from 'react-router-dom';

const Aduan = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col pb-32 font-montserrat">
      {/* Header */}
      <div className="bg-[#176a58] px-4 py-4 flex items-center gap-3 sticky top-0 z-20">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-solid fa-arrow-left text-white text-lg"></i>
        </button>
        <h1 className="text-white text-[16px] font-bold tracking-wide">Aduan</h1>
      </div>

      <div className="px-5 mt-6">
        
        {/* Title */}
        <h2 className="text-[24px] font-extrabold text-[#111] mb-2 tracking-tight">Riwayat Laporan</h2>
        <p className="text-[13px] text-gray-500 mb-6 leading-relaxed">
          Pantau status aduan Anda secara real-time dan tinjau riwayat penyelesaian masalah unit serta pelayanan.
        </p>

        {/* Summary Cards */}
        <div className="flex gap-4 mb-8">
          {/* Sedang Diproses */}
          <div className="flex-1 bg-[#f4f6f5] rounded-[20px] p-5 flex flex-col shadow-sm">
            <div className="relative mb-3 self-start">
              <i className="fa-regular fa-clipboard text-[#20836D] text-[28px]"></i>
              <i className="fa-solid fa-clock absolute -bottom-1 -right-2 text-[#20836D] text-[14px] bg-[#f4f6f5] rounded-full border border-[#f4f6f5]"></i>
            </div>
            <span className="text-[36px] font-extrabold text-black leading-none mb-1">12</span>
            <span className="text-[10px] font-extrabold text-gray-600 tracking-widest uppercase">SEDANG<br/>DIPROSES</span>
          </div>
          
          {/* Selesai Ditangani */}
          <div className="flex-1 bg-[#20836D] rounded-[20px] p-5 flex flex-col shadow-sm">
            <div className="relative mb-3 self-start">
              <i className="fa-solid fa-certificate text-white text-[30px]"></i>
              <i className="fa-solid fa-check absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#20836D] text-[14px]"></i>
            </div>
            <span className="text-[36px] font-extrabold text-white leading-none mb-1">148</span>
            <span className="text-[10px] font-extrabold text-white/90 tracking-widest uppercase">SELESAI<br/>DITANGANI</span>
          </div>
        </div>

        {/* Aduan Terbaru */}
        <h3 className="text-[17px] font-extrabold text-[#111] mb-4">Aduan Terbaru</h3>

        <div className="flex flex-col gap-4">
          
          {/* Card 1 */}
          <div className="bg-white rounded-[24px] shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-[#2a7a6c] px-3 py-1.5 rounded-full shrink-0">
                <span className="text-white text-[9px] font-bold tracking-widest uppercase">KENDALA UNIT</span>
              </div>
              <div className="bg-[#f0f2f0] px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0">
                <i className="fa-regular fa-clock text-gray-500 text-[10px]"></i>
                <span className="text-gray-600 text-[10px] font-bold">Diproses</span>
              </div>
            </div>
            <h4 className="text-[16px] font-bold text-black mb-3 leading-tight">Rem Bunyi & Kurang Pakem</h4>
            
            <div className="flex items-center gap-2 mb-1.5">
              <i className="fa-solid fa-location-dot text-gray-400 text-sm w-4 text-center"></i>
              <span className="text-[13px] text-gray-600">Pool Cengkareng, Jakarta Barat</span>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <i className="fa-regular fa-calendar text-gray-400 text-sm w-4 text-center"></i>
              <span className="text-[13px] text-gray-600">24 Okt 2023 • 08:45 WIB</span>
            </div>
            
            <div className="w-full h-px border-b border-dashed border-gray-200 mb-4"></div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Avatar" className="w-7 h-7 rounded-full object-cover border-2 border-white relative z-10 shadow-sm" />
                <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center border-2 border-white -ml-2 relative z-0 shadow-sm">
                  <span className="text-[9px] font-bold text-gray-600">+2</span>
                </div>
              </div>
              <span className="text-[11px] text-gray-500 italic">Teknisi sedang mengecek unit</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-[24px] shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-[#8c3556] px-3 py-1.5 rounded-full shrink-0">
                <span className="text-white text-[9px] font-bold tracking-widest uppercase">PERILAKU DRIVER</span>
              </div>
              <div className="bg-[#e7f4ed] px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0">
                <i className="fa-solid fa-check-circle text-[#20836D] text-[10px]"></i>
                <span className="text-[#20836D] text-[10px] font-bold">Selesai</span>
              </div>
            </div>
            <h4 className="text-[16px] font-bold text-black mb-3 leading-tight">Driver Merokok dalam Kabin</h4>
            
            <div className="flex items-center gap-2 mb-1.5">
              <i className="fa-solid fa-location-dot text-gray-400 text-sm w-4 text-center"></i>
              <span className="text-[13px] text-gray-600">Rest Area KM 57, Tol Japek</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-regular fa-calendar text-gray-400 text-sm w-4 text-center"></i>
              <span className="text-[13px] text-gray-600">22 Okt 2023 • 14:20 WIB</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-[24px] shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-[#e4e6e5] px-3 py-1.5 rounded-full shrink-0">
                <span className="text-black text-[9px] font-bold tracking-widest uppercase">GRUP</span>
              </div>
              <div className="bg-[#fceeed] px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0">
                <i className="fa-solid fa-circle-exclamation text-[#b92b27] text-[10px]"></i>
                <span className="text-[#b92b27] text-[10px] font-bold">Dilaporkan</span>
              </div>
            </div>
            <h4 className="text-[16px] font-bold text-black mb-3 leading-tight">Koordinasi Bongkar Muat</h4>
            
            <div className="flex items-center gap-2 mb-1.5">
              <i className="fa-solid fa-location-dot text-gray-400 text-sm w-4 text-center"></i>
              <span className="text-[13px] text-gray-600">Gudang Distribusi Pusat</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-regular fa-calendar text-gray-400 text-sm w-4 text-center"></i>
              <span className="text-[13px] text-gray-600">21 Okt 2023 • 19:10 WIB</span>
            </div>
          </div>

        </div>

      </div>

      {/* Floating Action Button */}
      <button onClick={() => navigate('/aduan-baru')} className="fixed bottom-24 right-5 w-[52px] h-[52px] bg-[#2a8b79] text-white rounded-full shadow-[0_4px_15px_rgba(42,139,121,0.4)] flex items-center justify-center focus:outline-none active:scale-95 transition-transform z-10">
        <i className="fa-solid fa-plus text-[22px]"></i>
      </button>

    </div>
  );
};

export default Aduan;
