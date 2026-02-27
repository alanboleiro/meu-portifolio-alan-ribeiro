import React from "react";
import "./Habilidades.css";

const Habilidades = () => {
  return (
    <div className="habilidades-container animate fade-up">
      <div className="minhas-habilidades">
        <h2 id="secao-habilidades">Minhas Habilidades</h2>
        <div className="skills-card-container">
          <div>
            <p>React</p>
          </div>
          <div>
            <p>JavasScript</p>
          </div>
          <div>
            <p>Node.js</p>
          </div>
          <div>
            <p>HTML5</p>
          </div>
          <div>
            <p>CSS3</p>
          </div>
          <div>
            <p>Tailwind CSS</p>
          </div>
          <div>
            <p>GitHub</p>
          </div>
          <div>
            <p>Figma</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Habilidades;
