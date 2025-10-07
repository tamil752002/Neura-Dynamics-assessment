import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories1, setSearchTerm, setSelectedCategory, setSortBy } from '../store/productsSlice';
/* import { fetchCategories } from '../store/productsSlice';
 */
import { useDebounce } from '../hooks/useDebounce';
import './SearchAndFilter.css';

const SearchAndFilter = () => {
  const dispatch = useDispatch();
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearchTerm = useDebounce(searchInput, 300);

  const { categories, selectedCategory, sortBy } = useSelector(state => ({
    categories: state.products.categories,
    selectedCategory: state.products.selectedCategory,
    sortBy: state.products.sortBy
  }));

  // Update search term when debounced value changes
  useEffect(() => {
    dispatch(setSearchTerm(debouncedSearchTerm));
  }, [debouncedSearchTerm, dispatch]);

  // Fetch categories on component mount


  const handleCategoryChange = (category) => {
    dispatch(setSelectedCategory(category));
  };

  const handleSortChange = (sort) => {
    dispatch(setSortBy(sort));
  };

  return (
    <div className="search-filter-container">
      <div className="search-filter-grid">
        {/* Search Input */}
        <div className="search-filter-field">
          <label htmlFor="search" className="search-filter-label">
            Search Products
          </label>
          <div className="search-input-wrapper">
            <input
              type="text"
              id="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by title..."
              className="search-input"
            />
          </div>
        </div>


        <div className="search-filter-field">
          <label htmlFor="category" className="search-filter-label">
            Category
          </label>
          <div className="category-select-wrapper">
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Sort Options */}
        <div className="search-filter-field">
          <label htmlFor="sort" className="search-filter-label">
            Sort By
          </label>
          <div className="sort-select-wrapper">
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className="filter-select"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="title-asc">Title: A to Z</option>
              <option value="title-desc">Title: Z to A</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchAndFilter;

