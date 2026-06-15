import React from 'react';
import { useNavigate } from 'react-router-dom';

const AduanBaru = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col pb-32 font-montserrat">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#176a58] to-[#20836D] px-4 py-4 flex items-center gap-3 sticky top-0 z-20">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-solid fa-arrow-left text-white text-lg"></i>
        </button>
        <h1 className="text-white text-[16px] font-bold tracking-wide">Aduan</h1>
      </div>

      <div className="px-5 mt-6">
        
        {/* Title Section */}
        <p className="text-[#20836D] text-[10px] font-extrabold tracking-widest uppercase mb-1.5">LAPORAN KENDALA</p>
        <h2 className="text-[26px] font-extrabold text-[#111] mb-3 tracking-tight">Aduan Baru</h2>
        <p className="text-[13px] text-gray-500 mb-8 leading-relaxed">
          Laporkan kendala selama perjalanan saat menjemput atau mengantarkan pasien agar Driver terdekat dapat segera memberikan bantuan dan koordinasi.
        </p>

        {/* Form Card */}
        <div className="bg-white rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 p-6 relative pb-12 mb-10">
          
          <div className="mb-5">
            <label className="block text-[14px] font-bold text-black mb-2">Deskripsi Kejadian</label>
            <textarea 
              className="w-full bg-[#f2f4f3] rounded-[16px] p-4 text-[13px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#20836D]/30 resize-none h-32 placeholder-gray-400"
              placeholder="Jelaskan detail permasalahan secara rinci..."
            ></textarea>
          </div>

          <div className="mb-2">
            <label className="block text-[14px] font-bold text-black mb-2">Lampiran Foto</label>
            <div className="bg-[#f5f8f7] border-2 border-dashed border-gray-300 rounded-[16px] flex flex-col items-center justify-center py-8 cursor-pointer hover:bg-[#eff4f2] transition-colors">
              <div className="w-12 h-12 bg-[#e6f0ed] rounded-full flex items-center justify-center mb-3 relative">
                <i className="fa-solid fa-camera text-[#20836D] text-[20px]"></i>
                <div className="absolute top-2.5 right-2.5 w-3 h-3 bg-white rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-plus text-[#20836D] text-[8px]"></i>
                </div>
              </div>
              <span className="text-[#20836D] text-[13px] font-bold mb-1">Unggah Foto Bukti</span>
              <span className="text-gray-500 text-[10px]">PNG, JPG (Maks. 5MB)</span>
            </div>
          </div>

          {/* Submit Button (Overlapping Card Bottom) */}
          <button className="absolute -bottom-6 left-6 right-6 bg-[#278672] text-white rounded-full py-4 shadow-[0_8px_20px_rgba(39,134,114,0.3)] flex items-center justify-center gap-3 focus:outline-none active:scale-[0.98] transition-transform">
            <span className="text-[14px] font-bold tracking-wide">Kirim Aduan</span>
            <i className="fa-regular fa-paper-plane text-[16px] -rotate-12 mb-0.5"></i>
          </button>

        </div>

      </div>
    </div>
  );
};

export default AduanBaru;
