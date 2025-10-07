import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/favoritesSlice';
import { selectIsFavorite } from '../store/favoritesSlice';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const isFavorite = useSelector(state => selectIsFavorite(state, product.id));
 console.log(product,"product")
  const handleToggleFavorite = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    console.log('Toggling favorite for product:', product.id, 'Current favorite status:', isFavorite);
    dispatch(toggleFavorite(product));
  };

  return (
    <div className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-card-link"
      >
        <div className="product-image-container">
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
            loading="lazy"
          />
          
          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleToggleFavorite();
            }}
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <svg
              className="favorite-icon"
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
            {product.category}
          </span>
        </div>
  
        {/* Product Info */}
        <div className="product-info">
          <h3 className="product-title">
            {product.title}
          </h3>
  
          {/* Rating */}
          <div className="rating-container">
            <div className="stars-container">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`star-icon ${
                    i < Math.floor(product.rating?.rate || 0)
                      ? 'filled'
                      : 'empty'
                  }`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="rating-count">
              ({product.rating?.count || 0})
            </span>
          </div>
  
          {/* Price and Add to Cart */}
          <div className="price-container">
            <span className="product-price">
              ${product.price}
            </span>
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="add-to-cart-btn"
            >
              Add
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
