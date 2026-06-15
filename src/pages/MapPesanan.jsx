import React from 'react';
import { useNavigate } from 'react-router-dom';

const MapPesanan = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen overflow-hidden font-montserrat bg-gray-200">
      
      {/* Map Background (Placeholder using Google Maps iframe) */}
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093706!2d144.9537353159048!3d-37.81720974201396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sau!4v1620803565651!5m2!1sen!2sau" 
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-80 mix-blend-multiply" 
        style={{border: 0, filter: 'grayscale(0.5) contrast(1.2)'}} 
        allowFullScreen="" 
        loading="lazy">
      </iframe>

      {/* Alternative static map overlay for styling if iframe doesn't match perfectly */}
      <div className="absolute inset-0 bg-[#354f49]/20 z-0 pointer-events-none"></div>

      {/* Map Markers (Static mockups on top of iframe) */}
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-0 flex flex-col items-center">
        {/* Jemput Marker */}
        <div className="w-10 h-10 bg-[#72c05b] rounded-full border-4 border-white shadow-lg flex items-center justify-center relative mb-8">
           <div className="w-3 h-3 bg-white rounded-full"></div>
           {/* Line connecting */}
           <div className="absolute top-full left-1/2 -translate-x-1/2 w-1.5 h-10 bg-black/60 z-[-1]"></div>
        </div>
        
        {/* Tujuan Marker */}
        <div className="w-12 h-12 bg-black rounded-full border-4 border-white shadow-lg flex items-center justify-center">
          <img src="https://placehold.co/100x100/176a58/white?text=A" alt="Car" className="w-8 h-8 rounded-full object-cover" />
        </div>
      </div>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 bg-[#20836D] px-4 py-4 flex items-center justify-between z-10 shadow-md rounded-b-[20px]">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-solid fa-bars text-white text-lg"></i>
        </button>
        <h1 className="text-white text-[15px] font-bold">Order #8824 - In Progress</h1>
        <button className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-regular fa-bell text-white text-lg"></i>
        </button>
      </div>

      {/* Floating Controls */}
      <div className="absolute top-1/2 right-4 -translate-y-1/2 flex flex-col gap-3 z-10">
        <div className="flex flex-col shadow-md rounded-xl overflow-hidden">
          <button className="w-10 h-10 bg-white flex items-center justify-center border-b border-gray-100 active:bg-gray-50 focus:outline-none">
            <i className="fa-solid fa-plus text-gray-700"></i>
          </button>
          <button className="w-10 h-10 bg-white flex items-center justify-center active:bg-gray-50 focus:outline-none">
            <i className="fa-solid fa-minus text-gray-700"></i>
          </button>
        </div>
        <button className="w-10 h-10 bg-[#20836D] rounded-full shadow-md flex items-center justify-center mt-2 focus:outline-none active:opacity-90">
          <i className="fa-solid fa-crosshairs text-white text-lg"></i>
        </button>
      </div>

      {/* Bottom Sheet */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[24px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-20 pb-6 pt-2 px-5">
        
        {/* Drag Handle */}
        <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-5"></div>

        {/* Passenger Info */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Passenger" className="w-12 h-12 rounded-full object-cover border border-gray-200" />
            <div>
              <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-0.5">PENUMPANG</p>
              <p className="text-[16px] font-bold text-black mb-0.5">Budi Santoso</p>
              <div className="flex items-center gap-1">
                <i className="fa-solid fa-star text-[#72c05b] text-[10px]"></i>
                <span className="text-[12px] font-medium text-[#72c05b]">4.9 • Reguler</span>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-[#f0f7f4] flex items-center justify-center focus:outline-none active:bg-[#e2efe9] transition-colors">
              <i className="fa-solid fa-comment-dots text-[#20836D] text-[15px]"></i>
            </button>
            <button className="w-10 h-10 rounded-full bg-[#f0f7f4] flex items-center justify-center focus:outline-none active:bg-[#e2efe9] transition-colors">
              <i className="fa-solid fa-phone text-[#20836D] text-[15px]"></i>
            </button>
          </div>
        </div>

        {/* Route Info */}
        <div className="bg-[#f7f9f8] rounded-[16px] p-4 mb-5 border border-gray-100">
          <div className="relative">
            {/* Connecting Dashed Line */}
            <div className="absolute left-[7px] top-4 bottom-4 w-[2px] border-l-2 border-dashed border-gray-300"></div>
            
            {/* Pickup */}
            <div className="flex gap-4 mb-4 relative z-10">
              <div className="w-4 h-4 rounded-full border-[3px] border-gray-400 bg-white mt-1 shrink-0"></div>
              <div>
                <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-0.5">LOKASI JEMPUT</p>
                <p className="text-[14px] font-bold text-gray-800">Jl. Sudirman No. 12</p>
              </div>
            </div>
            
            {/* Destination */}
            <div className="flex gap-4 relative z-10">
              <div className="w-4 h-4 rounded-full bg-[#20836D] mt-1 shrink-0 shadow-sm shadow-[#20836D]/30"></div>
              <div>
                <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-0.5">TUJUAN</p>
                <p className="text-[14px] font-bold text-gray-800">Grand Indonesia, Menteng</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigasi Button */}
        <button onClick={() => navigate('/navigasi-pesanan')} className="w-full bg-[#20836D] text-white rounded-[16px] py-4 shadow-lg shadow-[#20836D]/20 flex items-center justify-center gap-2 focus:outline-none active:scale-[0.98] transition-transform">
          <i className="fa-regular fa-paper-plane text-lg -rotate-45 mb-1"></i>
          <span className="text-[15px] font-bold tracking-wide">Navigasi</span>
        </button>

      </div>
    </div>
  );
};

export default MapPesanan;
