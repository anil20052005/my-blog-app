import React from 'react';
import About from '../components/About';
import Projects from '../components/Projects';
import BlogSection from '../components/BlogSection';
import Skills from '../components/Skills';
import '../styles/main.css';

const Home = () => {
  return (
    <main>
      <section id="hero" className="section hero-section">
        <div className="container">
          <h1>Merhaba, Ben Anıl!</h1>
          <p>Frontend Developerım.</p>
          <div className="social-links hero-social-links">
            <a href="https://github.com/anil20052005" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/mahmut-an%C4%B1l-sarita%C5%9F-363491356/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://www.instagram.com/anlsrts/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.youtube.com/@anlsrtas" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </section>
      <About />
      <Projects />
      <Skills />
      <BlogSection />
    </main>
  );
};

export default Home;