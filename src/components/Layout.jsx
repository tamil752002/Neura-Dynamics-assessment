import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectFavoritesCount } from '../store/favoritesSlice';
import './Layout.css';
import { fetchCategories1 } from '../store/productsSlice';
import { useEffect } from 'react';
const Layout = ({ children }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const favoritesCount = useSelector(selectFavoritesCount);

  useEffect(() => {
    dispatch(fetchCategories1());
    /*  */
/*   
 */  }, []);
  return (
    <div className="layout-container">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="header-content">
            <div className="logo-section">
              {/* <div className="logo-icon">
              </div> */}
              <Link to="/" className="logo-text">
                Product Dashboard
              </Link>
            </div>

            <nav className="navigation">
              <Link
                to="/"
                className={`nav-link nav-link-products ${location.pathname === '/' ? 'active' : ''}`}
              >
                <span className="nav-link-content">
                  <svg className="nav-link-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <span className="nav-link-text">Products</span>
                </span>
              </Link>
              <Link
                to="/favorites"
                className={`nav-link nav-link-favorites ${location.pathname === '/favorites' ? 'active' : ''}`}
                title="Favorites"
              >
                <span className="nav-link-content">
                  <svg className="nav-link-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </span>
                {favoritesCount > 0 && (
                  <span className="favorites-badge">
                    {favoritesCount}
                  </span>
                )}
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="fade-in">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
