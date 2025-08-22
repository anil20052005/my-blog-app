import React from 'react';
import '../styles/main.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2>Hakkımda</h2>
        <div className="about-content">
          <img src="/profile.jpg" alt="Anıl SARITAŞ" className="profile-pic" />
          <p>
          Merhaba, ben Mahmut Anıl SARITAŞ. 20 Mayıs 2005 tarihinde Ankara'da dünyaya geldim.
           İlköğretimi Ankara Pursaklar'da tamamladıktan sonra Pursaklar Anadolu Lisesini sayısalcı olarak bitirdim.
           Kırıkkale Üniversitesi Bilgisayar Programcılığı bölümü öğrencisiyim.Frontend olarak çalışmalar yapıyorum ve web tabanlı oyunlar yapıyorum.HTML CSS JAVASCRİPT ve REACT eğitimi aldım. 
      </p>
        </div>
      </div>
    </section>
  );
};

export default About;