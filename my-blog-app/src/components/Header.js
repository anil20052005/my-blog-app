import React from 'react';
import '../styles/main.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-container">
        {/* Logo En Sol Kısım */}
        <a href="#hero" className="logo">
          Anıl SARITAŞ
        </a>

        {/* Menü Linkleri Ortada */}
        <nav className="nav">
          <a href="#about">Hakkımda</a>
          <a href="#projects">Projelerim</a>
          <a href="#blog">Blog</a>
        </nav>

        {/* Sosyal Medya İkonları En Sağ Kısım */}
        <div className="social-links">
          <a href="https://github.com/anil20052005" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://www.linkedin.com/in/mahmut-an%C4%B1l-sarita%C5%9F-363491356/" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin"></i>
          </a>
            <a href="https://www.instagram.com/anlsrts/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.youtube.com/@anlsrts" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-youtube"></i>
            </a>
        </div>
      </div>
    </header>
  );
};

export default Header;