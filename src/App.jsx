import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import SplashScreen from './pages/SplashScreen'
import Login from './pages/Login'
import PusatBantuan from './pages/PusatBantuan'
import Beranda from './pages/Beranda'
import Notifikasi from './pages/Notifikasi'
import DetailTopUnit from './pages/DetailTopUnit'
import Riwayat from './pages/Riwayat'
import RiwayatBiaya from './pages/RiwayatBiaya'
import TambahBiaya from './pages/TambahBiaya'
import Trip from './pages/Trip'
import MapPesanan from './pages/MapPesanan'
import NavigasiPesanan from './pages/NavigasiPesanan'
import DataLengkapPasien from './pages/DataLengkapPasien'
import Aduan from './pages/Aduan'
import AduanBaru from './pages/AduanBaru'
import Akun from './pages/Akun'
import Pelatihan from './pages/Pelatihan'
import TentangKami from './pages/TentangKami'
import Privasi from './pages/Privasi'
import Bantuan from './pages/Bantuan'
import CariPelatihan from './pages/CariPelatihan'
import DataKendaraan from './pages/DataKendaraan'
import BiodataDriver from './pages/BiodataDriver'
import BottomNav from './components/BottomNav'

// Halaman utama yang memiliki bottom nav
const MAIN_ROUTES = ['/beranda', '/riwayat', '/riwayat-biaya', '/trip', '/aduan', '/akun'];

// Komponen bantu untuk mengecek refresh
const RefreshHandler = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (window.performance) {
      const navEntries = window.performance.getEntriesByType('navigation');
      if (navEntries.length > 0 && navEntries[0].type === 'reload' && location.pathname !== '/') {
        navigate('/');
      }
    }
  }, []); // Hanya dijalankan sekali saat komponen pertama kali dimuat

  return children;
};

// Wrapper yang memutuskan kapan BottomNav ditampilkan
const Layout = ({ children }) => {
  const location = useLocation();
  const showBottomNav = MAIN_ROUTES.includes(location.pathname);
  return (
    <>
      {children}
      {showBottomNav && <BottomNav />}
    </>
  );
};

// Variabel animasi transisi
const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
};

// Komponen pembungkus halaman beranimasi
const AnimatedPage = ({ children }) => (
  <motion.div
    initial="initial"
    animate="animate"
    exit="exit"
    variants={pageVariants}
    transition={{ duration: 0.3, ease: "easeInOut" }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AnimatedPage><SplashScreen /></AnimatedPage>} />
        <Route path="/login" element={<AnimatedPage><Login /></AnimatedPage>} />
        <Route path="/pusat-bantuan" element={<AnimatedPage><PusatBantuan /></AnimatedPage>} />
        <Route path="/notifikasi" element={<AnimatedPage><Notifikasi /></AnimatedPage>} />
        <Route path="/detail-top-unit" element={<AnimatedPage><DetailTopUnit /></AnimatedPage>} />
        <Route path="/beranda" element={<AnimatedPage><Beranda /></AnimatedPage>} />
        <Route path="/riwayat" element={<AnimatedPage><Riwayat /></AnimatedPage>} />
        <Route path="/riwayat-biaya" element={<AnimatedPage><RiwayatBiaya /></AnimatedPage>} />
        <Route path="/tambah-biaya" element={<AnimatedPage><TambahBiaya /></AnimatedPage>} />
        <Route path="/trip" element={<AnimatedPage><Trip /></AnimatedPage>} />
        <Route path="/map-pesanan" element={<AnimatedPage><MapPesanan /></AnimatedPage>} />
        <Route path="/navigasi-pesanan" element={<AnimatedPage><NavigasiPesanan /></AnimatedPage>} />
        <Route path="/data-lengkap-pasien" element={<AnimatedPage><DataLengkapPasien /></AnimatedPage>} />
        <Route path="/aduan" element={<AnimatedPage><Aduan /></AnimatedPage>} />
        <Route path="/aduan-baru" element={<AnimatedPage><AduanBaru /></AnimatedPage>} />
        <Route path="/akun" element={<AnimatedPage><Akun /></AnimatedPage>} />
        <Route path="/pelatihan" element={<AnimatedPage><Pelatihan /></AnimatedPage>} />
        <Route path="/tentang-kami" element={<AnimatedPage><TentangKami /></AnimatedPage>} />
        <Route path="/privasi" element={<AnimatedPage><Privasi /></AnimatedPage>} />
        <Route path="/bantuan" element={<AnimatedPage><Bantuan /></AnimatedPage>} />
        <Route path="/cari-pelatihan" element={<AnimatedPage><CariPelatihan /></AnimatedPage>} />
        <Route path="/data-kendaraan" element={<AnimatedPage><DataKendaraan /></AnimatedPage>} />
        <Route path="/biodata-driver" element={<AnimatedPage><BiodataDriver /></AnimatedPage>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <RefreshHandler>
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </RefreshHandler>
    </Router>
  )
}

export default App
