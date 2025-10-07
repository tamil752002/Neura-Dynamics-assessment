import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import ProductCard from '../ProductCard';
import favoritesReducer from '../../store/favoritesSlice';

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      favorites: favoritesReducer,
    },
    preloadedState: {
      favorites: {
        favorites: [],
        ...initialState
      }
    }
  });
};

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 10.99,
  description: 'A test product description',
  category: 'electronics',
  image: 'https://example.com/image.jpg',
  rating: {
    rate: 4.5,
    count: 100
  }
};

const renderWithProviders = (component, store) => {
  return render(
    <Provider store={store}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </Provider>
  );
};

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    const store = createMockStore();
    renderWithProviders(<ProductCard product={mockProduct} />, store);

    expect(screen.getByText(mockProduct.title)).toBeInTheDocument();
    expect(screen.getByText(`$${mockProduct.price}`)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.description)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.category)).toBeInTheDocument();
  });

  it('renders product image with correct alt text', () => {
    const store = createMockStore();
    renderWithProviders(<ProductCard product={mockProduct} />, store);

    const image = screen.getByAltText(mockProduct.title);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', mockProduct.image);
  });

  it('renders rating stars correctly', () => {
    const store = createMockStore();
    renderWithProviders(<ProductCard product={mockProduct} />, store);

    // Check for rating count
    expect(screen.getByText(`(${mockProduct.rating.count})`)).toBeInTheDocument();
  });

  it('toggles favorite status when heart button is clicked', () => {
    const store = createMockStore();
    renderWithProviders(<ProductCard product={mockProduct} />, store);

    const favoriteButton = screen.getByLabelText('Add to favorites');
    expect(favoriteButton).toBeInTheDocument();

    // Click to add to favorites
    fireEvent.click(favoriteButton);
    
    // The button should now show "Remove from favorites"
    expect(screen.getByLabelText('Remove from favorites')).toBeInTheDocument();
  });

  it('shows correct favorite button state when product is already favorited', () => {
    const store = createMockStore({
      favorites: [mockProduct]
    });
    renderWithProviders(<ProductCard product={mockProduct} />, store);

    expect(screen.getByLabelText('Remove from favorites')).toBeInTheDocument();
  });

  it('links to product detail page', () => {
    const store = createMockStore();
    renderWithProviders(<ProductCard product={mockProduct} />, store);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', `/product/${mockProduct.id}`);
  });
});


