import React from 'react';
import { useNavigate } from 'react-router-dom';

const DetailTopUnit = () => {
  const navigate = useNavigate();

  const leaderboardData = [
    { rank: 2, name: 'Ahmad Subarjo', unit: 'AMB-042-SLE', trips: '1,152' },
    { rank: 3, name: 'Siti Aminah', unit: 'AMB-109-KUL', trips: '986' },
    { rank: 4, name: 'Eko Prasetyo', unit: 'AMB-077-BTL', trips: '841' },
    { rank: 5, name: 'Dwi Hartanto', unit: 'AMB-023-GK', trips: '792' },
  ];

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col font-montserrat pb-10">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#176a58] to-[#2ca389] px-6 py-5 flex items-center justify-between shadow-sm relative z-10">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="text-white hover:text-gray-200 transition focus:outline-none">
          <i className="fa-solid fa-arrow-left text-lg"></i>
        </button>
        <h1 className="text-white text-[17px] font-bold tracking-wide">Nusa Care</h1>
        <button className="text-white hover:text-gray-200 transition focus:outline-none">
          <i className="fa-solid fa-arrow-down-wide-short text-lg"></i>
        </button>
      </div>

      <div className="px-5 pt-6 relative z-0">
        
        {/* Hero Card */}
        <div className="bg-white rounded-[28px] shadow-[0_10px_30px_rgba(0,0,0,0.06)] overflow-hidden mb-8 border border-gray-50">
          
          {/* Image Section */}
          <div className="relative h-48 w-full bg-gray-900">
            <img 
              src="https://images.unsplash.com/photo-1532938911079-1b06ac7ce122?auto=format&fit=crop&q=80&w=600&h=400" 
              alt="Top Ambulance Unit" 
              className="w-full h-full object-cover opacity-80"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#156150] via-[#156150]/60 to-transparent"></div>
            
            {/* Text on Image */}
            <div className="absolute bottom-4 left-5 right-5">
              <p className="text-white/90 text-[11px] font-medium tracking-wide mb-0.5 drop-shadow-md">Unit ID: AMB-001-JOG</p>
              <h2 className="text-white text-[24px] font-extrabold tracking-tight drop-shadow-md">Andre R.H</h2>
            </div>
          </div>

          {/* Stats Section in Hero Card */}
          <div className="px-6 py-5 flex items-center justify-between bg-white">
            <div>
              <p className="text-[10px] font-extrabold text-black tracking-widest uppercase mb-1">TOTAL TRIPS</p>
              <p className="text-[32px] font-extrabold text-[#1a7661] leading-none">1,284</p>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-extrabold text-black">Elit Medis</p>
            </div>
          </div>

        </div>

        {/* Secondary Stats Row */}
        <div className="flex justify-between items-start px-4 mb-10">
          <div className="flex-1">
            <i className="fa-solid fa-gauge-high text-[#1a7661] text-xl mb-3"></i>
            <p className="text-[9px] font-extrabold text-black tracking-widest uppercase mb-1">RESPON RATA-RATA</p>
            <p className="text-[18px] font-bold text-black">4.2 min</p>
          </div>
          <div className="flex-1 pl-4">
            <i className="fa-regular fa-star text-[#1a7661] text-xl mb-3"></i>
            <p className="text-[9px] font-extrabold text-black tracking-widest uppercase mb-1">RATING UNIT</p>
            <p className="text-[18px] font-bold text-black">4.9/5.0</p>
          </div>
        </div>

        {/* Kinerja Unit (Leaderboard List) */}
        <div>
          <h3 className="text-[18px] font-extrabold text-black mb-6">Kinerja Unit</h3>
          
          <div className="flex flex-col gap-6">
            {leaderboardData.map((item) => (
              <div key={item.rank} className="flex items-center justify-between px-2">
                <div className="flex items-center gap-6">
                  <span className="text-[15px] font-extrabold text-black w-4 text-center">{item.rank}</span>
                  <div>
                    <p className="text-[15px] font-extrabold text-black mb-0.5">{item.name}</p>
                    <p className="text-[11px] font-medium text-gray-800">Unit: {item.unit}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-center">
                  <span className="text-[15px] font-extrabold text-black leading-none mb-1">{item.trips}</span>
                  <span className="text-[8px] font-bold text-black tracking-widest uppercase">TRIPS</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default DetailTopUnit;
