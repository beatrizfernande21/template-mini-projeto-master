import styles from './Menu.module.css';

export default function Menu() {
  return (
    <header className={styles.containerMenu}>
      <p className={styles.logo}>👩🏽‍💻 Beatriz Rezende</p>
      <ul className={styles.menu}>
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">Sobre mim</a></li>
        <li><a href="#projetos">Meus projetos</a></li>
        <li><a href="#contact">Contato</a></li>
      </ul>
    </header>
  )
}