import React from 'react';
import styles from './Footer.module.scss';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Продукт — Всі права захищені.
        </p>
        <nav className={styles.links}>
          <a href='#'>Terms</a>
          <a href='#'>Privacy</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
