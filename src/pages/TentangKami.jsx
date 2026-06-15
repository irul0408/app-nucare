import React from 'react';
import { useNavigate } from 'react-router-dom';

const TentangKami = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col font-montserrat">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#20695a] to-[#349282] px-4 py-4 flex items-center gap-4 sticky top-0 z-20 shadow-sm">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-solid fa-arrow-left text-white text-lg"></i>
        </button>
        <h1 className="text-white text-[17px] font-bold tracking-wide">Tentang Kami</h1>
      </div>

      <div className="px-5 mt-8 flex-1 flex flex-col">
        
        {/* Card Keamanan Utama */}
        <div className="bg-[#f6f8f7] rounded-[24px] p-6 mb-5 shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <i className="fa-solid fa-shield-halved text-[#237d6e] text-[22px]"></i>
            <h2 className="text-[18px] font-extrabold text-[#111]">Keamanan Utama</h2>
          </div>
          <p className="text-[15px] text-gray-600 leading-relaxed">
            Protokol sterilisasi dan penanganan barang medis standar internasional.
          </p>
        </div>

        {/* Card Respons Cepat */}
        <div className="bg-[#f6f8f7] rounded-[24px] p-6 mb-8 shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <i className="fa-solid fa-gauge-high text-[#237d6e] text-[22px]"></i>
            <h2 className="text-[18px] font-extrabold text-[#111]">Respons Cepat</h2>
          </div>
          <p className="text-[15px] text-gray-600 leading-relaxed">
            Sistem dispatch cerdas untuk meminimalkan waktu tunggu armada darurat.
          </p>
        </div>

        {/* Image Section */}
        <div className="relative rounded-[32px] overflow-hidden shadow-lg mb-10 h-[240px]">
          {/* Using a darker/greenish tinted image from unsplash as placeholder */}
          <img src="https://images.unsplash.com/photo-1538100067645-81781bdcb7f0?q=80&w=800&auto=format&fit=crop" alt="Medical Monitors" className="w-full h-full object-cover mix-blend-multiply opacity-90 bg-[#1c554a]" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e3b32] via-[#114a3e]/60 to-[#1c554a]/30 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d2a23] via-transparent to-transparent opacity-80"></div>
          
          <div className="absolute bottom-6 left-6 right-6 z-10">
            <p className="text-white text-[16px] font-medium leading-relaxed tracking-wide">
              "Melayani dengan ketenangan dan ketepatan di setiap perjalanan."
            </p>
          </div>
        </div>

        {/* Footer Text */}
        <div className="mt-auto pb-8 flex justify-center">
          <p className="text-[11px] font-bold text-gray-400 tracking-widest uppercase">
            V2.4.0 • EMERALD TRANSIT INDONESIA
          </p>
        </div>

      </div>
    </div>
  );
};

export default TentangKami;
