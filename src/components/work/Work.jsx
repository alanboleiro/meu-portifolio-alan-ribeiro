import React from "react";
import "./Work.css";
import { FiLinkedin } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";

const Work = () => {
  return (
    <div className="work-container animate fade-up">
      <h2 id="secao-contato">Vamos Trabalhar Juntos?</h2>
      <p>
        Estou sempre aberto a novos projetos e oportunidades. Entre em contato
        comigo!
      </p>
      <div className="work-button">
        <a href="mailto:alandeveloper.jr@gmail.com" target="_blank">
          <MdOutlineEmail size={20} style={{ marginRight: "5px" }} />
          Enviar Email
        </a>
        <div className="button-linkedin">
          <a
            href="https://www.linkedin.com/in/alan-ribeiro-358957371/"
            target="_blank"
          >
            <FiLinkedin size={18} style={{ marginRight: "5px" }} />
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};

export default Work;
