import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, Product } from '../../types';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const exist = state.items.find(i => i.id === action.payload.id);

      if (exist) {
        exist.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
    },

    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },

    updateQty(state, action: PayloadAction<{ id: number; qty: number }>) {
      const item = state.items.find(i => i.id === action.payload.id);

      if (item && action.payload.qty > 0) {
        item.qty = action.payload.qty;
      }
    },

    setCart(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
    },
  },
});

export const { addToCart, removeFromCart, updateQty, setCart } =
  cartSlice.actions;
export default cartSlice.reducer;
