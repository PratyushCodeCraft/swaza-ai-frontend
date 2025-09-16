import React from "react";
import "./Footer.scss";
import Logo from "../../assets/images/logo.png";
import footerVideo from '../../assets/images/footer-bg.mp4';
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-section">
      {/* Background video */}
      <video
         className="footer-bg-video"
         src={footerVideo}
         autoPlay
         muted
         loop
         playsInline
         />


         {/* Footer Content */}
      <img src={Logo} alt="Swaza Logo" className="footer-logo" />
      <p className="footer-tagline">
        Accelerate discovery, <br />
        <span>Amplify Recovery</span>
      </p>
      <p className="footer-copy">© 2025 Swaza Technologies</p>
      <div className="footer-social">
        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
          <FaLinkedinIn />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
