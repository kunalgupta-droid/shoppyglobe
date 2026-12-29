import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart(state, { payload }) {
      const found = state.items.find((item) => item.id === payload.id);
      if (found) found.quantity += 1;
      else {
        const { id, title, price, thumbnail } = payload;
        state.items.push({ id, title, price, thumbnail, quantity: 1 });
      }
    },
    removeFromCart(state, { payload }) {
      state.items = state.items.filter((item) => item.id !== payload);
    },
    changeQuantity(state, { payload }) {
      const found = state.items.find((item) => item.id === payload.id);
      // Quantity can never go below 1
      if (found) found.quantity = Math.max(1, found.quantity + payload.amount);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, changeQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
