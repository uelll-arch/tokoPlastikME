import './App.css'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import Barang from './pages/Barang'
import Penjualan from './pages/Penjualan'
import BarangMasuk from './pages/BarangMasuk'
import Laporan from './pages/Laporan'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Barang />} />
        <Route path="/penjualan" element={<Penjualan />} />
        <Route path="/barang-masuk" element={<BarangMasuk />} />
        <Route path="/laporan" element={<Laporan />} />
      </Route>
    </Routes>
  )
}

export default App