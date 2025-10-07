import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import SearchAndFilter from '../SearchAndFilter';
import productsReducer from '../../store/productsSlice';

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      products: productsReducer,
    },
    preloadedState: {
      products: {
        products: [],
        currentProduct: null,
        categories: [],
        loading: false,
        error: null,
        searchTerm: '',
        selectedCategory: 'all',
        sortBy: 'default',
        ...initialState
      }
    }
  });
};

// Mock the API
jest.mock('../../services/api', () => ({
  api: {
    getCategories: jest.fn(),
  }
}));

import { api } from '../../services/api';

describe('SearchAndFilter', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders search input, category filter, and sort options', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <SearchAndFilter />
      </Provider>
    );

    expect(screen.getByLabelText('Search Products')).toBeInTheDocument();
    expect(screen.getByLabelText('Category')).toBeInTheDocument();
    expect(screen.getByLabelText('Sort By')).toBeInTheDocument();
  });

  it('updates search term when typing in search input', async () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <SearchAndFilter />
      </Provider>
    );

    const searchInput = screen.getByLabelText('Search Products');
    fireEvent.change(searchInput, { target: { value: 'test search' } });

    // Wait for debounced search term update
    await waitFor(() => {
      const state = store.getState();
      expect(state.products.searchTerm).toBe('test search');
    }, { timeout: 500 });
  });

  it('updates selected category when category is changed', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <SearchAndFilter />
      </Provider>
    );

    const categorySelect = screen.getByLabelText('Category');
    fireEvent.change(categorySelect, { target: { value: 'electronics' } });

    const state = store.getState();
    expect(state.products.selectedCategory).toBe('electronics');
  });

  it('updates sort option when sort is changed', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <SearchAndFilter />
      </Provider>
    );

    const sortSelect = screen.getByLabelText('Sort By');
    fireEvent.change(sortSelect, { target: { value: 'price-low' } });

    const state = store.getState();
    expect(state.products.sortBy).toBe('price-low');
  });

  it('fetches categories on mount', async () => {
    const mockCategories = ['electronics', 'clothing', 'books'];
    api.getCategories.mockResolvedValue(mockCategories);

    const store = createMockStore();
    render(
      <Provider store={store}>
        <SearchAndFilter />
      </Provider>
    );

    await waitFor(() => {
      expect(api.getCategories).toHaveBeenCalled();
    });
  });

  it('displays categories in dropdown', async () => {
    const mockCategories = ['electronics', 'clothing', 'books'];
    api.getCategories.mockResolvedValue(mockCategories);

    const store = createMockStore({
      categories: mockCategories
    });
    
    render(
      <Provider store={store}>
        <SearchAndFilter />
      </Provider>
    );

    const categorySelect = screen.getByLabelText('Category');
    expect(categorySelect).toBeInTheDocument();

    // Check if categories are in the dropdown
    mockCategories.forEach(category => {
      const option = screen.getByText(category.charAt(0).toUpperCase() + category.slice(1));
      expect(option).toBeInTheDocument();
    });
  });
});


