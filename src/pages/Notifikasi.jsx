import React from 'react';
import { useNavigate } from 'react-router-dom';

const Notifikasi = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col font-montserrat pb-10">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#176a58] to-[#2ca389] px-6 py-5 flex items-center shadow-sm">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="mr-4 text-white hover:text-gray-200 transition focus:outline-none">
          <i className="fa-solid fa-arrow-left text-lg"></i>
        </button>
        <h1 className="text-white text-lg font-bold tracking-wide">Notifikasi</h1>
      </div>

      <div className="px-5 pt-6">
        
        {/* TERBARU Section */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[11px] font-extrabold text-gray-800 tracking-widest uppercase">TERBARU</h2>
          <div className="w-2 h-2 rounded-full bg-[#156150]"></div>
        </div>

        {/* Card 1: Unread/Highlighted */}
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm mb-4 relative overflow-hidden">
          {/* Left accent border */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#20836D]"></div>
          
          <div className="flex gap-4 ml-1">
            <div className="w-12 h-12 rounded-full bg-[#20836D] flex flex-shrink-0 items-center justify-center">
              <i className="fa-solid fa-check text-white text-lg"></i>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-extrabold text-gray-800">Sistem</span>
                <span className="text-[10px] text-gray-500 font-medium">2 menit yang lalu</span>
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mb-1 leading-snug">Pembaruan Akun Berhasil</h3>
              <p className="text-[13px] text-gray-600 leading-relaxed font-medium">Data biodata Anda telah diperbarui dan diverifikasi.</p>
            </div>
          </div>
        </div>

        {/* Card 2: Normal */}
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm mb-4">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex flex-shrink-0 items-center justify-center">
              <i className="fa-solid fa-wrench text-gray-600 text-lg"></i>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-extrabold text-gray-800">Info</span>
                <span className="text-[10px] text-gray-500 font-medium">1 jam yang lalu</span>
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mb-1 leading-snug">Jadwal Cek Kendaraan</h3>
              <p className="text-[13px] text-gray-600 leading-relaxed font-medium">Jangan lupa untuk melakukan pengecekan rutin kendaraan Anda besok.</p>
            </div>
          </div>
        </div>

        {/* Driver Tip Card */}
        <div className="bg-gradient-to-r from-[#6bafa0] to-[#e4f0ed] rounded-2xl p-5 shadow-sm mb-8 flex justify-between items-center relative overflow-hidden">
          {/* Subtle overlay to simulate the artifact in the user's screenshot if needed, but keeping it clean is better */}
          <div className="z-10 w-[80%]">
            <p className="text-[10px] font-extrabold text-white/90 tracking-widest uppercase mb-2 drop-shadow-sm">DRIVER TIP</p>
            <p className="text-[14px] font-semibold text-white leading-relaxed drop-shadow-sm">Pastikan catatan kendaraan Anda diperbarui setiap hari.</p>
          </div>
          <div className="z-10">
            <i className="fa-regular fa-bell text-[#156150] text-3xl opacity-80"></i>
          </div>
        </div>

        {/* SEBELUMNYA Section */}
        <div className="mb-4">
          <h2 className="text-[11px] font-extrabold text-gray-800 tracking-widest uppercase">SEBELUMNYA</h2>
        </div>

        {/* Card 3: Normal */}
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm mb-4">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex flex-shrink-0 items-center justify-center">
              <i className="fa-solid fa-headset text-gray-600 text-lg"></i>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-extrabold text-gray-800">Pesan</span>
                <span className="text-[10px] text-gray-500 font-medium">Kemarin</span>
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mb-1 leading-snug">Pesan dari Dukungan</h3>
              <p className="text-[13px] text-gray-600 leading-relaxed font-medium">Halo R. Thompson, ada update terkait laporan Anda.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Notifikasi;
