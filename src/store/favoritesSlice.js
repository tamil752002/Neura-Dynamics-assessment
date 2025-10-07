import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favorites: []
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addToFavorites: (state, action) => {
      const product = action.payload;
      const existingIndex = state.favorites.findIndex(item => item.id === product.id);
      
      if (existingIndex === -1) {
        state.favorites.push(product);
      }
    },
    removeFromFavorites: (state, action) => {
      const productId = action.payload;
      state.favorites = state.favorites.filter(item => item.id !== productId);
    },
    toggleFavorite: (state, action) => {
      debugger
      const product = action.payload;
      const existingIndex = state.favorites.findIndex(item => item.id === product.id);
      
      if (existingIndex === -1) {
        state.favorites.push(product);
      } else {
        state.favorites.splice(existingIndex, 1);
      }
    },
    clearFavorites: (state) => {
      state.favorites = [];
    }
  }
});

export const {
  addToFavorites,
  removeFromFavorites,
  toggleFavorite,
  clearFavorites
} = favoritesSlice.actions;

// Selectors
export const selectFavorites = (state) => state.favorites.favorites;
export const selectIsFavorite = (state, productId) => 
  state.favorites.favorites.some(item => item.id === productId);
export const selectFavoritesCount = (state) => state.favorites.favorites.length;

export default favoritesSlice.reducer;

