import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <h2 className={styles.logo}>KoppeCargas </h2>
      <ul className={styles.links}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/sobre">Sobre</Link></li>
        <li><Link to="/frota">Frota</Link></li>
        <li><Link to="/contato">Contato</Link></li>
        <li><Link to="/equipe">Equipe</Link></li>
      </ul>
    </nav>
  );
};
export default Navbar;