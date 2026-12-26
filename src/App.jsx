import React from 'react'
import Navbar from './components/Layout/Navbar'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'
import AboutPharmacy from './pages/AboutPharmacy'
import Medicine from './pages/Medicine'
import ContactInfo from './pages/ContactInfo'
import Footer from './components/Layout/Footer'
import LicenseDetailsPage from './pages/LicenseDetailsPage'
import UploadRx from './pages/UploadRx'
import Cart from './pages/Cart'

const App = () => {
  return (
    <div>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPharmacy />} />
        <Route path="/medicines" element={<Medicine />} />
        <Route path="/contact" element={<ContactInfo />} />
       <Route path="/license-details" element={<LicenseDetailsPage />} />
        <Route path="/upload-rx" element={<UploadRx />} />
         <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer/>
    </div>
  )
}

export default App