import React from 'react';
import { useNavigate } from 'react-router-dom';

const DataKendaraan = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#fcfdfc] min-h-screen flex flex-col font-montserrat pb-8">
      {/* Header */}
      <div className="bg-[#2c6552] px-4 py-4 flex items-center sticky top-0 z-20 shadow-sm">
        <button onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center shrink-0">
          <i className="fa-solid fa-arrow-left text-white text-lg"></i>
        </button>
        <h1 className="text-white text-[16px] font-bold tracking-wide ml-2">Data Kendaraan</h1>
      </div>

      <div className="px-5 mt-6 flex flex-col">
        
        {/* Status Kendaraan Card */}
        <div className="w-full bg-[#318b71] rounded-xl p-5 mb-6 relative overflow-hidden shadow-md flex justify-between items-center">
          {/* Subtle decoration */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-black/10 rounded-full blur-xl"></div>
          
          <div className="relative z-10">
            <p className="text-[10px] font-bold text-[#a1d5c5] uppercase tracking-wider mb-1">Status Kendaraan</p>
            <h2 className="text-white text-[28px] font-extrabold tracking-tight drop-shadow-sm">Aktif</h2>
          </div>
          <div className="relative z-10 bg-[#28735d] px-3 py-1.5 rounded-full border border-white/20 shadow-sm">
            <span className="text-white text-[10px] font-bold tracking-widest">ID: 88291-FD</span>
          </div>
        </div>

        {/* Stasiun Penugasan Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <i className="fa-solid fa-location-dot text-[#424d49] text-[14px]"></i>
            <h3 className="text-[12px] font-bold text-[#424d49] tracking-wider uppercase">Stasiun Penugasan</h3>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col gap-4">
            
            <div>
              <p className="text-[9px] font-bold text-gray-500 mb-1 uppercase tracking-wider">Nama Organ NU <span className="normal-case">(NU Organ)</span></p>
              <p className="text-[14px] font-bold text-[#111]">PCNU Daerah Istimewa Yogyakrta</p>
            </div>
            <div className="w-full h-px bg-gray-100"></div>
            
            <div>
              <p className="text-[9px] font-bold text-gray-500 mb-1 uppercase tracking-wider">Jabatan Penugasan <span className="normal-case">(Duty Position)</span></p>
              <p className="text-[14px] font-bold text-[#111]">Driver Operasional Utama</p>
            </div>
            <div className="w-full h-px bg-gray-100"></div>
            
            <div>
              <p className="text-[9px] font-bold text-gray-500 mb-1 uppercase tracking-wider">Nama Penyelia <span className="normal-case">(Supervisor's Name)</span></p>
              <p className="text-[14px] font-bold text-[#111]">Andre R.H</p>
            </div>
            <div className="w-full h-px bg-gray-100"></div>
            
            <div>
              <p className="text-[9px] font-bold text-gray-500 mb-2 uppercase tracking-wider">Kontak Penyelia <span className="normal-case">(Supervisor's Contact)</span></p>
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-bold text-[#111]">+62 812-3456-7890</p>
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 rounded-full bg-[#f0f4f2] flex items-center justify-center focus:outline-none">
                    <i className="fa-solid fa-phone text-[#424d49] text-[12px]"></i>
                  </button>
                  <button className="w-8 h-8 rounded-full bg-[#f0f4f2] flex items-center justify-center focus:outline-none">
                    <i className="fa-solid fa-message text-[#424d49] text-[12px]"></i>
                  </button>
                </div>
              </div>
            </div>
            
          </div>
        </div>

        {/* Surat Tugas Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <i className="fa-regular fa-file-lines text-[#424d49] text-[14px]"></i>
            <h3 className="text-[12px] font-bold text-[#424d49] tracking-wider uppercase">Surat Tugas (SK NU)</h3>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100">
            
            <div className="w-full border border-dashed border-gray-400 bg-[#f4f7f5] rounded-xl p-4 mb-5">
              <p className="text-[10px] font-bold text-gray-500 mb-1">Nomor</p>
              <p className="text-[14px] font-extrabold text-[#111] tracking-wide">SK-NU/SRB/VIII/2023/042</p>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-gray-500 mb-1.5">Masa Berlaku Dari</p>
                <div className="flex items-center gap-2">
                  <i className="fa-regular fa-calendar text-[#111] text-[13px]"></i>
                  <p className="text-[13px] font-bold text-[#111]">01 Jan 2024</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-500 mb-1.5">s.d.</p>
                <div className="flex items-center gap-2">
                  <i className="fa-regular fa-calendar text-[#111] text-[13px]"></i>
                  <p className="text-[13px] font-bold text-[#111]">31 Des 2024</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>

        {/* Signature Area */}
        <div className="w-full flex flex-col items-center mb-8">
          <p className="text-[10px] font-bold text-gray-500 mb-1">Tanggal Pengisian Data</p>
          <p className="text-[13px] font-bold text-[#318b71] mb-4">Selasa, 24 Oktober 2023</p>
          
          <div className="w-full bg-[#e8ebe9] rounded-2xl flex flex-col relative overflow-hidden border border-[#dce0de]">
            {/* Tanda Tangan Box */}
            <div className="h-28 flex items-center justify-center relative">
              <span className="text-[9px] font-bold text-gray-400 absolute uppercase tracking-[0.2em] z-0">Area Tanda Tangan Digital</span>
              {/* Fake signature stroke */}
              <svg width="180" height="60" viewBox="0 0 180 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="z-10 relative opacity-80">
                <path d="M10,40 Q30,10 60,40 T110,40 T160,20" stroke="#318b71" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            <div className="w-full bg-[#dce0de] py-3 flex flex-col items-center border-t border-[#ced3d1]">
              <p className="text-[15px] font-bold italic text-[#111] mb-0.5 drop-shadow-sm">Andre R.H</p>
              <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">Tanda Tangan & Nama Lengkap</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full flex flex-col gap-3">
          <button className="w-full bg-[#318b71] text-white rounded-[14px] py-4 flex items-center justify-center gap-3 font-bold text-[14px] shadow-[0_4px_12px_rgba(49,139,113,0.3)] active:opacity-80 transition-opacity">
            <i className="fa-solid fa-download text-white text-[15px]"></i>
            Unduh Data Penugasan
          </button>
          
          <button className="w-full bg-white border-[2px] border-[#1d4d3e] text-[#1d4d3e] rounded-[14px] py-4 flex items-center justify-center gap-3 font-bold text-[14px] active:bg-gray-50 transition-colors">
            <i className="fa-solid fa-pen text-[#1d4d3e] text-[14px]"></i>
            Ajukan Perubahan Data
          </button>
        </div>

      </div>
    </div>
  );
};

export default DataKendaraan;
