import { configureStore } from '@reduxjs/toolkit';
import cart from './cartSlice';
import search from './searchSlice';

export const store = configureStore({ reducer: { cart, search } });
