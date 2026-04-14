import styles from './Footer.module.css';

const Footer = () => {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.info}>
          <h3>Rota Gigante Truck</h3>
          <p>Onde a força encontra a estrada.</p>
        </div>
        <div className={styles.copyright}>
          <p>&copy; {anoAtual} Rota Gigante - Todos os direitos reservados.</p>
          <p>Desenvolvido com React + React Router</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;