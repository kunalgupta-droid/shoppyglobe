import { createSlice } from '@reduxjs/toolkit';

// Stores the search text used to filter the product list
const searchSlice = createSlice({
  name: 'search',
  initialState: '',
  reducers: { setSearch: (_, { payload }) => payload },
});

export const { setSearch } = searchSlice.actions;
export default searchSlice.reducer;
