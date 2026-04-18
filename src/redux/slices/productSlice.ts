import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Product } from '../../types';
import { fetchProductApi } from '../../api/profuctApi';

interface ProductState {
  data: Product[];
  loading: boolean;
  error: string | null;
}
const initialState: ProductState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  return await fetchProductApi();
});

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchProducts.rejected, state => {
        state.loading = false;
        state.error = 'Failed to laod';
      });
  },
});
export default productSlice.reducer;
