import styles from './Projetos.module.css';

export default function Projetos() {
  const projetos = [
    {
      nome: "Projeto Portfólio",
      descricao: "Landing page em React para apresentar meus trabalhos e habilidades.",
      link: "#"
    },
    {
      nome: "Calculadora JS",
      descricao: "Calculadora feita com HTML, CSS e JavaScript puro.",
      link: "#"
    },
    {
      nome: "API Bem estar e apoio",
      descricao: "Esta API foi desenvolvida com o objetivo de promover o bem-estar e oferecer apoio emocional e prático para as pessoas.",
      link: "https://github.com/beatrizfernande21/mini4.git"
    }
  ];

  return (
    <section id="projetos" className={styles.projetos}>
      <h2>Meus Projetos</h2>
      <div className={styles.cards}>
        {projetos.map((projeto, index) => (
          <div key={index} className={styles.card}>
            <h3>{projeto.nome}</h3>
            <p>{projeto.descricao}</p>
            <a href={projeto.link} target="_blank" rel="noopener noreferrer">Ver Projeto</a>
          </div>
        ))}
      </div>
    </section>
  );
}