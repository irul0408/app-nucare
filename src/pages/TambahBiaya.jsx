import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TambahBiaya = () => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [description, setDescription] = useState('');

  const categories = [
    { id: 'bensin', label: 'Bensin', icon: 'fa-solid fa-gas-pump', type: 'icon' },
    { id: 'servis', label: 'Servis', icon: 'fa-solid fa-wrench', type: 'icon' },
    { id: 'parkir', label: 'Parkir', icon: 'P', type: 'text' },
    { id: 'lainnya', label: 'Lainnya', icon: 'fa-solid fa-ellipsis', type: 'icon' },
  ];

  return (
    <div className="bg-[#ffffff] min-h-screen flex flex-col font-montserrat relative">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#176a58] to-[#2ca389] px-6 py-5 flex items-center shadow-sm sticky top-0 z-50">
        <button aria-label="Kembali" onClick={() => navigate(-1)} className="mr-4 text-white hover:text-gray-200 transition focus:outline-none">
          <i className="fa-solid fa-arrow-left text-lg"></i>
        </button>
        <h1 className="text-white text-[18px] font-bold tracking-wide">Biaya</h1>
      </div>

      <div className="px-6 pt-8 pb-32 flex-grow overflow-y-auto">
        
        {/* JUMLAH (IDR) */}
        <div className="mb-8">
          <label className="block text-[11px] font-extrabold text-gray-700 tracking-widest uppercase mb-4">JUMLAH (IDR)</label>
          <div className="flex items-center border-b-2 border-gray-200 pb-2">
            <span className="text-[28px] font-extrabold text-[#1a7661] mr-3">Rp</span>
            <input 
              type="number" 
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-[36px] font-bold text-gray-900 w-full focus:outline-none bg-transparent placeholder-gray-300"
            />
          </div>
        </div>

        {/* KATEGORI */}
        <div className="mb-8">
          <label className="block text-[11px] font-extrabold text-gray-700 tracking-widest uppercase mb-4">KATEGORI</label>
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex flex-col items-start p-4 rounded-2xl transition-all focus:outline-none ${
                  selectedCategory === cat.id 
                    ? 'bg-[#e6f2ef] border-2 border-[#20836D]' 
                    : 'bg-[#F5F7F6] border-2 border-transparent'
                }`}
              >
                <div className="mb-3">
                  {cat.type === 'icon' ? (
                    <i className={`${cat.icon} text-lg ${cat.id === 'lainnya' ? 'text-gray-700' : 'text-[#20836D]'}`}></i>
                  ) : (
                    <span className="text-[18px] font-extrabold text-[#20836D] leading-none">{cat.icon}</span>
                  )}
                </div>
                <span className="text-[14px] font-bold text-gray-900">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* KETERANGAN */}
        <div className="mb-8">
          <label className="block text-[11px] font-extrabold text-gray-700 tracking-widest uppercase mb-4">KETERANGAN</label>
          <textarea 
            placeholder="Tulis catatan transaksi di sini..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-[#F5F7F6] rounded-2xl p-5 text-[14px] font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#20836D]/20 resize-none h-32"
          ></textarea>
        </div>

        {/* LAMPIRAN FOTO */}
        <div className="mb-6">
          <label className="block text-[11px] font-extrabold text-gray-700 tracking-widest uppercase mb-4">LAMPIRAN FOTO</label>
          <div className="flex gap-4">
            
            {/* Ambil Foto Button */}
            <button className="w-28 h-28 rounded-2xl border-2 border-dashed border-gray-300 bg-[#F5F7F6] flex flex-col items-center justify-center gap-2 hover:bg-gray-100 transition focus:outline-none">
              <i className="fa-solid fa-camera-retro text-gray-500 text-xl"></i>
              <span className="text-[10px] font-extrabold text-gray-600 tracking-widest">AMBIL FOTO</span>
            </button>

            {/* Mock Thumbnail */}
            <div className="relative w-28 h-28 rounded-2xl overflow-hidden shadow-sm border border-gray-100 bg-black flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=150&h=150&q=80" 
                alt="Receipt" 
                className="w-[80%] h-[90%] object-cover opacity-90"
              />
              <button className="absolute top-1 right-1 w-5 h-5 bg-red-600 rounded-full flex items-center justify-center border-2 border-black focus:outline-none">
                <i className="fa-solid fa-xmark text-white text-[10px]"></i>
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Submit Button - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white to-transparent pb-8">
        <button className="w-full bg-[#20836D] text-white font-bold text-[16px] py-4 rounded-full shadow-[0_10px_25px_rgba(32,131,109,0.3)] hover:bg-[#156150] transition-colors focus:outline-none flex items-center justify-center gap-2">
          <i className="fa-solid fa-floppy-disk text-lg"></i>
          Simpan Transaksi
        </button>
      </div>

    </div>
  );
};

export default TambahBiaya;
