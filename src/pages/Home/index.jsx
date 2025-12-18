import styles from './Home.module.scss';

const Home = () => {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Ласкаво просимо</h2>
      <p>
        Це простий продукт для збору фідбеків. Долучіться і залиште свій відгук.
      </p>
    </section>
  );
};

export default Home;
