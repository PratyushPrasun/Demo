import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Components/Home';
import AboutSectionFull from './Components/AboutSectionFull';
import FeaturesSection from './Components/FeatureSection';
import ContactPage from './Components/Contact page';
import BookNow from './Components/BookNow';
import DemoPage from './Components/DemoPage';
import ScrollToTop from './Components/ScrollToTop';

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutSectionFull />} />
        <Route path="/feature" element={<FeaturesSection />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/book" element={<BookNow />} />
        <Route path="/demos" element={<DemoPage />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
