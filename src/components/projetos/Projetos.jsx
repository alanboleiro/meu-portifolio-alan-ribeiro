import React from "react";
import "./Projetos.css";
import minhaFoto from "../../assets/minhafoto.jpeg";
import deuStart from "../../assets/deu-start-full.png";
import encantoDasFlores from "../../assets/encanto-das-flores-full.png";
import clinicaMedica from "../../assets/clinica-medica-full.png";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const Projetos = () => {
  return (
    <div className="projeto-container animate fade-up">
      <div className="projeto-container-flex">
        <h2 id="secao-projetos">Meus Projetos</h2>
        <div className="card-container">
          <div className="card">
            <div className="card-img">
              <img src={deuStart} />
            </div>
            <div className="card-content">
              <h3>Deu Start</h3>
              <p>
                Plataforma completa de desenvolvimento de sites e aplicativos
                para micro-empreendimentos
              </p>
              <div className="projeto-skill">
                <span>HTML</span>
                <span>CSS</span>
                <span>Javascript</span>
              </div>
              <a href="https://deu-start.vercel.app/" target="_blank">
                Ver Projeto{" "}
                <FaArrowUpRightFromSquare
                  size={12}
                  style={{ marginLeft: "3px" }}
                />
              </a>
            </div>
          </div>
          <div className="card">
            <div className="card-img">
              <img src={encantoDasFlores} />
            </div>
            <div className="card-content">
              <h3>Encanto das Flores</h3>
              <p>
                Site para comercialização de flores e afins, com cards
                informativos personalizados
              </p>
              <div className="projeto-skill">
                <span>HTML</span>
                <span>CSS</span>
              </div>
              <a href="https://encanto-das-flores.vercel.app/" target="_blank">
                Ver Projeto{" "}
                <FaArrowUpRightFromSquare
                  size={12}
                  style={{ marginLeft: "3px" }}
                />
              </a>
            </div>
          </div>
          <div className="card">
            <div className="card-img">
              <img src={clinicaMedica} />
            </div>
            <div className="card-content">
              <h3>CM Life</h3>
              <p>
                Plataforma completa para uma clínica médica com atendimento
                personalizado, com uma página específica para as especialidades
                dos profissionais
              </p>
              <div className="projeto-skill">
                <span>HTML</span>
                <span>CSS</span>
              </div>
              <a
                href="https://clinica-medica-projeto.vercel.app/"
                target="_blank"
              >
                Ver Projeto{" "}
                <FaArrowUpRightFromSquare
                  size={12}
                  style={{ marginLeft: "3px" }}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projetos;
