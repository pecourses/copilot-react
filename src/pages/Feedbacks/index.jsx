import { useEffect } from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  getFeedbacks,
  setHighOnly,
  setSortOrder,
  toggleSortOrder,
} from '../../store/slices/feedbacksSlice';
import styles from './Feedbacks.module.scss';
import FilterPanel from '../../components/FilterPanel';

const Feedbacks = ({
  feedbacks,
  isFetching,
  error,
  sortOrder,
  highOnly,
  getFeedbacks,
}) => {
  useEffect(() => {
    getFeedbacks({ sortOrder, highOnly });
  }, [getFeedbacks, sortOrder, highOnly]);

  return (
    <section className={styles.container}>
      <h2>Список фідбеків</h2>

      <FilterPanel />

      {isFetching && <p>Завантаження...</p>}
      {error && <p className={styles.error}>Помилка: {error}</p>}

      <ul className={styles.feedbackList}>
        {feedbacks.map(f => (
          <li key={f.id} className={styles.feedbackItem}>
            <div className={styles.meta}>
              <span className={styles.name}>{f.name}</span>
              <span className={styles.rating}>⭐ {f.rating}</span>
            </div>
            <p className={styles.body}>{f.message}</p>
            <div className={styles.itemActions}>
              <Link to={`/feedbacks/${f.id}`} className={styles.detailsLink}>
                Детальніше
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

const mapStateToProps = ({ feedbacks }) => feedbacks;

const mapDispatchToProps = dispatch => ({
  getFeedbacks: options => dispatch(getFeedbacks(options)),
  setHighOnly: value => dispatch(setHighOnly(value)),
  setSortOrder: order => dispatch(setSortOrder(order)),
  toggleSortOrder: () => dispatch(toggleSortOrder()),
});

// also export named connected component
export const ConnectedFeedbacks = connect(
  mapStateToProps,
  mapDispatchToProps
)(Feedbacks);

export default connect(mapStateToProps, mapDispatchToProps)(Feedbacks);
