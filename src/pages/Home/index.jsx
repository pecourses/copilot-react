import { Link } from 'react-router-dom';
import styles from './Home.module.scss';

const Home = () => {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Ласкаво просимо</h2>
      <p>
        Це простий продукт для збору фідбеків. Долучіться і залиште свій відгук.
      </p>
      <Link to='/feedbacks/new' className={styles.link}>
        Залишити відгук
      </Link>
    </section>
  );
};

export default Home;
