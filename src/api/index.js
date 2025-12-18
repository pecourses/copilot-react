import axios from 'axios';
import CONSTANTS from '../constants';

const {
  SORT_ORDER: { DESC, ASC },
  ORDER_BY: { RATING },
} = CONSTANTS;

const API_BASE = 'http://localhost:3000';

const api = axios.create({ baseURL: API_BASE });

export const getFeedbacks = (options = {}) => {
  const { sortOrder = DESC, highOnly = false } = options;
  const queryParams = {};

  queryParams._sort = `${sortOrder === DESC ? '-' : ''}${RATING}`;
  if (highOnly) queryParams[`${RATING}_gte`] = 4;

  return api.get('/feedbacks', { params: queryParams });
};

export const createFeedback = payload => api.post('/feedbacks', payload);

export const getFeedbackById = id => api.get(`/feedbacks/${id}`);

// Fetch a random quote from dummyjson (external API)
export const getRandomQuote = () =>
  axios.get('https://dummyjson.com/quotes/random');

export default api;
