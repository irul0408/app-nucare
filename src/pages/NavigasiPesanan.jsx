import React from 'react';
import { useNavigate } from 'react-router-dom';

const NavigasiPesanan = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen overflow-hidden font-montserrat bg-[#dce4e1] flex flex-col">
      
      {/* Map Background (Placeholder) */}
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093706!2d144.9537353159048!3d-37.81720974201396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sau!4v1620803565651!5m2!1sen!2sau" 
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-60 mix-blend-multiply" 
        style={{border: 0, filter: 'grayscale(0.4) contrast(1.1)'}} 
        allowFullScreen="" 
        loading="lazy">
      </iframe>

      {/* Fake Route Overlay */}
      <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Light Green Route Line */}
        <path d="M 20 100 Q 30 70 60 65 T 100 40" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" className="opacity-80" />
        {/* Dark Green Route Line */}
        <path d="M 50 90 Q 48 50 70 40 T 40 20" fill="none" stroke="#2e644b" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Start Point (Red) */}
        <circle cx="40" cy="20" r="2.5" fill="#c53030" stroke="white" strokeWidth="0.5" />
        
        {/* End Point (Dark Green) */}
        <circle cx="50" cy="90" r="2.5" fill="#143c27" />
      </svg>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-[#186b56] to-[#1e7861] px-4 py-4 flex items-center justify-between z-10 shadow-md">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-solid fa-bars text-white/90 text-xl"></i>
        </button>
        <h1 className="text-white/90 text-[16px] font-bold tracking-wide">Order #8824 - In Progress</h1>
        <button className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-regular fa-bell text-white/90 text-xl"></i>
        </button>
      </div>

      {/* Navigation Instruction Banner */}
      <div className="absolute top-[80px] left-4 right-4 bg-[#237f69] rounded-[16px] p-4 flex items-center gap-4 z-10 shadow-xl">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
          <i className="fa-solid fa-turn-up text-white text-[22px] rotate-90"></i>
        </div>
        <div>
          <p className="text-white/80 text-[10px] font-extrabold mb-0.5 tracking-wider">200m</p>
          <p className="text-white text-[16px] font-bold leading-tight">Belok Kanan ke Jl. M.H. Thamrin</p>
        </div>
      </div>

      {/* Destination Info Box */}
      <div className="absolute bottom-[95px] left-4 bg-[#217762] rounded-[10px] p-3 z-10 shadow-lg max-w-[200px]">
        <p className="text-white/70 text-[9px] font-extrabold tracking-widest uppercase mb-1">DESTINASI</p>
        <p className="text-white text-[13px] font-bold leading-tight mb-2">Grand Indonesia, Menteng</p>
        <div className="flex items-center gap-1.5">
          <i className="fa-regular fa-clock text-white/80 text-[10px]"></i>
          <p className="text-white/90 text-[10px] font-medium tracking-wide">Estimasi: 14:45</p>
        </div>
      </div>

      {/* Floating Map Controls */}
      <div className="absolute bottom-[95px] right-4 flex flex-col gap-2 z-10">
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center focus:outline-none active:bg-gray-50 border border-gray-100">
          <i className="fa-solid fa-crosshairs text-[#217762] text-[18px]"></i>
        </button>
        <div className="flex flex-col shadow-lg rounded-lg overflow-hidden border border-gray-100">
          <button className="w-10 h-10 bg-white flex items-center justify-center border-b border-gray-100 active:bg-gray-50 focus:outline-none">
            <i className="fa-solid fa-plus text-gray-600 text-sm"></i>
          </button>
          <button className="w-10 h-10 bg-white flex items-center justify-center active:bg-gray-50 focus:outline-none">
            <i className="fa-solid fa-minus text-gray-600 text-sm"></i>
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white shadow-[0_-5px_30px_rgba(0,0,0,0.08)] z-20 px-5 py-4 flex items-center justify-between rounded-t-[12px]">
        
        {/* Stats */}
        <div className="flex items-center gap-4">
          <div>
            <p className="text-[#15795c] text-[18px] font-extrabold leading-none">15 min</p>
            <p className="text-[9px] font-extrabold text-gray-500 tracking-widest mt-1.5">WAKTU TIBA</p>
          </div>
          <div className="w-px h-8 bg-gray-200"></div>
          <div>
            <p className="text-black text-[18px] font-extrabold leading-none">4.2 km</p>
            <p className="text-[9px] font-extrabold text-gray-500 tracking-widest mt-1.5">JARAK</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="w-11 h-11 rounded-full bg-[#eff4f1] flex items-center justify-center focus:outline-none active:bg-gray-200 transition-colors shadow-sm">
            <i className="fa-solid fa-comment-dots text-[#15795c] text-[18px]"></i>
          </button>
          <button className="bg-[#bc2825] text-white px-7 py-3 rounded-[12px] text-[14px] font-bold shadow-md focus:outline-none active:opacity-90 transition-opacity tracking-wide">
            Selesai
          </button>
        </div>

      </div>
    </div>
  );
};

export default NavigasiPesanan;
