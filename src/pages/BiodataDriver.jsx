import React from 'react';
import { useNavigate } from 'react-router-dom';

const BiodataDriver = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#fcfdfc] min-h-screen flex flex-col font-montserrat pb-8">
      {/* Header */}
      <div className="bg-[#2c6552] px-4 py-4 flex items-center sticky top-0 z-20 shadow-sm">
        <button onClick={() => navigate(-1)} className="focus:outline-none w-8 h-8 flex items-center justify-center shrink-0">
          <i className="fa-solid fa-arrow-left text-white text-lg"></i>
        </button>
        <h1 className="text-white text-[16px] font-bold tracking-wide ml-2">Biodata Driver</h1>
      </div>

      <div className="px-5 mt-6 flex flex-col">
        
        {/* Membership Card & Avatar Container */}
        <div className="relative mb-14">
          
          {/* Membership Card */}
          <div className="w-full bg-[#318b71] rounded-2xl p-6 relative overflow-hidden shadow-md">
            {/* Subtle decoration */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-black/10 rounded-full blur-xl"></div>
            
            <div className="flex justify-between items-center relative z-10 pb-4">
              <div>
                <p className="text-[9px] font-bold text-[#a1d5c5] uppercase tracking-wider mb-0.5">Nomor Anggota EKA NU</p>
                <p className="text-[7px] font-bold text-[#a1d5c5] uppercase tracking-wider mb-1">EKA NU MEMBERSHIP NUMBER</p>
                <h2 className="text-white text-[28px] font-extrabold tracking-tight drop-shadow-sm">ID-8829-001</h2>
              </div>
              <div className="relative">
                <i className="fa-solid fa-shield text-[#5cbd9e] text-[40px] opacity-80"></i>
                <i className="fa-solid fa-check text-[#318b71] text-[16px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%]"></i>
              </div>
            </div>
          </div>

          {/* Avatar */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
            <div className="relative">
              <div className="w-[84px] h-[84px] rounded-full border-[4px] border-[#fcfdfc] shadow-md bg-white">
                <img src="https://randomuser.me/api/portraits/men/60.jpg" alt="Profile" className="w-full h-full rounded-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-7 h-7 bg-[#318b71] rounded-full border-[2.5px] border-white flex items-center justify-center shadow-sm">
                <i className="fa-solid fa-camera text-white text-[10px]"></i>
              </div>
            </div>
          </div>
          
        </div>

        {/* Identitas Diri Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <i className="fa-regular fa-user text-[#424d49] text-[14px]"></i>
            <h3 className="text-[12px] font-bold text-[#424d49] tracking-wider uppercase">Identitas Diri</h3>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col gap-4">
            
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#111]">Nama Lengkap / Full Name</label>
              <input type="text" className="w-full bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5 text-[13px] font-bold text-[#111] focus:outline-none focus:border-[#318b71] placeholder:text-gray-400 placeholder:font-normal" placeholder=".... .... .... .... ...." />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#111]">Tempat & Tanggal Lahir / Birth Place & Date</label>
              <input type="text" className="w-full bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5 text-[13px] font-bold text-[#111] focus:outline-none focus:border-[#318b71] placeholder:text-gray-400 placeholder:font-normal" placeholder=".... .... .... .... ...." />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#111]">Jenis Kelamin / Gender</label>
              <div className="flex bg-[#f4f7f6] rounded-xl p-1 border border-gray-200">
                <button className="flex-1 bg-white rounded-lg py-2 text-[11px] font-bold text-[#111] shadow-sm border border-gray-100 flex flex-col items-center justify-center leading-tight">
                  <span>Laki-laki /</span>
                  <span>Male</span>
                </button>
                <button className="flex-1 rounded-lg py-2 text-[11px] font-bold text-gray-500 flex flex-col items-center justify-center leading-tight">
                  <span>Perempuan /</span>
                  <span>Female</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#111]">Alamat Rumah / Home Address</label>
              <textarea rows="2" className="w-full bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5 text-[13px] font-bold text-[#111] focus:outline-none focus:border-[#318b71] placeholder:text-gray-400 placeholder:font-normal resize-none" placeholder=".... .... .... .... ...."></textarea>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#111]">Nomor KTP / ID Card Number</label>
              <input type="text" className="w-full bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5 text-[13px] font-bold text-[#111] focus:outline-none focus:border-[#318b71] placeholder:text-gray-400 placeholder:font-normal" placeholder=".... .... .... .... ...." />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#111]">Nomor Kartu NU / NU Membership Number</label>
              <input type="text" className="w-full bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5 text-[13px] font-bold text-[#111] focus:outline-none focus:border-[#318b71] placeholder:text-gray-400 placeholder:font-normal" placeholder=".... .... .... .... ...." />
            </div>

          </div>
        </div>

        {/* Kontak Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <i className="fa-regular fa-address-card text-[#424d49] text-[14px]"></i>
            <h3 className="text-[12px] font-bold text-[#424d49] tracking-wider uppercase">Kontak</h3>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col gap-4">
            
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#111]">Handphone</label>
              <div className="flex items-center bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5">
                <span className="text-[13px] font-bold text-[#111] mr-2">+62</span>
                <input type="text" className="flex-1 bg-transparent text-[13px] font-bold text-[#111] focus:outline-none placeholder:text-gray-400 placeholder:font-normal" placeholder="" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#111]">Email</label>
              <input type="email" className="w-full bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5 text-[13px] font-bold text-[#111] focus:outline-none focus:border-[#318b71] placeholder:text-gray-400 placeholder:font-normal" placeholder=".... .... .... .... ...." />
            </div>

          </div>
        </div>

        {/* Pendidikan Formal Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <i className="fa-solid fa-graduation-cap text-[#424d49] text-[14px]"></i>
            <h3 className="text-[12px] font-bold text-[#424d49] tracking-wider uppercase">Pendidikan Formal</h3>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col gap-3">
            
            <label className="flex items-center justify-between p-4 border border-[#318b71] rounded-xl bg-[#f0f9f6] cursor-pointer">
              <span className="text-[13px] font-bold text-[#111]">Diploma / S1</span>
              <i className="fa-solid fa-circle-check text-[#318b71] text-[18px]"></i>
            </label>
            <label className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-white cursor-pointer">
              <span className="text-[13px] font-bold text-gray-500">SMA / Senior High School</span>
              <i className="fa-regular fa-circle text-gray-300 text-[18px]"></i>
            </label>
            <label className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-white cursor-pointer">
              <span className="text-[13px] font-bold text-gray-500">SMP / Junior High School</span>
              <i className="fa-regular fa-circle text-gray-300 text-[18px]"></i>
            </label>
            <label className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-white cursor-pointer">
              <span className="text-[13px] font-bold text-gray-500">SD / Elementary School</span>
              <i className="fa-regular fa-circle text-gray-300 text-[18px]"></i>
            </label>

          </div>
        </div>

        {/* SIM & Profesi Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <i className="fa-regular fa-id-card text-[#424d49] text-[14px]"></i>
            <h3 className="text-[12px] font-bold text-[#424d49] tracking-wider uppercase">SIM & Profesi</h3>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col gap-4">
            
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-[#111]">Jenis SIM / Category</label>
                <div className="relative">
                  <select className="w-full bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5 text-[13px] font-bold text-[#111] focus:outline-none appearance-none">
                    <option>SIM A Umum</option>
                    <option>SIM B Umum</option>
                    <option>SIM C</option>
                  </select>
                  <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[12px] pointer-events-none"></i>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-[#111]">Gol. Darah / Blood Type</label>
                <div className="relative">
                  <select className="w-full bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5 text-[13px] font-bold text-[#111] focus:outline-none appearance-none">
                    <option>O</option>
                    <option>A</option>
                    <option>B</option>
                    <option>AB</option>
                  </select>
                  <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[12px] pointer-events-none"></i>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#111]">Nomor SIM / License Number</label>
              <input type="text" className="w-full bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5 text-[13px] font-bold text-[#111] focus:outline-none focus:border-[#318b71] placeholder:text-gray-400 placeholder:font-normal" placeholder=".... .... .... .... ...." />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-[#111]">Profesi Lain / Other Profession</label>
              <input type="text" className="w-full bg-[#f4f7f6] border border-gray-200 rounded-xl px-4 py-3.5 text-[13px] font-bold text-[#111] focus:outline-none focus:border-[#318b71] placeholder:text-gray-400 placeholder:font-normal" placeholder="Optional" />
            </div>

          </div>
        </div>

        {/* Update Button */}
        <button className="w-full bg-[#318b71] text-white rounded-[14px] py-4 flex items-center justify-center font-bold text-[14px] shadow-[0_4px_12px_rgba(49,139,113,0.3)] active:opacity-80 transition-opacity mb-4">
          Update Biodata / Save Changes
        </button>

        <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Last Updated: 15 Oct 2023 14:32</p>

      </div>
    </div>
  );
};

export default BiodataDriver;
