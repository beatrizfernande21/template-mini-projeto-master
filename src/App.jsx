import React from "react";
import Menu from "./components/Menu/Menu";
import Hero from "./components/Hero/Hero";
import Projetos from "./components/Projetos/Projetos";

function App() {
  return (
    <div>
      {/* Menu */}
      <Menu />

      {/* Seção Hero */}
      <section id="hero">
        <Hero />
      </section>

      {/* Seção Sobre mim */}
      <section
        id="about"
        style={{
          padding: "80px 20px",
          textAlign: "center",
          backgroundColor: "#f9f9f9",
        }}
      >
        <h2>Sobre mim</h2>
        <p style={{ maxWidth: "600px", margin: "20px auto", color: "#555" }}>
          Olá! Sou Beatriz Rezende, apaixonada por tecnologia e desenvolvimento
          web. Atualemente, estou me formando como desenvolvedora Fullstack, transformando
          ideias em soluções digitais modernas, intuitivas e impactantes. Adoro aprender 
          coisas novas, enfrentar desafios e criar projetos que fazem a diferença. Sempre 
          buscando evoluir e deixar minha marca no mundo digital!
        </p>
      </section>

      {/* Seção Projetos */}
      <section id="projetos">
        <Projetos />
      </section>

      {/* Seção Contato */}
      <section
        id="contact"
        style={{
          padding: "80px 20px",
          textAlign: "center",
          backgroundColor: "#f9f9f9",
        }}
      >
        <h2>Contato</h2>
        <p style={{ maxWidth: "600px", margin: "20px auto", color: "#555" }}>
          Quer entrar em contato comigo? Clique no botão "Fale Comigo" acima ou
          envie um email para: <strong>fernandestqbbia@email.com</strong>
        </p>
      </section>
    </div>
  );
}

export default App;