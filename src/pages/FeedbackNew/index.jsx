import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import styles from './FeedbackNew.module.scss';
import { feedbackSchema } from '../../utils/validationSchemas';
import { createFeedback } from '../../store/slices/feedbacksSlice';

function FeedbackNew ({ createFeedback, isFetching, error }) {
  const navigate = useNavigate();

  const formSubmit = async (values, { resetForm }) => {
    try {
      const created = await createFeedback(values).unwrap();
      resetForm();
      if (created && created.id) {
        navigate(`/feedbacks/${created.id}`);
      }
    } catch (e) {
      // error handled via `error` prop
    }
  };

  return (
    <section className={styles.container}>
      <h2>Додати відгук</h2>
      <p className={styles.lead}>Заповніть форму, щоб додати новий відгук.</p>

      <Formik
        initialValues={{ name: '', email: '', rating: 5, message: '' }}
        validationSchema={feedbackSchema}
        onSubmit={formSubmit}
      >
        {formikProps => (
          <Form className={styles.form} noValidate>
            <label className={styles.field}>
              <span className={styles.label}>Ім'я</span>
              <Field name='name' placeholder="Ваше ім'я" />
              <ErrorMessage
                name='name'
                component='div'
                className={styles.error}
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Email</span>
              <Field name='email' type='email' placeholder='you@example.com' />
              <ErrorMessage
                name='email'
                component='div'
                className={styles.error}
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Оцінка</span>
              <Field as='select' name='rating'>
                <option value={5}>5</option>
                <option value={4}>4</option>
                <option value={3}>3</option>
                <option value={2}>2</option>
                <option value={1}>1</option>
              </Field>
              <ErrorMessage
                name='rating'
                component='div'
                className={styles.error}
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Повідомлення</span>
              <Field
                as='textarea'
                name='message'
                rows={5}
                placeholder='Ваш відгук'
              />
              <ErrorMessage
                name='message'
                component='div'
                className={styles.error}
              />
            </label>

            <div className={styles.actions}>
              <button
                type='submit'
                disabled={isFetching}
                className={styles.submit}
              >
                {isFetching ? 'Надсилання...' : 'Надіслати'}
              </button>
            </div>

            {error && (
              <div className={styles.error}>
                Помилка при надсиланні. Спробуйте пізніше.
              </div>
            )}
          </Form>
        )}
      </Formik>
    </section>
  );
}

const mapStateToProps = ({ feedbacks }) => ({
  isFetching: feedbacks.isFetching,
  error: feedbacks.error,
});

const mapDispatchToProps = dispatch => ({
  createFeedback: payload => dispatch(createFeedback(payload)),
});

export default connect(mapStateToProps, mapDispatchToProps)(FeedbackNew);
