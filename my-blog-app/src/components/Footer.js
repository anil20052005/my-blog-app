import React from 'react';
import '../styles/main.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Anıl SARITAŞ. Tüm Hakları Saklıdır.</p>
      </div>
    </footer>
  );
};

export default Footer;