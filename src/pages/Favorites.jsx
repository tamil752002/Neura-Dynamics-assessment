import './Favourites.css';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectFavorites, removeFromFavorites, clearFavorites } from '../store/favoritesSlice';
import ProductCard from '../components/ProductCard';

const Favorites = () => {
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavorites);

  const handleRemoveFromFavorites = (productId) => {
    dispatch(removeFromFavorites(productId));
  };

  const handleClearFavorites = () => {
    dispatch(clearFavorites());
  };

  return (
    <div className="favorites-page">
      {/* Header Section */}
      <div className="favorites-header">
        <div className="header-overlay"></div>
        <div className="header-content">
          <div className="header-top">
            <div>
              <h1 className="header-title">My Favorites</h1>
              <p className="header-subtitle">
                {favorites.length === 0
                  ? 'No favorites yet'
                  : `${favorites.length} product${favorites.length !== 1 ? 's' : ''} saved`}
              </p>
            </div>
            <div>
            {favorites.length > 0 && (
              <button onClick={handleClearFavorites} className="clear-button">
                🗑️ Clear All
              </button>
            )}
            </div>
         
          </div>
        </div>
      </div>

      {/* Empty State */}
      {favorites.length === 0 ? (
        <div className="empty-state">
          <h3 className="empty-title">Your favorites list is empty</h3>
          <p className="empty-text">
            Start building your collection by adding products you love. Click the favorite button on any product to
            save it here!
          </p>
          <Link to="/" className="browse-button">
            🛍️ Browse Products →
          </Link>
        </div>
      ) : (
        <>
          {/* Stats Section */}
          <div className="favorites-stats">
            <h3 className="stats-title">
              {favorites.length} Saved Product{favorites.length !== 1 ? 's' : ''}
            </h3>
            <p className="stats-subtext">Products you've added to your favorites</p>
          </div>

          {/* Products Grid */}
          <div className="favorites-grid">
            {favorites.map((product) => (
              <div key={product.id} className="favorite-item">
                <ProductCard product={product} />
                <button
                  onClick={() => handleRemoveFromFavorites(product.id)}
                  className="remove-button"
                  aria-label="Remove from favorites"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Favorites;
