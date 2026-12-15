import React from 'react'
import { Routes, Route, Link } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

import Navbar from './component/Navbar';
import Footer from './component/Footer';

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";



const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 80,
      easing: "ease-in-out",
      once: true,
      mirror: false,
      delay: 0
    });
  }, []);
  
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


// https://demo2.themelexus.com/bocpak/home-5/