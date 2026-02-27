import React from "react";
import "./Nav.css";
import { useState } from "react";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <div className="nav-container">
        <div className="nav-logo">
          <p>Portifólio</p>
        </div>

        <div className={`nav-bar ${menuOpen ? "active" : ""}`}>
          <a href="#secao-sobre" onClick={closeMenu}>
            Sobre
          </a>
          <a href="#secao-habilidades" onClick={closeMenu}>
            Habilidades
          </a>
          <a href="#secao-projetos" onClick={closeMenu}>
            Projetos
          </a>
          <a href="#secao-contato" onClick={closeMenu}>
            Contato
          </a>
        </div>

        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Overlay escuro */}
      <div
        className={`overlay ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
      ></div>
    </>
  );
};

export default Nav;
