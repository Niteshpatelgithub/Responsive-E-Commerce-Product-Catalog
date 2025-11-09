import { createSlice } from '@reduxjs/toolkit';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    searchTerm: '',
    category: 'all',
    sortBy: 'default',
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    resetFilters: (state) => {
      state.searchTerm = '';
      state.category = 'all';
      state.sortBy = 'default';
    },
  },
});

export const { setSearchTerm, setCategory, setSortBy, resetFilters } = filtersSlice.actions;

export const selectFilters = (state) => state.filters;
export const selectFilteredProducts = (state) => {
  const { products, filters } = state;
  let filtered = [...(products.items || [])];

  // Filter by search term
  if (filters.searchTerm) {
    const searchTerm = filters.searchTerm.toLowerCase();
    filtered = filtered.filter(
      (product) =>
        product.name?.toLowerCase().includes(searchTerm) ||
        product.description?.toLowerCase().includes(searchTerm)
    );
  }

  // Filter by category
  if (filters.category !== 'all') {
    filtered = filtered.filter((product) => product.category === filters.category);
  }

  // Sort products
  switch (filters.sortBy) {
    case 'price-low':
      filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
      break;
    case 'price-high':
      filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
      break;
    case 'name':
      filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      break;
    default:
      filtered.sort((a, b) => (a.id || 0) - (b.id || 0));
  }

  return filtered;
};

export default filtersSlice.reducer;

