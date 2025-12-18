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
