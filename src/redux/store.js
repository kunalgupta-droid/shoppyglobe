import { configureStore } from '@reduxjs/toolkit';
import cart from './cartSlice';
import search from './searchSlice';

// Combine the cart and search reducers into one store
export const store = configureStore({ reducer: { cart, search } });
