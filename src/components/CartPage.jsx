import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeFromCart, updateQuantity } from '../store/cartSlice';

const CartPage = () => {
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);

  const recommendedProducts = [
    {
      id: 5,
      name: 'Vitamin C Supplements',
      price: 180,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4hs6AXByQ34h-vsQ5UQzfAhixPmRImsSz7k8sXRkNv82s8P3AVMvDTcNldkxYHHIu7h95huoBgT1gc-JftjdC0vf33lpXhrbfmeXMKcVwwmrlPP4s602SwP_-lgZcHOVmk3S20rKNHzmOxtbrxgrxcdBfRiX1O4K7DRFt_boB6yJfBWmiKAOErTtwPoPMtheuOxldwJ986L0Md-LDXeRCqfXV21ZMku9ohrgeLScbL67E8_JCHFy4wJ5xMGrc_ETE4vFfQo6HYM2f'
    },
    {
      id: 6,
      name: 'Digestive Health',
      price: 220,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyrSsbjOcvcIxP85aAzdTk5pY9K4Xiko1nWWncX2oot384XWkzI29hx5bOvGvqVd28lxycB0m7W6fJkwqCDKLpvuX6e10SPJCXV5JOpOMif1OmBRlKz9rA4n553kMXkzouFjnvbfPZ2sCl2LzIlRvxGgycvlV5lodZiCR9h8lb-WEQ5LSCRLWN6PwQ9h-UPZpEFQr2XkO466rg8fWqP9E71uHi_p7gyek87KRYDLUQqvKqPijdKHb5mOmTkTZxARxdZXHBmA1RwkCB'
    },
    {
      id: 7,
      name: 'Sleep Aid Tablets',
      price: 280,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFTbpPac0MItTacRkBR7vLTOCBB1J4k_ioz6c-PcH_XJQYuQa_GwKTB1xjAs08iZ13XTwufd1W10VF78dRbADb86ZGQK_dYXKLChBfQvqUyPDw9s-VS9UOzIjjgIQdTm9XoyJjb2rGBnTyLlb30YnFKGgCissIW-0AdGCwUeYm7yH4OI4Fg0moaDpWz22OgCmr-5fDWuPDEwDAFXnq_6opnVKSUzTYOOXl3oFJ2UOcEe_OrHNNY11_CIgf841pMNdnpS_sVA4N0GbP'
    },
    {
      id: 8,
      name: 'Joint Health Supplements',
      price: 350,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSLWW2S3g5NQTYYnQC2r53DbSX1z1BerKlBXNr0rYTHDc0KBxaFOJlqQouCOuvrL54g6IWA7WtRTlnrfpLGIsyykCRi9rp9w5QWL5xLv7mQ72GS0xMw54jexehyksBBDiiBCfADQDnaJEu_bmovYEPevFaJHOj34ih38wBCDnNg7hwiAVtZ6XcxFw9IOSugM4gDMGU6dEkTzUhC8eFUBJcBbsMWP9mHA-jYCrwJgUPzKI5ru-qiQtLpsI90vYqfM0Bw_ZsbVVlGqbS'
    },
    {
      id: 9,
      name: 'Eye Health Vitamins',
      price: 190,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4hs6AXByQ34h-vsQ5UQzfAhixPmRImsSz7k8sXRkNv82s8P3AVMvDTcNldkxYHHIu7h95huoBgT1gc-JftjdC0vf33lpXhrbfmeXMKcVwwmrlPP4s602SwP_-lgZcHOVmk3S20rKNHzmOxtbrxgrxcdBfRiX1O4K7DRFt_boB6yJfBWmiKAOErTtwPoPMtheuOxldwJ986L0Md-LDXeRCqfXV21ZMku9ohrgeLScbL67E8_JCHFy4wJ5xMGrc_ETE4vFfQo6HYM2f'
    }
  ];

  const deliveryCharges = total > 500 ? 0 : 50;
  const finalTotal = total + deliveryCharges;

  const handleQuantityChange = (id, newQuantity) => {
    dispatch(updateQuantity({ id, quantity: newQuantity }));
  };

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  if (items.length === 0) {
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
                  Back to Shopping
                </button>
                <h1 className="text-lg font-semibold text-gray-900">Shopping Cart</h1>
                <div className="w-10"></div>
              </div>
            </div>
          </div>

          {/* Empty Cart */}
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
              <p className="text-gray-600 mb-8">Looks like you haven't added any items to your cart yet.</p>
              <button
                onClick={() => navigate('/categories')}
                className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
                   Continue Shopping
                 </button>
              <h1 className="text-lg font-semibold text-gray-900">Shopping Cart ({items.length} items)</h1>
              <div className="w-10"></div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                               {/* Main Cart Section */}
                   <div className="lg:col-span-2 space-y-6">
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {/* Product Image */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 line-clamp-2">{item.name}</h3>
                      <p className="text-primary font-bold text-lg mt-1">₹{item.price}</p>
                    </div>

                    {/* Quantity, Price & Remove */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => handleQuantityChange(item.id, Math.max(1, item.quantity - 1))}
                          className="px-3 py-2 text-gray-600 hover:text-primary transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="px-4 py-2 text-lg font-semibold text-gray-900 min-w-[50px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="px-3 py-2 text-gray-600 hover:text-primary transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>

                      {/* Price and Remove */}
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <span className="font-bold text-lg text-gray-900">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                          title="Remove item"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

                               {/* Summary Sidebar */}
                   <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24">
                <div className="bg-white rounded-xl shadow-sm border p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                  
                  {/* Summary Details */}
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({items.length} items)</span>
                      <span>₹{total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery Charges</span>
                      <span className={deliveryCharges === 0 ? 'text-green-600 font-medium' : ''}>
                        {deliveryCharges === 0 ? 'FREE' : `₹${deliveryCharges}`}
                      </span>
                    </div>
                    {deliveryCharges > 0 && (
                      <div className="text-sm text-green-600 bg-green-50 p-3 rounded-lg">
                        Add ₹{(500 - total).toFixed(2)} more for FREE delivery
                      </div>
                    )}
                    <div className="border-t pt-4">
                      <div className="flex justify-between text-lg font-bold text-gray-900">
                        <span>Total</span>
                        <span>₹{finalTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Coupon Code */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Coupon Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Enter coupon code"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        Apply
                      </button>
                    </div>
                  </div>

                                           {/* Checkout Button */}
                                          <button
                   onClick={() => navigate('/checkout')}
                   className="w-full bg-primary text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                 >
                   Proceed to Checkout
                 </button>

                  {/* Security Badge */}
                  <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <span>Secure Checkout</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Products */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h2>
                                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 sm:gap-6">
              {recommendedProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition-shadow">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-primary font-bold mb-3">₹{product.price}</p>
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

export default CartPage;
