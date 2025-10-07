import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct, clearCurrentProduct } from '../store/productsSlice';
import { toggleFavorite } from '../store/favoritesSlice';
import { selectIsFavorite } from '../store/favoritesSlice';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { currentProduct, loading, error } = useSelector(state => ({
    currentProduct: state.products.currentProduct,
    loading: state.products.loading,
    error: state.products.error
  }));
  console.log(currentProduct,"currentProduct")
  const isFavorite = useSelector(state => selectIsFavorite(state, parseInt(id)));

  useEffect(() => {
    if (id) {
      dispatch(fetchProduct(id));
    }
    
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [id, dispatch]);

  const handleToggleFavorite = () => {
    if (currentProduct) {
      dispatch(toggleFavorite(currentProduct));
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div>
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !currentProduct) {
    return (
      <div className="error-container">
        <div className="error-icon">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="error-title">
          {error || 'Product not found'}
        </h2>
        <p className="error-message">
          We couldn't find the product you're looking for.
        </p>
        <button
          onClick={handleGoBack}
          className="error-button"
        >
          Go Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      {/* Back Button */}
      <button
        onClick={handleGoBack}
        className="back-button"
      >
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Products
      </button>

      {/* Main Product Card */}
      <div className="product-card">
        <div className="product-grid">
          {/* Product Image Section */}
          <div className="image-section">
            <div className="image-container">
              <img
                src={currentProduct.image}
                alt={currentProduct.title}
                className="product-image"
              />
              
              {/* Favorite Button */}
              <button
                onClick={handleToggleFavorite}
                className={`favorite-button ${isFavorite ? 'active' : ''}`}
              >
                <svg
                  fill={isFavorite ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth={isFavorite ? 0 : 2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                  />
                </svg>
              </button>

              {/* Category Badge */}
              <span className="category-badge">
                {currentProduct.category}
              </span>
            </div>
          </div>

          {/* Product Info Section */}
          <div className="info-section">
            <div className="info-content">
              {/* Title and Price */}
              <div className="title-price-section">
                <h1>
                  {currentProduct.title}
                </h1>
                <div className="price-container">
                  <span className="price">
                    ${currentProduct.price}
                  </span>
                </div>
              </div>

              {/* Rating */}
              <div className="rating-section">
                <div className="stars-container">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`star-icon ${
                        i < Math.floor(currentProduct.rating?.rate || 0)
                          ? 'filled'
                          : 'empty'
                      }`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div>
                  <span className="rating-text">
                    {currentProduct.rating?.rate}
                  </span>
                  <span className="review-count">
                    ({currentProduct.rating?.count} reviews)
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="description-section">
                <h3>Product Description</h3>
                <p className="description-text">
                  {currentProduct.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="actions-section">
                <button
                  onClick={handleToggleFavorite}
                  className={`action-button favorite-button-large ${isFavorite ? 'active' : ''}`}
                >
                  <svg
                    fill={isFavorite ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth={isFavorite ? 0 : 2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                    />
                  </svg>
                  {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
                
                <button className="action-button add-to-cart-button">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

