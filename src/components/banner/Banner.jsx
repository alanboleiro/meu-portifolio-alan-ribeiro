import React from "react";
import "./Banner.css";
import "../../App.css";
import minhaFoto from "../../assets/minhafoto.jpeg";

const Banner = () => {
  return (
    <div className="banner-container">
      <div className="banner-info-container animate fade-left">
        <h1>
          Olá, eu sou <span>Alan Ribeiro</span>
        </h1>
        <p>Desenvolvedor Front-End </p>
        <div className="banner-button">
          <a href="https://wa.me/71996584561" target="_blank">
            Entre em contato
          </a>
          <div className="button-projetos">
            <a href="#secao-projetos">Ver Projetos</a>
          </div>
        </div>
      </div>
      <div className="banner-photo animate fade-right">
        <img src={minhaFoto} />
      </div>
    </div>
  );
};

export default Banner;
