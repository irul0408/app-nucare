import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="bg-gradient-to-b from-[#d5f1ed] to-[#e4f6f4] min-h-screen flex flex-col justify-between items-center py-8">
      <div className="mt-12"></div>
      
      <div className="flex flex-col items-center justify-center text-center px-4">
        <img src="/logo.png" alt="Logo Nusa Care" className="w-44 h-44 object-contain mb-6" />
        <h1 className="text-4xl font-extrabold text-[#0a865d] tracking-tight mb-2">Nusa Care</h1>
        <p className="text-[11px] text-gray-700 font-semibold tracking-[0.2em] leading-relaxed uppercase mt-1">
          Nahdlatul Ulama Smart <br /> Ambulance Care
        </p>
      </div>

      <div className="flex flex-col items-center mb-4">
        <div className="flex space-x-2 mb-8">
          <div className="w-2 h-2 rounded-full bg-[#8bcdc7]"></div> 
          <div className="w-2 h-2 rounded-full bg-[#0a865d]"></div> 
          <div className="w-2 h-2 rounded-full bg-[#8bcdc7]"></div> 
        </div>
        <p className="text-[10px] text-gray-500 font-bold tracking-[0.1em] uppercase">POWERED BKA-NU</p>
      </div>
    </div>
  );
};

export default SplashScreen;
