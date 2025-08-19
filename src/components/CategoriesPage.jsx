import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart } from '../store/cartSlice';

const CategoriesPage = ({ onProductClick }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [showAddToCartSuccess, setShowAddToCartSuccess] = useState(false);
  const [addedProductName, setAddedProductName] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  // Use static data for now since JSON server is not working
  useEffect(() => {
    const staticProducts = [
      {
        id: 1,
        name: "Paracetamol 500mg",
        price: 45,
        originalPrice: 60,
        discount: 25,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
        description: "Fast-acting pain relief tablets for headaches, muscle pain, and fever.",
        category: "Pain Relief",
        rating: 4.5,
        reviews: 128,
        stock: 50,
        features: ["Fast-acting relief", "24-hour protection", "Non-drowsy formula", "Suitable for adults and children"]
      },
      {
        id: 2,
        name: "Vitamin D3 1000IU",
        price: 299,
        originalPrice: 399,
        discount: 25,
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
        description: "Essential vitamin for bone health and immune system support.",
        category: "Vitamins",
        rating: 4.7,
        reviews: 89,
        stock: 35,
        features: ["Bone health support", "Immune system boost", "Easy to swallow", "Daily supplement"]
      },
      {
        id: 3,
        name: "Cetirizine 10mg",
        price: 89,
        originalPrice: 120,
        discount: 26,
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
        description: "Effective allergy relief medication for seasonal allergies.",
        category: "Allergy",
        rating: 4.3,
        reviews: 156,
        stock: 42,
        features: ["24-hour relief", "Non-drowsy", "Works on multiple symptoms", "Safe for daily use"]
      },
      {
        id: 4,
        name: "Omega-3 Fish Oil",
        price: 450,
        originalPrice: 550,
        discount: 18,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
        description: "Heart health supplement with essential fatty acids.",
        category: "Heart Health",
        rating: 4.6,
        reviews: 203,
        stock: 28,
        features: ["Heart health support", "Brain function", "Anti-inflammatory", "Pure fish oil"]
      },
      {
        id: 5,
        name: "Probiotics 10 Billion CFU",
        price: 399,
        originalPrice: 499,
        discount: 20,
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
        description: "Gut health supplement for digestive wellness.",
        category: "Digestive Health",
        rating: 4.4,
        reviews: 167,
        stock: 45,
        features: ["Gut health", "Digestive support", "Immune boost", "10 billion CFU"]
      },
      {
        id: 6,
        name: "Calcium + Vitamin D",
        price: 280,
        originalPrice: 350,
        discount: 20,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
        description: "Bone strength formula with essential minerals.",
        category: "Bone Health",
        rating: 4.5,
        reviews: 134,
        stock: 38,
        features: ["Bone strength", "Calcium absorption", "Vitamin D", "Easy absorption"]
      },
      {
        id: 7,
        name: "Iron + Folic Acid",
        price: 120,
        originalPrice: 150,
        discount: 20,
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
        description: "Energy and blood health supplement.",
        category: "Energy",
        rating: 4.2,
        reviews: 98,
        stock: 52,
        features: ["Energy boost", "Blood health", "Folic acid", "Iron supplement"]
      },
      {
        id: 8,
        name: "Melatonin 3mg",
        price: 180,
        originalPrice: 220,
        discount: 18,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
        description: "Natural sleep aid for better sleep quality.",
        category: "Sleep & Relaxation",
        rating: 4.1,
        reviews: 76,
        stock: 30,
        features: ["Natural sleep aid", "Non-habit forming", "Fast-acting", "Improves sleep quality"]
      },
      {
        id: 9,
        name: "Glucosamine + Chondroitin",
        price: 550,
        originalPrice: 650,
        discount: 15,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
        description: "Joint health supplement for mobility and flexibility.",
        category: "Joint Health",
        rating: 4.3,
        reviews: 92,
        stock: 25,
        features: ["Joint support", "Mobility improvement", "Cartilage health", "Anti-inflammatory"]
      },
      {
        id: 10,
        name: "Biotin 5000mcg",
        price: 220,
        originalPrice: 280,
        discount: 21,
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
        description: "Hair, skin, and nail health supplement.",
        category: "Beauty & Wellness",
        rating: 4.6,
        reviews: 145,
        stock: 40,
        features: ["Hair growth", "Skin health", "Nail strength", "Natural beauty"]
      }
    ];
    
    setProducts(staticProducts);
    setLoading(false);
  }, []);

  const filterOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'Pain Relief', label: 'Pain Relief' },
    { value: 'Vitamins', label: 'Vitamins' },
    { value: 'Allergy', label: 'Allergy' },
    { value: 'Heart Health', label: 'Heart Health' },
    { value: 'Digestive Health', label: 'Digestive Health' },
    { value: 'Bone Health', label: 'Bone Health' },
    { value: 'Energy', label: 'Energy' },
    { value: 'Immunity', label: 'Immunity' },
    { value: 'Sleep & Relaxation', label: 'Sleep & Relaxation' },
    { value: 'Joint Health', label: 'Joint Health' },
    { value: 'Beauty & Wellness', label: 'Beauty & Wellness' },
    { value: 'Eye Health', label: 'Eye Health' },
    { value: 'Stress Relief', label: 'Stress Relief' },
    { value: 'Anti-inflammatory', label: 'Anti-inflammatory' },
    { value: 'Brain Health', label: 'Brain Health' },
    { value: "Men's Health", label: "Men's Health" },
    { value: "Women's Health", label: "Women's Health" },
    { value: 'Weight Management', label: 'Weight Management' },
    { value: 'Liver Health', label: 'Liver Health' },
    { value: 'Mental Health', label: 'Mental Health' },
    { value: 'Nerve Health', label: 'Nerve Health' },
    { value: 'Sports Nutrition', label: 'Sports Nutrition' },
    { value: 'Superfoods', label: 'Superfoods' },
    { value: 'Anti-aging', label: 'Anti-aging' }
  ];

  const sortOptions = [
    { value: 'name', label: 'A-Z' },
    { value: 'name-desc', label: 'Z-A' },
    { value: 'price', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest First' }
  ];

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation(); // Prevent clicking on the product card
    dispatch(addToCart(product));
    setAddedProductName(product.name);
    setShowAddToCartSuccess(true);
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowAddToCartSuccess(false);
    }, 3000);
  };

  // Filter and sort products
  const filteredAndSortedProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = selectedFilter === 'all' || product.category === selectedFilter;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'price':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return b.id - a.id;
        default:
          return 0;
      }
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Medical-themed background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                             <button
                 onClick={() => navigate('/')}
                 className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
               >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Home
              </button>
              <h1 className="text-lg font-semibold text-gray-900 dark:text-white">All Products</h1>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleDarkMode}
                  className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  {isDarkMode ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </svg>
                  )}
                </button>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Success Notification */}
        {showAddToCartSuccess && (
          <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>{addedProductName} added to cart!</span>
            <button
              onClick={() => setShowAddToCartSuccess(false)}
              className="ml-2 hover:bg-green-600 rounded-full p-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filter Sidebar - Desktop */}
            <div className="hidden lg:block">
              <div className="lg:sticky lg:top-24">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700 p-6">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Filters</h2>
                  
                  {/* Category Filter */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Categories</h3>
                    <div className="space-y-2">
                      {filterOptions.map((option) => (
                        <label key={option.value} className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name="category"
                            value={option.value}
                            checked={selectedFilter === option.value}
                            onChange={(e) => setSelectedFilter(e.target.value)}
                            className="w-4 h-4 text-primary focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Search and Sort */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700 p-6 mb-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Search */}
                  <div className="flex-1">
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                  
                  {/* Sort */}
                  <div className="sm:w-48">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Mobile Filter Overlay */}
              {showFilters && (
                <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50">
                  <div className="absolute right-0 top-0 h-full w-80 bg-white dark:bg-gray-800 shadow-lg p-6 overflow-y-auto">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-bold text-gray-900 dark:text-white">Filters</h2>
                      <button
                        onClick={() => setShowFilters(false)}
                        className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Categories</h3>
                        <div className="space-y-2">
                          {filterOptions.map((option) => (
                            <label key={option.value} className="flex items-center cursor-pointer">
                              <input
                                type="radio"
                                name="category"
                                value={option.value}
                                checked={selectedFilter === option.value}
                                onChange={(e) => setSelectedFilter(e.target.value)}
                                className="w-4 h-4 text-primary focus:ring-blue-500"
                              />
                              <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{option.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

                             {/* Products Grid */}
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                                 {filteredAndSortedProducts.map((product) => (
                   <div key={product.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700 p-4 hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                    <div className="relative">
                      <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg mb-4 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-2 right-2 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <svg className={`w-5 h-5 ${wishlist.includes(product.id) ? 'text-red-500 fill-current' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>

                      {/* Discount Badge */}
                      {product.discount && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                          {product.discount}% OFF
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{product.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{product.description}</p>
                      
                      <div className="flex items-center gap-2 mb-3">
                        <span className="font-bold text-lg text-primary">₹{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">({product.rating})</span>
                      </div>

                      <button
                        onClick={(e) => handleAddToCart(e, product)}
                        className="w-full bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Empty State */}
              {filteredAndSortedProducts.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No products found</h3>
                  <p className="text-gray-600 dark:text-gray-400">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;