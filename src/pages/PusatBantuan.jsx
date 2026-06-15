import React from 'react';
import { useNavigate } from 'react-router-dom';

const PusatBantuan = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen flex flex-col relative">

      <div className="bg-gradient-to-r from-[#176a58] to-[#2ca389] px-6 py-5 flex items-center shadow-sm">
        <button onClick={() => navigate('/login')} className="mr-4 text-white hover:text-gray-200 transition focus:outline-none">
          <i className="fa-solid fa-arrow-left text-lg"></i>
        </button>
        <h1 className="text-white text-lg font-bold tracking-wide">Pusat Bantuan</h1>
      </div>

      <div className="flex-grow flex flex-col items-center px-6 pt-12 pb-6">
        
        <div className="w-28 h-28 bg-[#20836D] rounded-full flex items-center justify-center icon-shadow mb-8 relative">
          <i className="fa-solid fa-comment-dots text-white text-5xl"></i>
        </div>

        <h2 className="text-[22px] font-extrabold text-[#156150] text-center mb-3 leading-tight tracking-tight">
          Menghubungkan ke <br /> WhatsApp...
        </h2>
        <p className="text-[13px] text-gray-700 text-center mb-8 font-medium">
          NU Peduli siap membantu Anda kapan saja.
        </p>

        <div className="w-full bg-white border border-gray-100 rounded-2xl p-5 card-shadow mb-8">
          <div className="flex items-center text-[#20836D] mb-4">
            <i className="fa-regular fa-file-lines text-[13px] mr-2"></i>
            <span className="text-[10px] font-extrabold tracking-[0.15em] uppercase">DETAIL PESAN</span>
          </div>
          
          <div className="bg-[#F5F7F6] p-5 rounded-xl">
            <p className="text-[13px] text-gray-800 italic leading-relaxed">
              "Halo Admin NU Peduli, saya butuh bantuan terkait..."
            </p>
          </div>
        </div>

      </div>

      <div className="px-6 pb-10 w-full mt-auto">
        <button 
          onClick={() => window.open('https://wa.me/6281234567890?text=Halo%20Admin%20NU%20Peduli,%20saya%20butuh%20bantuan%20terkait...', '_blank')}
          className="w-full bg-[#20836D] text-white font-bold text-[15px] py-4 rounded-2xl hover:bg-[#156150] transition-colors shadow-lg mb-4 flex justify-center items-center"
        >
          Buka WhatsApp Sekarang
        </button>
        
        <div className="flex items-start text-gray-600 mt-5">
          <i className="fa-solid fa-circle-info mt-0.5 mr-2 text-[13px]"></i>
          <p className="text-[11px] leading-relaxed font-medium">
            Anda akan diarahkan ke aplikasi WhatsApp secara otomatis.
          </p>
        </div>
      </div>

    </div>
  );
};

export default PusatBantuan;
