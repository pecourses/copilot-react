import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { connect } from 'react-redux';
import styles from './FeedbackDetails.module.scss';
import { getFeedbacks } from '../../store/slices/feedbacksSlice';

function FeedbackDetails ({ feedbacks, isFetching, error, getFeedbacks }) {
  const { id } = useParams();

  // try to find feedback in global state
  const feedback = (feedbacks || []).find(f => String(f.id) === String(id));

  useEffect(() => {
    if (!feedback && !isFetching) {
      // load list if item not present
      getFeedbacks();
    }
  }, [feedback, isFetching, getFeedbacks]);

  if (isFetching)
    return (
      <section className={styles.container}>
        <p>Завантаження...</p>
      </section>
    );

  if (error)
    return (
      <section className={styles.container}>
        <p className={styles.error}>Помилка: {error}</p>
      </section>
    );

  if (!feedback)
    return (
      <section className={styles.container}>
        <p>Відгук не знайдено.</p>
      </section>
    );

  return (
    <section className={styles.container}>
      <h2>Деталі відгуку</h2>

      <div className={styles.row}>
        <strong>Ім'я:</strong>
        <span>{feedback.name}</span>
      </div>

      <div className={styles.row}>
        <strong>Email:</strong>
        <span>{feedback.email}</span>
      </div>

      <div className={styles.row}>
        <strong>Оцінка:</strong>
        <span>{feedback.rating}</span>
      </div>

      <div className={styles.row}>
        <strong>Повідомлення:</strong>
        <p className={styles.message}>{feedback.message}</p>
      </div>

      <div className={styles.actions}>
        <Link to='/feedbacks' className={styles.back}>
          Назад до списку
        </Link>
      </div>
    </section>
  );
}

const mapStateToProps = ({ feedbacks }) => ({
  feedbacks: feedbacks.feedbacks,
  isFetching: feedbacks.isFetching,
  error: feedbacks.error,
});

const mapDispatchToProps = dispatch => ({
  getFeedbacks: options => dispatch(getFeedbacks(options)),
});

export default connect(mapStateToProps, mapDispatchToProps)(FeedbackDetails);
