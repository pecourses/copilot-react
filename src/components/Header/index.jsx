import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { connect } from 'react-redux';
import styles from './Header.module.scss';
import { getRandomQuote } from '../../store/slices/quotesSlice';

function Header ({ quote, isFetching, getRandomQuote }) {
  const location = useLocation();

  useEffect(() => {
    getRandomQuote();
  }, [getRandomQuote, location.pathname]);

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
          <Link className={styles.navLink} to='/feedbacks/new'>
            Add Feedback
          </Link>
        </nav>
       
      </div> <div className={styles.quote}>
          {(isFetching || !quote) && <small>Дефолтна цитата</small>}
          {!isFetching && quote && (
            <blockquote>
              <small>
                “{quote.quote}” — {quote.author}
              </small>
            </blockquote>
          )}
        </div>
    </header>
  );
}

const mapStateToProps = state => ({
  quote: state.quotes?.quote,
  isFetching: state.quotes?.isFetching,
});

const mapDispatchToProps = dispatch => ({
  getRandomQuote: () => dispatch(getRandomQuote()),
});

export default connect(mapStateToProps, mapDispatchToProps)(Header);
