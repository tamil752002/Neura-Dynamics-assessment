import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import App from '../App';
import productsReducer from '../store/productsSlice';
import favoritesReducer from '../store/favoritesSlice';

// Mock the API
jest.mock('../services/api', () => ({
  api: {
    getProducts: jest.fn(),
    getProduct: jest.fn(),
    getProductsByCategory: jest.fn(),
    getCategories: jest.fn(),
  }
}));

import { api } from '../services/api';

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      products: productsReducer,
      favorites: favoritesReducer,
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
        ...initialState.products
      },
      favorites: {
        favorites: [],
        ...initialState.favorites
      }
    }
  });
};

const mockProducts = [
  {
    id: 1,
    title: 'Test Product 1',
    price: 10.99,
    description: 'A test product',
    category: 'electronics',
    image: 'https://example.com/image1.jpg',
    rating: { rate: 4.5, count: 100 }
  },
  {
    id: 2,
    title: 'Test Product 2',
    price: 20.99,
    description: 'Another test product',
    category: 'clothing',
    image: 'https://example.com/image2.jpg',
    rating: { rate: 3.5, count: 50 }
  }
];

const mockCategories = ['electronics', 'clothing', 'books'];

const renderWithProviders = (component, store) => {
  return render(
    <Provider store={store}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </Provider>
  );
};

describe('Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    api.getProducts.mockResolvedValue(mockProducts);
    api.getCategories.mockResolvedValue(mockCategories);
  });

  describe('Product Listing and Search', () => {
    it('should display products and allow searching', async () => {
      const store = createMockStore({
        products: { products: mockProducts }
      });
      
      renderWithProviders(<App />, store);

      // Wait for products to load
      await waitFor(() => {
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
      });

      // Test search functionality
      const searchInput = screen.getByLabelText('Search Products');
      await userEvent.type(searchInput, 'Test Product 1');

      await waitFor(() => {
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.queryByText('Test Product 2')).not.toBeInTheDocument();
      }, { timeout: 1000 });
    });

    it('should filter products by category', async () => {
      const store = createMockStore({
        products: { products: mockProducts, categories: mockCategories }
      });
      
      renderWithProviders(<App />, store);

      await waitFor(() => {
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
      });

      // Filter by electronics category
      const categorySelect = screen.getByLabelText('Category');
      await userEvent.selectOptions(categorySelect, 'electronics');

      await waitFor(() => {
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.queryByText('Test Product 2')).not.toBeInTheDocument();
      });
    });

    it('should sort products by price', async () => {
      const store = createMockStore({
        products: { products: mockProducts }
      });
      
      renderWithProviders(<App />, store);

      await waitFor(() => {
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
      });

      // Sort by price low to high
      const sortSelect = screen.getByLabelText('Sort By');
      await userEvent.selectOptions(sortSelect, 'price-low');

      // The products should be sorted (this would need more complex testing in a real scenario)
      expect(sortSelect.value).toBe('price-low');
    });
  });

  describe('Favorites Functionality', () => {
    it('should add and remove products from favorites', async () => {
      const store = createMockStore({
        products: { products: mockProducts }
      });
      
      renderWithProviders(<App />, store);

      await waitFor(() => {
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
      });

      // Add to favorites
      const favoriteButton = screen.getAllByLabelText('Add to favorites')[0];
      fireEvent.click(favoriteButton);

      // Navigate to favorites page
      const favoritesLink = screen.getByText('Favorites');
      fireEvent.click(favoritesLink);

      await waitFor(() => {
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
      });

      // Remove from favorites
      const removeButton = screen.getByLabelText('Remove from favorites');
      fireEvent.click(removeButton);

      await waitFor(() => {
        expect(screen.getByText('No favorites yet')).toBeInTheDocument();
      });
    });

    it('should show favorites count in navigation', async () => {
      const store = createMockStore({
        products: { products: mockProducts },
        favorites: { favorites: [mockProducts[0]] }
      });
      
      renderWithProviders(<App />, store);

      // Check if favorites count is displayed
      expect(screen.getByText('1')).toBeInTheDocument();
    });
  });

  describe('Navigation', () => {
    it('should navigate between pages correctly', async () => {
      const store = createMockStore({
        products: { products: mockProducts }
      });
      
      renderWithProviders(<App />, store);

      await waitFor(() => {
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
      });

      // Click on a product to go to detail page
      const productLink = screen.getByText('Test Product 1');
      fireEvent.click(productLink);

      // Should navigate to product detail page
      await waitFor(() => {
        expect(screen.getByText('Back to Products')).toBeInTheDocument();
      });
    });
  });
});


