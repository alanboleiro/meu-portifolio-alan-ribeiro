import React from "react";
import "./Sobre.css";
import { LuGithub } from "react-icons/lu";
import { LuLinkedin } from "react-icons/lu";
import { MdOutlineEmail } from "react-icons/md";

const Sobre = () => {
  return (
    <div className="sobre-container animate fade-up">
      <h2 id="secao-sobre">Sobre Mim</h2>
      <p>
        Sou desenvolvedor Front-End especializado na criação de interfaces web
        modernas e responsivas. Tenho como foco transformar ideias em
        experiências digitais intuitivas e eficientes.
      </p>
      <p>
        Trabalho principalmente com React, JavaScript, HTML e CSS, além de
        integrar aplicações com Node.js no back-end quando necessário. Tenho
        experiência desde a concepção da interface até a entrega e publicação da
        aplicação.
      </p>
      <div className="links-tecnologias">
        <a href="https://github.com/alanboleiro" target="_blank">
          <LuGithub size={33} />
        </a>
        <a
          href="https://www.linkedin.com/in/alan-ribeiro-358957371/"
          target="_blank"
        >
          <LuLinkedin size={33} />
        </a>
        <a href="mailto:alandeveloper.jr@gmail.com" target="_blank">
          <MdOutlineEmail size={35} />
        </a>
      </div>
    </div>
  );
};

export default Sobre;
