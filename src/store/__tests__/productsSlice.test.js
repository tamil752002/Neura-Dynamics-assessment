import { configureStore } from '@reduxjs/toolkit';
import productsReducer, {
  fetchProducts,
  fetchProduct,
  fetchProductsByCategory,
  fetchCategories,
  setSearchTerm,
  setSelectedCategory,
  setSortBy,
  clearCurrentProduct,
  clearError
} from '../productsSlice';

// Mock the API
jest.mock('../../services/api', () => ({
  api: {
    getProducts: jest.fn(),
    getProduct: jest.fn(),
    getProductsByCategory: jest.fn(),
    getCategories: jest.fn(),
  }
}));

import { api } from '../../services/api';

describe('productsSlice', () => {
  let store;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        products: productsReducer,
      },
    });
    jest.clearAllMocks();
  });

  describe('initial state', () => {
    it('should have correct initial state', () => {
      const state = store.getState().products;
      expect(state).toEqual({
        products: [],
        currentProduct: null,
        categories: [],
        loading: false,
        error: null,
        searchTerm: '',
        selectedCategory: 'all',
        sortBy: 'default'
      });
    });
  });

  describe('reducers', () => {
    it('should set search term', () => {
      store.dispatch(setSearchTerm('test search'));
      const state = store.getState().products;
      expect(state.searchTerm).toBe('test search');
    });

    it('should set selected category', () => {
      store.dispatch(setSelectedCategory('electronics'));
      const state = store.getState().products;
      expect(state.selectedCategory).toBe('electronics');
    });

    it('should set sort by', () => {
      store.dispatch(setSortBy('price-low'));
      const state = store.getState().products;
      expect(state.sortBy).toBe('price-low');
    });

    it('should clear current product', () => {
      // First set a current product
      store.dispatch({
        type: 'products/fetchProduct/fulfilled',
        payload: { id: 1, title: 'Test Product' }
      });
      
      store.dispatch(clearCurrentProduct());
      const state = store.getState().products;
      expect(state.currentProduct).toBeNull();
    });

    it('should clear error', () => {
      // First set an error
      store.dispatch({
        type: 'products/fetchProducts/rejected',
        payload: 'Test error'
      });
      
      store.dispatch(clearError());
      const state = store.getState().products;
      expect(state.error).toBeNull();
    });
  });

  describe('async thunks', () => {
    it('should handle fetchProducts pending', () => {
      store.dispatch(fetchProducts.pending());
      const state = store.getState().products;
      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('should handle fetchProducts fulfilled', async () => {
      const mockProducts = [
        { id: 1, title: 'Product 1' },
        { id: 2, title: 'Product 2' }
      ];
      
      api.getProducts.mockResolvedValue(mockProducts);
      
      await store.dispatch(fetchProducts());
      const state = store.getState().products;
      
      expect(state.loading).toBe(false);
      expect(state.products).toEqual(mockProducts);
      expect(state.error).toBeNull();
    });

    it('should handle fetchProducts rejected', async () => {
      const errorMessage = 'Failed to fetch products';
      api.getProducts.mockRejectedValue(new Error(errorMessage));
      
      await store.dispatch(fetchProducts());
      const state = store.getState().products;
      
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });

    it('should handle fetchProduct fulfilled', async () => {
      const mockProduct = { id: 1, title: 'Test Product' };
      api.getProduct.mockResolvedValue(mockProduct);
      
      await store.dispatch(fetchProduct(1));
      const state = store.getState().products;
      
      expect(state.loading).toBe(false);
      expect(state.currentProduct).toEqual(mockProduct);
    });

    it('should handle fetchCategories fulfilled', async () => {
      const mockCategories = ['electronics', 'clothing', 'books'];
      api.getCategories.mockResolvedValue(mockCategories);
      
      await store.dispatch(fetchCategories());
      const state = store.getState().products;
      
      expect(state.loading).toBe(false);
      expect(state.categories).toEqual(mockCategories);
    });
  });
});


