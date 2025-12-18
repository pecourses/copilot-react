import { configureStore } from '@reduxjs/toolkit';
import feedbacksReducer from './slices/feedbacksSlice';
import quotesReducer from './slices/quotesSlice';

const store = configureStore({
  reducer: {
    feedbacks: feedbacksReducer,
    quotes: quotesReducer,
  },
});

export default store;
