import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useSearch } from '../context/SearchContext';
import { addToCart } from '../store/cartSlice';

const SearchDropdown = () => {
  const { searchQuery, searchResults, isSearchOpen, setIsSearchOpen, clearSearch } = useSearch();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setIsSearchOpen]);

  // Close dropdown on escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [setIsSearchOpen]);

  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`);
    setIsSearchOpen(false);
    clearSearch();
  };

  const handleViewAllResults = () => {
    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    setIsSearchOpen(false);
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    // Show a quick success message
    const button = e.target;
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.classList.add('bg-green-500');
    
    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove('bg-green-500');
    }, 1000);
  };

  if (!isSearchOpen || !searchQuery.trim()) return null;

  return (
    <div 
      ref={dropdownRef}
      className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 max-h-96 overflow-y-auto z-50"
    >
      {/* Search Results Header */}
      <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-700">
            {searchResults.length > 0 
              ? `Found ${searchResults.length} product${searchResults.length === 1 ? '' : 's'}`
              : 'No products found'
            }
          </h3>
          <button
            onClick={clearSearch}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Search Results */}
      <div className="p-2">
        {searchResults.length > 0 ? (
          <div className="space-y-2">
            {searchResults.map((product) => (
              <div
                key={product.id}
                className="group flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => handleProductClick(product)}
              >
                {/* Product Image */}
                <div className="flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 truncate group-hover:text-primary transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-xs text-gray-500 truncate">
                    {product.category}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-semibold text-primary">
                      ₹{product.price}
                    </span>
                    {product.discount > 0 && (
                      <span className="text-xs text-gray-400 line-through">
                        ₹{product.originalPrice}
                      </span>
                    )}
                    {product.discount > 0 && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                        {product.discount}% OFF
                      </span>
                    )}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex-shrink-0 flex items-center gap-2">
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="px-3 py-1.5 text-xs font-medium text-white bg-primary hover:bg-blue-600 rounded-lg transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* No Results Found */
          <div className="text-center py-8">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-gray-500 mb-4">
              We couldn't find any products matching "{searchQuery}"
            </p>
            <div className="text-sm text-gray-400">
              <p>Try searching for:</p>
              <div className="mt-2 space-y-1">
                <p>• Medicine names (e.g., "Paracetamol", "Vitamin C")</p>
                <p>• Health categories (e.g., "Pain Relief", "Immunity")</p>
                <p>• Symptoms (e.g., "headache", "allergy")</p>
                <p>• Ingredients (e.g., "Omega-3", "Probiotics")</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Search Footer */}
      {searchResults.length > 0 && (
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-100 px-4 py-3">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>Press Enter to see all results</span>
            <button
              onClick={handleViewAllResults}
              className="text-primary hover:text-blue-600 font-medium transition-colors"
            >
              View All Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchDropdown;
