import React from 'react'
import { Routes, Route, Link } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

import Navbar from './component/Navbar';
import Footer from './component/Footer';



const App = () => {
  return (
    <>

      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />

      </Routes>

      <Footer/>
    </>
  )
}

export default App
