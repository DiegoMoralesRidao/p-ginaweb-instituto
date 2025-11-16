import { useState } from 'react';
import styles from './navbar.module.scss';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarBrand}>
        <a href="#home">Mi Marca</a>
      </div>
      <button className={styles.navbarToggler} onClick={toggleMenu}>
        <span className={styles.togglerIcon}></span>
        <span className={styles.togglerIcon}></span>
        <span className={styles.togglerIcon}></span>
      </button>
      <div className={`${styles.navbarCollapse} ${isOpen ? styles.show : ''}`}>
        <ul className={styles.navbarNav}>
          <li className={styles.navItem}>
            <a href="#home" className={styles.navLink}>Inicio</a>
          </li>
          <li className={styles.navItem}>
            <a href="#about" className={styles.navLink}>Acerca de</a>
          </li>
          <li className={styles.navItem}>
            <a href="#services" className={styles.navLink}>Servicios</a>
          </li>
          <li className={styles.navItem}>
            <a href="#contact" className={styles.navLink}>Contacto</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};
