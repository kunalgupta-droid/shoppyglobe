// Selectors: one place for reading and deriving data from the store
export const selectCartItems = (state) => state.cart.items;
export const selectSearch = (state) => state.search;
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
