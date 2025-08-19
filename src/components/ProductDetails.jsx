import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { addToCart } from '../store/cartSlice';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  // Static product data (same as in CategoriesPage)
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

  // Find product by ID
  useEffect(() => {
    const foundProduct = staticProducts.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    }
    setLoading(false);
  }, [id]);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  // If no product is found, show error state
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
          <button
            onClick={() => navigate('/categories')}
            className="mt-4 text-primary hover:text-blue-700"
          >
            Back to Categories
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
  };

  const images = [
    product.image,
    product.image, // You can add more images here
    product.image,
    product.image,
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Medical-themed background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <button
                onClick={() => navigate('/categories')}
                className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </button>
              <h1 className="text-lg font-semibold text-gray-900">Product Details</h1>
              <div className="w-10"></div> {/* Spacer for centering */}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square bg-white rounded-2xl shadow-sm border overflow-hidden">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-3">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg border-2 overflow-hidden transition-all ${
                      selectedImage === index
                        ? 'border-primary shadow-md'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Product Title & Price */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl font-bold text-primary">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-gray-400 line-through">₹{product.originalPrice}</span>
                  )}
                  {product.discount && (
                    <span className="bg-green-100 text-green-800 text-sm font-medium px-2 py-1 rounded-full">
                      {product.discount}% OFF
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < 4 ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span>({product.rating || 4.5})</span>
                  <span>•</span>
                  <span>{product.reviews || 128} reviews</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
                <ul className="space-y-2">
                  {product.features?.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  )) || [
                    "Fast-acting relief",
                    "24-hour protection",
                    "Non-drowsy formula",
                    "Suitable for adults and children"
                  ].map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity Selector */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-gray-600 hover:text-primary transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="px-4 py-2 text-lg font-semibold text-gray-900 min-w-[60px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 text-gray-600 hover:text-primary transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  <span className="text-sm text-gray-500">
                    {product.stock || 50} units available
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-primary text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                >
                  Add to Cart - ₹{(product.price * quantity).toFixed(2)}
                </button>
                <button className="w-full border-2 border-primary text-primary py-4 px-6 rounded-xl font-semibold text-lg hover:bg-primary hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
                  Buy Now
                </button>
              </div>

              {/* Additional Info */}
              <div className="border-t pt-6 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">SKU:</span>
                  <span className="font-medium">{product.sku || 'MED-001'}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium">{product.category || 'Pain Relief'}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Manufacturer:</span>
                  <span className="font-medium">{product.manufacturer || 'MedPharma Ltd.'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition-shadow">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4"></div>
                  <h3 className="font-semibold text-gray-900 mb-2">Related Product {item}</h3>
                  <p className="text-primary font-bold mb-3">₹299</p>
                  <button className="w-full bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

