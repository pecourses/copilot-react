import { configureStore } from '@reduxjs/toolkit';
import feedbacksReducer from './slices/feedbacksSlice';

const store = configureStore({
  reducer: {
    feedbacks: feedbacksReducer,
  },
});

export default store;
