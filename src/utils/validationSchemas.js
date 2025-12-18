import * as Yup from 'yup';

export const feedbackSchema = Yup.object({
  name: Yup.string()
    .required("Ім'я обов'язкове")
    .min(2, "Мінімум 2 символи"),
  email: Yup.string()
    .required('Email обов\'язковий')
    .email('Невірний формат email'),
  rating: Yup.number()
    .required('Оцінка обов\'язкова')
    .min(1, 'Мінімум 1')
    .max(5, 'Максимум 5'),
  message: Yup.string()
    .required('Повідомлення обов\'язкове')
    .min(10, 'Мінімум 10 символів'),
});

export default feedbackSchema;
