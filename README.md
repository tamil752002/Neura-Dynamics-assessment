# Product Dashboard

A modern, responsive product dashboard built with React, Redux Toolkit, and Tailwind CSS. This application demonstrates proficiency in building modern frontend applications with state management, API integration, and comprehensive testing.

## Features

- **Product Listing**: Display products in a responsive grid layout
- **Search & Filter**: Search by title (with debouncing), filter by category, and sort by price
- **Product Details**: Complete product information with rating and description
- **Favorites Management**: Add/remove products from favorites with persistent state
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Comprehensive Testing**: Unit tests for Redux slices and components, integration tests for end-to-end behavior

## Tech Stack

- **React 19** - Modern React with functional components and hooks
- **Redux Toolkit** - State management with RTK Query and slices
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vitest** - Fast unit testing framework
- **Testing Library** - React component testing utilities
- **Fake Store API** - Product data source

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx      # Main layout with navigation
│   ├── ProductCard.jsx # Product card component
│   └── SearchAndFilter.jsx # Search and filter controls
├── pages/              # Page components
│   ├── ProductListing.jsx
│   ├── ProductDetail.jsx
│   └── Favorites.jsx
├── store/              # Redux store configuration
│   ├── index.js        # Store setup
│   ├── productsSlice.js # Products state management
│   ├── favoritesSlice.js # Favorites state management
│   └── selectors.js    # Memoized selectors
├── services/           # API services
│   └── api.js          # Fake Store API integration
├── hooks/              # Custom hooks
│   └── useDebounce.js  # Debounce hook for search
├── test/               # Test setup
│   └── setup.js        # Test configuration
└── __tests__/          # Test files
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vite-project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Run ESLint

## Features Overview

### Product Listing Page
- Responsive grid layout displaying product cards
- Real-time search with debouncing (300ms delay)
- Category filtering (electronics, clothing, books, etc.)
- Price and title sorting options
- Loading states and error handling

### Product Detail Page
- Complete product information display
- High-quality product images
- Star ratings and review counts
- Add/remove from favorites functionality
- Responsive design for all screen sizes

### Favorites Page
- View all favorited products
- Remove individual favorites
- Clear all favorites option
- Empty state with call-to-action

### State Management
- **Products Slice**: Manages product data, search, filters, and sorting
- **Favorites Slice**: Handles favorite products with add/remove/toggle actions
- **Selectors**: Memoized selectors for efficient re-renders
- **Async Thunks**: Clean API integration with loading and error states

## Testing

The application includes comprehensive testing coverage:

### Unit Tests
- Redux slice reducers and actions
- Component rendering and user interactions
- Custom hooks functionality
- Selector functions

### Integration Tests
- End-to-end user workflows
- Search and filter functionality
- Navigation between pages
- Favorites management

### Running Tests
```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## API Integration

The application integrates with the [Fake Store API](https://fakestoreapi.com) to fetch:
- All products
- Individual product details
- Products by category
- Available categories

## Responsive Design

Built with a mobile-first approach using Tailwind CSS:
- **Mobile**: Single column layout
- **Tablet**: 2-column grid
- **Desktop**: 3-4 column grid
- **Large screens**: 4+ column grid

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Screen reader friendly
- High contrast color scheme

## Performance Optimizations

- Memoized selectors to prevent unnecessary re-renders
- Debounced search to reduce API calls
- Lazy loading for images
- Efficient state updates with Redux Toolkit

## Deployment

The application can be deployed to any static hosting service:

### Vercel
```bash
npm run build
# Deploy the dist folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy the dist folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Push the dist folder to gh-pages branch
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please open an issue in the repository.