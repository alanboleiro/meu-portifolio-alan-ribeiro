import React, { useEffect } from "react";
import "./App.css";
import Nav from "./components/nav/Nav";
import Banner from "./components/banner/Banner";
import Sobre from "./components/sobre/Sobre";
import Habilidades from "./components/habilidades/Habilidades";
import Work from "./components/work/Work";
import Projetos from "./components/projetos/Projetos";
import Footer from "./components/footer/Footer";

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".animate");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <>
      <nav className="nav">
        <Nav />
      </nav>
      <section className="banner">
        <Banner />
      </section>
      <section className="sobre">
        <Sobre />
      </section>
      <section className="habilidades">
        <Habilidades />
      </section>
      <section className="projetos">
        <Projetos />
      </section>
      <section className="work">
        <Work />
      </section>
      <footer className="footer">
        <Footer />
      </footer>
    </>
  );
}

export default App;
