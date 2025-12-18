import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getRandomQuote as apiGetRandomQuote } from '../../api';

const SLICE_NAME = 'quotes';

export const getRandomQuote = createAsyncThunk(
  `${SLICE_NAME}/get`,
  async (_, thunkAPI) => {
    try {
      const { data } = await apiGetRandomQuote();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  quote: null,
  isFetching: false,
  error: null,
};

const quotesSlice = createSlice({
  name: SLICE_NAME,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getRandomQuote.pending, state => {
        state.isFetching = true;
        state.error = null;
      })
      .addCase(getRandomQuote.fulfilled, (state, action) => {
        state.isFetching = false;
        state.quote = action.payload;
      })
      .addCase(getRandomQuote.rejected, (state, action) => {
        state.isFetching = false;
        state.error = action.error.message;
      });
  },
});

export default quotesSlice.reducer;
