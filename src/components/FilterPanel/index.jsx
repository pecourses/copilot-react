import React from 'react';
import { connect } from 'react-redux';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';
import {
  setHighOnly,
  setSortOrder,
  toggleSortOrder,
} from '../../store/slices/feedbacksSlice';
import styles from './FilterPanel.module.scss';
import CONSTANTS from '../../constants';

const {
  SORT_ORDER: { ASC, DESC },
} = CONSTANTS;

const FilterPanel = ({ sortOrder, highOnly, setHighOnly, setSortOrder }) => {
  return (
    <div className={styles.controls}>
      <div className={styles.sortContainer}>
        Сортування:
        <button
          type='button'
          className={styles.iconBtn}
          onClick={() => setSortOrder(ASC)}
        >
          <FaArrowUp color={sortOrder === ASC ? '#0ea5a3' : '#888'} />
        </button>
        <button
          type='button'
          className={styles.iconBtn}
          onClick={() => setSortOrder(DESC)}
        >
          <FaArrowDown color={sortOrder === DESC ? '#0ea5a3' : '#888'} />
        </button>
      </div>

      <label className={styles.checkbox}>
        <input
          type='checkbox'
          checked={highOnly}
          onChange={e => setHighOnly(e.target.checked)}
        />
        Показати тільки високий рейтинг (&gt;=4)
      </label>
    </div>
  );
};

const mapStateToProps = ({ feedbacks }) => ({
  sortOrder: feedbacks.sortOrder,
  highOnly: feedbacks.highOnly,
});

const mapDispatchToProps = dispatch => ({
  setHighOnly: value => dispatch(setHighOnly(value)),
  setSortOrder: order => dispatch(setSortOrder(order)),
  toggleSortOrder: () => dispatch(toggleSortOrder()),
});

export default connect(mapStateToProps, mapDispatchToProps)(FilterPanel);
