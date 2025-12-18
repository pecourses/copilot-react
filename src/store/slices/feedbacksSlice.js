import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../../api';
import CONSTANTS from '../../constants';

const {
  SORT_ORDER: { DESC, ASC },
  ORDER_BY: { RATING },
} = CONSTANTS;

const initialState = {
  feedbacks: [],
  isFetching: false,
  error: null,
  sortOrder: DESC,
  highOnly: false,
};

const SLICE_NAME = 'feedbacks';

export const getFeedbacks = createAsyncThunk(
  `${SLICE_NAME}/get`,
  async (options = {}, thunkAPI) => {
    try {
      const { data } = await api.getFeedbacks(options);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const createFeedback = createAsyncThunk(
  `${SLICE_NAME}/create`,
  async (payload, thunkAPI) => {
    try {
      const { data } = await api.createFeedback(payload);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const feedbacksSlice = createSlice({
  name: SLICE_NAME,
  initialState,
  reducers: {
    setSortOrder (state, action) {
      state.sortOrder = action.payload;
    },
    setHighOnly (state, action) {
      state.highOnly = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getFeedbacks.pending, state => {
        state.isFetching = true;
      })
      .addCase(getFeedbacks.fulfilled, (state, action) => {
        state.isFetching = false;
        state.feedbacks = action.payload;
      })
      .addCase(getFeedbacks.rejected, (state, action) => {
        state.isFetching = false;
        state.error = action.error.message;
      })
      .addCase(createFeedback.pending, state => {
        state.isFetching = true;
        state.error = null;
      })
      .addCase(createFeedback.fulfilled, (state, {payload}) => {
        state.isFetching = false;
        state.feedbacks.unshift(payload);
      })
      .addCase(createFeedback.rejected, (state, action) => {
        state.isFetching = false;
        state.error = action.error.message;
      });
  },
});

const { actions, reducer } = feedbacksSlice;

export const { setSortOrder, toggleSortOrder, setHighOnly } = actions;

export default reducer;
