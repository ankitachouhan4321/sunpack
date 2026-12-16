import React from 'react'
import { Routes, Route, Link } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

import Navbar from './component/Navbar';
import Footer from './component/Footer';
import ScrollToHash from './component/ScrollToHash';

import PrintedPackagingBox from './pages/PrintedPackagingBox';
import PrintedCartonBox from './pages/PrintedCartonBox';
import PlainPackagingBox from './pages/PlainPackagingBox';
import PlainCartonBox from './pages/PlainCartonBox';
import CorrugatedBoxes from './pages/CorrugatedBoxes';
import CustomizedBoxes from './pages/CustomizedBoxes';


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
      <ScrollToHash/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />

        <Route path="/printed-packaging-box" element={<PrintedPackagingBox/>} />
        <Route path="/printed-carton-box" element={<PrintedCartonBox />} />
        <Route path="/plain-packaging-box" element={<PlainPackagingBox />} />
        <Route path="/plain-carton-box" element={<PlainCartonBox />} />
        <Route path="/corrugated-boxes" element={<CorrugatedBoxes />} />
        <Route path="/customized-boxes" element={<CustomizedBoxes />} />


      </Routes>

      <Footer/>
    </>
  )
}

export default App


// https://demo2.themelexus.com/bocpak/home-5/