import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer, {
  addToFavorites,
  removeFromFavorites,
  toggleFavorite,
  clearFavorites,
  selectFavorites,
  selectIsFavorite,
  selectFavoritesCount
} from '../favoritesSlice';

describe('favoritesSlice', () => {
  let store;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        favorites: favoritesReducer,
      },
    });
  });

  describe('initial state', () => {
    it('should have correct initial state', () => {
      const state = store.getState().favorites;
      expect(state).toEqual({
        favorites: []
      });
    });
  });

  describe('reducers', () => {
    const mockProduct = { id: 1, title: 'Test Product', price: 10.99 };

    it('should add product to favorites', () => {
      store.dispatch(addToFavorites(mockProduct));
      const state = store.getState().favorites;
      expect(state.favorites).toHaveLength(1);
      expect(state.favorites[0]).toEqual(mockProduct);
    });

    it('should not add duplicate product to favorites', () => {
      store.dispatch(addToFavorites(mockProduct));
      store.dispatch(addToFavorites(mockProduct));
      const state = store.getState().favorites;
      expect(state.favorites).toHaveLength(1);
    });

    it('should remove product from favorites', () => {
      store.dispatch(addToFavorites(mockProduct));
      store.dispatch(removeFromFavorites(1));
      const state = store.getState().favorites;
      expect(state.favorites).toHaveLength(0);
    });

    it('should toggle favorite status', () => {
      // Add to favorites
      store.dispatch(toggleFavorite(mockProduct));
      let state = store.getState().favorites;
      expect(state.favorites).toHaveLength(1);

      // Remove from favorites
      store.dispatch(toggleFavorite(mockProduct));
      state = store.getState().favorites;
      expect(state.favorites).toHaveLength(0);
    });

    it('should clear all favorites', () => {
      store.dispatch(addToFavorites(mockProduct));
      store.dispatch(addToFavorites({ id: 2, title: 'Another Product' }));
      store.dispatch(clearFavorites());
      const state = store.getState().favorites;
      expect(state.favorites).toHaveLength(0);
    });
  });

  describe('selectors', () => {
    const mockProduct1 = { id: 1, title: 'Product 1' };
    const mockProduct2 = { id: 2, title: 'Product 2' };

    beforeEach(() => {
      store.dispatch(addToFavorites(mockProduct1));
      store.dispatch(addToFavorites(mockProduct2));
    });

    it('should select favorites', () => {
      const favorites = selectFavorites(store.getState());
      expect(favorites).toHaveLength(2);
      expect(favorites).toContain(mockProduct1);
      expect(favorites).toContain(mockProduct2);
    });

    it('should check if product is favorite', () => {
      const isFavorite1 = selectIsFavorite(store.getState(), 1);
      const isFavorite2 = selectIsFavorite(store.getState(), 2);
      const isFavorite3 = selectIsFavorite(store.getState(), 3);

      expect(isFavorite1).toBe(true);
      expect(isFavorite2).toBe(true);
      expect(isFavorite3).toBe(false);
    });

    it('should count favorites', () => {
      const count = selectFavoritesCount(store.getState());
      expect(count).toBe(2);
    });
  });
});


