"use client";

import "./Hero.css";

export function Hero() {


  return (
    <section className="hero-section">
      <div className="hero-text">
        <h2 className="hero-subtitle">BEM-VINDOS ao Java's Coffee</h2>
        <p className="hero-phrase">
          Um lugar onde a sua criatividade ganha sabor e energia!
        </p>
        <p className="hero-description">
          Aqui, cada xícara de café é uma dose extra de inspiração para você
        </p>
      </div>

      <div className="custom-image-container">
        <img src="/café.png" alt="café" />
      </div>
    </section>
  );
}
