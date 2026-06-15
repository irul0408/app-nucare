import React from 'react';
import { useNavigate } from 'react-router-dom';

const DataLengkapPasien = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#fcfdfc] min-h-screen flex flex-col pb-10 font-montserrat">
      {/* Top Bar */}
      <div className="bg-[#176a58] px-4 py-4 flex items-center gap-3 sticky top-0 z-20">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center">
          <i className="fa-solid fa-arrow-left text-white text-lg"></i>
        </button>
        <h1 className="text-white text-[16px] font-bold tracking-wide">Order #8824 - In Progress</h1>
      </div>

      <div className="px-5 mt-5">
        
        {/* Status Banner */}
        <div className="bg-[#20836D] rounded-[16px] p-4 flex items-center justify-between mb-6 shadow-md shadow-[#20836D]/20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center shrink-0">
              <i className="fa-solid fa-exclamation text-white text-sm"></i>
            </div>
            <div>
              <p className="text-white/80 text-[9px] font-extrabold tracking-widest uppercase mb-0.5">STATUS PESANAN</p>
              <p className="text-white text-[14px] font-bold">Menuju Lokasi Penjemputan</p>
            </div>
          </div>
          <div className="bg-[#156150] px-3 py-1.5 rounded-full shrink-0 whitespace-nowrap flex items-center justify-center">
            <span className="text-white text-[9px] font-extrabold tracking-widest uppercase">PRIORITAS 1</span>
          </div>
        </div>

        {/* LOGISTIK PERJALANAN */}
        <div className="mb-6">
          <h2 className="text-[10px] font-extrabold text-gray-500 tracking-widest uppercase mb-3 px-1">LOGISTIK PERJALANAN</h2>
          <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 overflow-hidden">
            {/* Map Placeholder */}
            <div className="h-[120px] bg-gray-200 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093706!2d144.9537353159048!3d-37.81720974201396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sau!4v1620803565651!5m2!1sen!2sau" 
                className="absolute inset-0 w-full h-full object-cover z-0 opacity-80 mix-blend-multiply" 
                style={{border: 0, filter: 'grayscale(0.3) contrast(1.1)'}} 
                allowFullScreen="" 
                loading="lazy">
              </iframe>
              <button className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded-md shadow-md flex items-center justify-center focus:outline-none z-10 border border-gray-100">
                <i className="fa-solid fa-crosshairs text-black text-sm"></i>
              </button>
              {/* Map Pin Mockup */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <i className="fa-solid fa-location-dot text-[#156150] text-4xl drop-shadow-md"></i>
                <div className="w-1.5 h-6 bg-[#156150] -mt-1 rounded-full"></div>
              </div>
            </div>

            {/* Route Details */}
            <div className="p-5 relative">
              {/* Dashed Line */}
              <div className="absolute left-[27px] top-[40px] bottom-[40px] w-0.5 border-l-2 border-dashed border-gray-300"></div>
              
              {/* Jemput */}
              <div className="flex gap-4 mb-5 relative z-10">
                <div className="w-4 h-4 rounded-full bg-[#156150] mt-1 shrink-0 flex items-center justify-center shadow-sm">
                   <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
                <div>
                  <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-0.5">LOKASI JEMPUT</p>
                  <p className="text-[13px] font-bold text-black mb-0.5">RSUD Medika Sejahtera, Lobby Utama</p>
                  <p className="text-[11px] text-gray-500 font-medium">Jl. Kesehatan No. 45, Jakarta Barat</p>
                </div>
              </div>

              {/* Tujuan */}
              <div className="flex gap-4 relative z-10">
                <div className="w-4 h-4 rounded-full border-2 border-gray-400 bg-white mt-1 shrink-0 flex items-center justify-center">
                   <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                </div>
                <div>
                  <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-0.5">LOKASI TUJUAN</p>
                  <p className="text-[13px] font-bold text-black mb-0.5">Klinik Pratama Bunga Bakti</p>
                  <p className="text-[11px] text-gray-500 font-medium">Kawasan Industri Pulo Gadung, Jakarta Timur</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DATA PASIEN */}
        <div className="mb-6">
          <h2 className="text-[10px] font-extrabold text-gray-500 tracking-widest uppercase mb-3 px-1">DATA PASIEN</h2>
          <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 p-5">
            {/* Header Pasien */}
            <div className="flex items-center gap-4 mb-5">
              <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Pasien" className="w-14 h-14 rounded-full object-cover border border-gray-200 shadow-sm" />
              <div>
                <p className="text-[17px] font-extrabold text-black mb-1">Mrs. Siti Aminah</p>
                <p className="text-[12px] font-medium text-gray-600">Umur: 68 Tahun • Wanita</p>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-1">EMAIL</p>
                <p className="text-[13px] font-medium text-black">siti.aminah@email.com</p>
              </div>
              <div>
                <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-1">PENGANTAR</p>
                <p className="text-[13px] font-medium text-black">Bpk. Ahmad (Anak)</p>
              </div>
            </div>

            {/* Riwayat Sakit */}
            <div className="bg-[#f4f7f6] rounded-r-[12px] border-l-[3px] border-[#20836D] p-4">
              <p className="text-[9px] font-extrabold text-[#20836D] tracking-widest uppercase mb-2">RIWAYAT SAKIT</p>
              <p className="text-[12px] text-gray-700 leading-relaxed mb-3">
                Hipertensi, Riwayat Stroke Ringan (2022). Pasien membutuhkan oksigen portabel selama perjalanan.
              </p>
              <div className="flex items-center gap-2">
                <i className="fa-solid fa-wheelchair text-[#20836D] text-[13px]"></i>
                <span className="text-[11px] font-bold text-[#20836D]">Disabilitas: Ya (Kursi Roda)</span>
              </div>
            </div>
          </div>
        </div>

        {/* JADWAL PELAYANAN */}
        <div className="mb-6">
          <h2 className="text-[10px] font-extrabold text-gray-500 tracking-widest uppercase mb-3 px-1">JADWAL PELAYANAN</h2>
          <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 p-5">
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div className="flex gap-3">
                <i className="fa-regular fa-calendar text-[#20836D] text-lg mt-0.5"></i>
                <div>
                  <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-1">TANGGAL & HARI</p>
                  <p className="text-[13px] font-bold text-black">Rabu, 24 Mei 2024</p>
                </div>
              </div>
              <div className="flex gap-3">
                <i className="fa-regular fa-clock text-[#20836D] text-lg mt-0.5"></i>
                <div>
                  <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-1">ESTIMASI DURASI</p>
                  <p className="text-[13px] font-bold text-black">45 Menit</p>
                </div>
              </div>
            </div>

            {/* Waktu Box */}
            <div className="bg-[#f4f6f5] rounded-[14px] flex p-4 relative">
              {/* Divider Middle */}
              <div className="absolute top-4 bottom-4 left-1/2 w-px bg-gray-200"></div>
              
              <div className="flex-1 flex flex-col items-center justify-center">
                <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-1">WAKTU JEMPUT</p>
                <p className="text-[22px] font-extrabold text-black">09:00</p>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center">
                <p className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mb-1">WAKTU ANTAR</p>
                <p className="text-[22px] font-extrabold text-black">09:45</p>
              </div>
            </div>
          </div>
        </div>

        {/* KETERANGAN TAMBAHAN */}
        <div className="mb-4">
          <h2 className="text-[10px] font-extrabold text-gray-500 tracking-widest uppercase mb-3 px-1">KETERANGAN TAMBAHAN</h2>
          <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 p-5">
            <p className="text-[12px] text-gray-700 leading-relaxed italic">
              "Mohon bantuan driver untuk membawa tandu lipat. Pasien tidak bisa menaiki anak tangga di lokasi tujuan. Pastikan AC kendaraan dalam kondisi optimal."
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DataLengkapPasien;
