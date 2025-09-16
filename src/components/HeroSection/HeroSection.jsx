import React, { useState, useEffect } from 'react';
import './HeroSection.scss';
import logo from '../../assets/images/logo.png';
import heroVideo from '../../assets/images/hero-bg.mp4';
import { FaBars } from 'react-icons/fa';

const HeroSection = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="hero-section">

      {/* 🎥 Background Video */}
      <video
        className="hero-bg-video"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* 🔷 Desktop Navbar */}
      <div className="desktop-navbar">
        <div className="nav-left">
          <img src={logo} alt="Logo" className="logo-img" />
          <span className="logo-text">Swaza</span>
        </div>
        <ul className="nav-right">
          <li><a href="#home">Home</a></li>
          <li><a href="#how-it-works">How It Works</a></li>
          <li><a href="#technology">Technology</a></li>
        </ul>
      </div>

      {/* 📱 Mobile Header */}
      {isMobile && (
        <>
          <div className="mobile-header">
            <div className="logo-container">
              <img src={logo} alt="Logo" className="logo-img" />
              <span className="logo-text">Swaza</span>
            </div>
            <div className="menu-icon" onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
              <FaBars />
            </div>
          </div>

          {/* 📱 Mobile Menu */}
          {isMobileMenuOpen && (
            <ul className="mobile-menu">
              <li><a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
              <li><a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How It Works</a></li>
              <li><a href="#technology" onClick={() => setMobileMenuOpen(false)}>Technology</a></li>
            </ul>
          )}
        </>
      )}

      {/* ✅ Hero Content */}
      <div className="hero-content">
        <h1>
          <span className="line1">Where Molecules Meet</span>
          <span className="line2">Intelligence.</span>
        </h1>
        <p>
          Harness the combined power of molecular and generative AI to accelerate discovery,
          deepen recovery and unlock transparent insights.
        </p>
        <button className="cta-button">Get Started</button>
      </div>
    </section>
  );
};

export default HeroSection;








//almost right-------------

// import React, { useState } from 'react';
// import './HeroSection.scss';
// import logo from '../../assets/images/logo.png';
// import { FaBars } from 'react-icons/fa';

// const HeroSection = () => {
//     const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//     return (
//         <section className="hero-section">
//             {/*  Desktop Navbar */}
//             <div className="desktop-navbar">
//                 <div className="nav-left">
//                     <img src={logo} alt="Logo" className="logo-img" />
//                     <span className="logo-text">Swaza</span>
//                 </div>
//                 <ul className="nav-right">
//                     <li><a href="#home">Home</a></li>
//                     <li><a href="#how-it-works">How It Works</a></li>
//                     <li><a href="#technology">Technology</a></li>
//                 </ul>
//             </div>

//             {/*  Mobile Header */}
//             <div className="mobile-header">
//                 <div className="logo-container">
//                     <img src={logo} alt="Logo" className="logo-img" />
//                     <span className="logo-text">Swaza</span>
//                 </div>
//                 <div className="menu-icon" onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
//                     <FaBars />
//                 </div>
//             </div>

//             {/*  Mobile Menu */}
//             {isMobileMenuOpen && (
//                 <ul className="mobile-menu">
//                     <li><a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
//                     <li><a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How It Works</a></li>
//                     <li><a href="#technology" onClick={() => setMobileMenuOpen(false)}>Technology</a></li>
//                 </ul>
//             )}

//             {/*  Hero Content */}
//             <div className="hero-content">
//                 <h1>Where Molecules Meet <br />   <span>Intelligence. </span>
//                 </h1>
//                 <p>Harness the combined power of molecular and generative AI to accelerate discovery, deepen recovery and unlock transparent insights.</p>
//                 <button className="cta-button">Get Started</button>
//             </div>
//         </section>
//     );
// };

// export default HeroSection;








// import React from 'react';
// import "./HeroSection.scss";
// import logo from '../../assets/images/logo.png';

// const HeroSection = () => {
//     return (
//         <section className="hero-section">

//             {/* Desktop Navbar */}
//             <nav className="desktop-navbar">
//                 <div className="nav-left">
//                     <img src={logo} alt="Swaza Logo" className="logo-img" />
//                 </div>
//                 <ul className="nav-right">
//                     <li><a href="Home">Home</a></li>
//                     <li><a href="#how-it-work">How It Work</a></li>
//                     <li><a href="#technology">Technology</a></li>
//                 </ul>
//             </nav>

//             {/* Mobile Header */}
//             <header className="mobile-header">
//                 <div className="menu-icon">Swaza</div>
//                 <div className="menu-icon">☰</div>
//             </header>

//             <div className="hero-content">
//                 <h1>Where Molecules<br />Meet Intelligence.</h1>
//                 <p>
//                      Harness the combined power of molecular and generative AI to accelerate discovery, deepen recovery
//                      and unlock transparent insights.
//                 </p>
//                 <button className="cta-button" type="button">Get in Touch</button>
//             </div>
//         </section>
//     );
// };

// export default HeroSection;