import { Link } from 'react-router-dom';
import styles from './Header.module.scss';

const Header = () => {
  return (
    <header className={styles.appHeader}>
      <div className={styles.inner}>
        <h1 className={styles.brand}>RateUs</h1>
        <nav>
          <Link className={styles.navLink} to='/'>
            Home
          </Link>
          <Link className={styles.navLink} to='/feedbacks'>
            Feedbacks
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
