import { Routes, Route, Link } from 'react-router-dom'
import { useState } from 'react'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import MapPage from './pages/Map'
import Reviews from './pages/Reviews'
import Profile from './pages/Profile'
import Booking from './pages/Booking'
import { AuthProvider } from './components/AuthContext'

export default function App(){
  const [language, setLanguage] = useState('th');

  const translations = {
    th: {
      home: 'หน้าแรก',
      map: 'แผนที่',
      reviews: 'รีวิว',
      search: 'ค้นหาสถานีชาร์จทั้งหมดในปัจจุบัน',
      contact: 'ติดต่อเรา'
    },
    en: {
      home: 'Home',
      map: 'Map',
      reviews: 'Reviews',
      search: 'Search all stations',
      contact: 'Contact Us'
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
          <div className="text-lg font-bold">EV Charger</div>
          <nav className="space-x-4">
            <Link to="/" className="hover:underline">{translations[language].home}</Link>
            <Link to="/map" className="hover:underline">{translations[language].map}</Link>
            <Link to="/reviews" className="hover:underline">{translations[language].reviews}</Link>
            <Link to="/search" className="hover:underline">{translations[language].search}</Link>
            <Link to="/contact" className="hover:underline">{translations[language].contact}</Link>
            <Link to="/profile" className="text-2xl">👤</Link>
            <button onClick={() => setLanguage(language === 'th' ? 'en' : 'th')} className="text-2xl">{language === 'th' ? '🇹🇭' : '🇺🇸'}</button>
          </nav>
        </header>

        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/signup" element={<Signup/>} />
            <Route path="/map" element={<MapPage/>} />
            <Route path="/reviews" element={<Reviews/>} />
            <Route path="/profile" element={<Profile/>} />
            <Route path="/booking" element={<Booking/>} />
          </Routes>
        </main>

        <footer className="bg-gray-100 text-gray-600 p-4 text-center">
          EV Charger Demo
        </footer>
      </div>
    </AuthProvider>
  )
}
