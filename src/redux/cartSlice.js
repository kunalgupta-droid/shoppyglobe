import { createSlice } from '@reduxjs/toolkit';

// Cart state: list of items, each with its own quantity
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    // Adding an existing product only increases its quantity
    addToCart(state, { payload }) {
      const found = state.items.find((item) => item.id === payload.id);
      if (found) found.quantity += 1;
      else {
        const { id, title, price, thumbnail } = payload;
        state.items.push({ id, title, price, thumbnail, quantity: 1 });
      }
    },
    // payload is the product id
    removeFromCart(state, { payload }) {
      state.items = state.items.filter((item) => item.id !== payload);
    },
    changeQuantity(state, { payload }) {
      const found = state.items.find((item) => item.id === payload.id);
      // Quantity can never go below 1
      if (found) found.quantity = Math.max(1, found.quantity + payload.amount);
    },
    // Used after an order is placed
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, changeQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
