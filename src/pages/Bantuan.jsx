import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Bantuan = () => {
  const navigate = useNavigate();
  const [isBeta, setIsBeta] = useState(false);

  return (
    <div className="bg-[#f7f8f7] min-h-screen flex flex-col pb-6 font-montserrat">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#175b4d] to-[#248671] px-4 py-4 flex items-center gap-4 sticky top-0 z-20 shadow-sm">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-solid fa-arrow-left text-white text-lg"></i>
        </button>
        <h1 className="text-white text-[16px] font-bold tracking-wide">Bantuan</h1>
      </div>

      <div className="px-4 mt-6">
        
        {/* Banner */}
        <div className="bg-gradient-to-br from-[#1a5b4e] to-[#268a73] rounded-[16px] p-6 mb-6 relative overflow-hidden shadow-[0_4px_15px_rgba(38,138,115,0.2)]">
          {/* Watermark Icon */}
          <i className="fa-solid fa-headset absolute -top-2 -right-4 text-[100px] text-white/10 z-0"></i>
          
          <div className="relative z-10 pt-8 pb-2">
            <h2 className="text-[20px] font-extrabold text-white leading-tight mb-1">Apa yang bisa kami bantu?</h2>
            <p className="text-[12px] text-white/90">
              Layanan dukungan 24/7 Nusa Care siap melayani Anda.
            </p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col gap-3 mb-6">
          
          {/* Pusat Bantuan */}
          <div className="bg-white rounded-[16px] p-4 flex items-center gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] cursor-pointer active:bg-gray-50 transition-colors">
            <div className="w-[42px] h-[42px] rounded-full bg-[#cbe6df] flex items-center justify-center shrink-0">
              <i className="fa-solid fa-circle-question text-[#3e5f56] text-[20px]"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-bold text-[#111]">Pusat Bantuan</h3>
              <p className="text-[12px] text-gray-500">Pertanyaan umum</p>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-300 text-[12px]"></i>
          </div>

          {/* Hubungi kami */}
          <div className="bg-white rounded-[16px] p-4 flex items-center gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] cursor-pointer active:bg-gray-50 transition-colors">
            <div className="w-[42px] h-[42px] rounded-full bg-[#cbe6df] flex items-center justify-center shrink-0">
              <i className="fa-solid fa-comments text-[#3e5f56] text-[18px]"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-bold text-[#111]">Hubungi kami</h3>
              <p className="text-[12px] text-gray-500 line-clamp-1">Ngobrol dengan tim dukungan untuk mendapa...</p>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-300 text-[12px]"></i>
          </div>

          {/* Kirim masukan */}
          <div className="bg-white rounded-[16px] p-4 flex items-center gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] cursor-pointer active:bg-gray-50 transition-colors">
            <div className="w-[42px] h-[42px] rounded-full bg-[#cbe6df] flex items-center justify-center shrink-0">
              <i className="fa-solid fa-bug text-[#3e5f56] text-[18px]"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-bold text-[#111]">Kirim masukan</h3>
              <p className="text-[12px] text-gray-500">Masalah teknis, saran.</p>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-300 text-[12px]"></i>
          </div>

          {/* Ketentuan dan Kebijakan Privasi */}
          <div className="bg-white rounded-[16px] p-4 flex items-center gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] cursor-pointer active:bg-gray-50 transition-colors">
            <div className="w-[42px] h-[42px] rounded-full bg-[#cbe6df] flex items-center justify-center shrink-0">
              <i className="fa-solid fa-file-contract text-[#3e5f56] text-[18px]"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-bold text-[#111]">Ketentuan dan Kebijakan Privasi</h3>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-300 text-[12px]"></i>
          </div>

          {/* Laporan saluran */}
          <div className="bg-white rounded-[16px] p-4 flex items-center gap-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] cursor-pointer active:bg-gray-50 transition-colors">
            <div className="w-[42px] h-[42px] rounded-full bg-[#cbe6df] flex items-center justify-center shrink-0">
              <i className="fa-solid fa-circle-exclamation text-[#3e5f56] text-[18px]"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-bold text-[#111]">Laporan saluran</h3>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-300 text-[12px]"></i>
          </div>

        </div>

        {/* Beta Card */}
        <div className="bg-[#edeae9] rounded-[16px] p-4 border border-gray-200/80 mb-10 flex gap-4 shadow-sm">
          <div className="w-[42px] h-[42px] rounded-[12px] bg-[#752f4c] flex items-center justify-center shrink-0 mt-0.5">
            <i className="fa-solid fa-flask text-white text-[20px]"></i>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-[14px] font-bold text-[#111]">Gabung ke versi beta</h3>
              
              {/* Toggle */}
              <div 
                className={`w-10 h-[22px] flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${isBeta ? 'bg-[#268a73]' : 'bg-[#c2cbc8]'}`}
                onClick={() => setIsBeta(!isBeta)}
              >
                <div className={`bg-white w-[14px] h-[14px] rounded-full shadow-sm transform transition-transform duration-300 ${isBeta ? 'translate-x-[18px]' : ''}`}></div>
              </div>

            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed pr-6">
              Dapatkan fitur baru sebelum dirilis. Laporkan bug menggunakan formulir Hubungi kami di atas.
            </p>
          </div>
        </div>

        {/* Footer text */}
        <div className="text-center pb-8">
          <p className="text-[9px] text-[#7a8581] font-bold uppercase tracking-widest mb-1.5">
            NNUSA CARE NAHDLATUL ULAMA SMART AMBULANCE CARE V2.0
          </p>
          <p className="text-[10px] text-[#9ba6a2]">
            Versi 2.3000.1039204872
          </p>
        </div>

      </div>
    </div>
  );
};

export default Bantuan;
