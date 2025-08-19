import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const FeaturedProducts = ({ onViewAllClick, onProductClick }) => {
  const dispatch = useDispatch();
  
  const products = [
    {
      id: 1,
      name: 'Pain Relief Tablets',
      price: 299,
      originalPrice: 399,
      discount: 25,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4hs6AXByQ34h-vsQ5UQzfAhixPmRImsSz7k8sXRkNv82s8P3AVMvDTcNldkxYHHIu7h95huoBgT1gc-JftjdC0vf33lpXhrbfmeXMKcVwwmrlPP4s602SwP_-lgZcHOVmk3S20rKNHzmOxtbrxgrxcdBfRiX1O4K7DRFt_boB6yJfBWmiKAOErTtwPoPMtheuOxldwJ986L0Md-LDXeRCqfXV21ZMku9ohrgeLScbL67E8_JCHFy4wJ5xMGrc_ETE4vFfQo6HYM2f',
      description: 'Fast-acting pain relief tablets for headaches, muscle pain, and fever.',
      category: 'Pain Relief',
      rating: 4.5,
      reviews: 128,
      stock: 50,
      features: [
        "Fast-acting relief within 30 minutes",
        "24-hour protection",
        "Non-drowsy formula",
        "Suitable for adults and children"
      ]
    },
    {
      id: 2,
      name: 'Multivitamin Supplements',
      price: 450,
      originalPrice: 550,
      discount: 18,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyrSsbjOcvcIxP85aAzdTk5pY9K4Xiko1nWWncX2oot384XWkzI29hx5bOvGvqVd28lxycB0m7W6fJkwqCDKLpvuX6e10SPJCXV5JOpOMif1OmBRlKz9rA4n553kMXkzouFjnvbfPZ2sCl2LzIlRvxGgycvlV5lodZiCR9h8lb-WEQ5LSCRLWN6PwQ9h-UPZpEFQr2XkO466rg8fWqP9E71uHi_p7gyek87KRYDLUQqvKqPijdKHb5mOmTkTZxARxdZXHBmA1RwkCB',
      description: 'Complete daily multivitamin with essential nutrients for overall health.',
      category: 'Vitamins',
      rating: 4.7,
      reviews: 89,
      stock: 35,
      features: [
        "Complete daily nutrition",
        "Enhanced immunity support",
        "Energy boost formula",
        "Easy to swallow tablets"
      ]
    },
    {
      id: 3,
      name: 'Cough Syrup',
      price: 175,
      originalPrice: 225,
      discount: 22,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFTbpPac0MItTacRkBR7vLTOCBB1J4k_ioz6c-PcH_XJQYuQa_GwKTB1xjAs08iZ13XTwufd1W10VF78dRbADb86ZGQK_dYXKLChBfQvqUyPDw9s-VS9UOzIjjgIQdTm9XoyJjb2rGBnTyLlb30YnFKGgCissIW-0AdGCwUeYm7yH4OI4Fg0moaDpWz22OgCmr-5fDWuPDEwDAFXnq_6opnVKSUzTYOOXl3oFJ2UOcEe_OrHNNY11_CIgf841pMNdnpS_sVA4N0GbP',
      description: 'Effective cough syrup for dry and wet cough relief.',
      category: 'Cough & Cold',
      rating: 4.3,
      reviews: 156,
      stock: 42,
      features: [
        "Relieves both dry and wet cough",
        "Long-lasting relief",
        "Pleasant taste",
        "Safe for children above 6 years"
      ]
    },
    {
      id: 4,
      name: 'Allergy Relief',
      price: 320,
      originalPrice: 380,
      discount: 16,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSLWW2S3g5NQTYYnQC2r53DbSX1z1BerKlBXNr0rYTHDc0KBxaFOJlqQouCOuvrL54g6IWA7WtRTlnrfpLGIsyykCRi9rp9w5QWL5xLv7mQ72GS0xMw54jexehyksBBDiiBCfADQDnaJEu_bmovYEPevFaJHOj34ih38wBCDnNg7hwiAVtZ6XcxFw9IOSugM4gDMGU6dEkTzUhC8eFUBJcBbsMWP9mHA-jYCrwJgUPzKI5ru-qiQtLpsI90vYqfM0Bw_ZsbVVlGqbS',
      description: 'Advanced allergy relief medication for seasonal and year-round allergies.',
      category: 'Allergy',
      rating: 4.6,
      reviews: 203,
      stock: 28,
      features: [
        "24-hour allergy relief",
        "Non-drowsy formula",
        "Works on multiple allergy symptoms",
        "Suitable for adults and children"
      ]
    }
  ];

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  const handleProductClick = (product) => {
    if (onProductClick) {
      onProductClick(product);
    }
  };

  return (
    <section className="py-16">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-bold">Featured Products</h2>
        <button 
          onClick={onViewAllClick}
          className="text-primary hover:text-blue-600 font-medium text-sm flex items-center gap-2"
        >
          View All
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="card p-0 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
            onClick={() => handleProductClick(product)}
          >
            <div className="relative">
              <img 
                alt={product.name} 
                className="h-48 w-full object-cover" 
                src={product.image}
              />
              {product.discount && (
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {product.discount}% OFF
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 line-clamp-2 mb-3">{product.description}</p>
              <div className="flex items-center gap-2 mb-3">
                <span className="font-bold text-lg text-primary">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
                )}
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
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
                  <span className="text-xs text-gray-500">({product.rating})</span>
                </div>
                <button 
                  className="button_primary text-sm"
                  onClick={(e) => handleAddToCart(e, product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;

