import { useState } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { store } from './store/store';
import { AuthProvider } from './context/AuthContext';
import { SearchProvider } from './context/SearchContext';
import Header from './components/Header';
import HomePage from './components/HomePage';
import CartPage from './components/CartPage';
import CategoriesPage from './components/CategoriesPage';
import ProductDetails from './components/ProductDetails';
import CheckoutPage from './components/CheckoutPage';
import OrderDetailsPage from './components/OrderDetailsPage';
import PaymentPage from './components/PaymentPage';
import ThankYouPage from './components/ThankYouPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import UserProfilePage from './components/UserProfilePage';
import OrdersPage from './components/OrdersPage';
import ProtectedRoute from './components/ProtectedRoute';
import SignupSuccess from './components/SignupSuccess';
import SearchResultsPage from './components/SearchResultsPage';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderData, setOrderData] = useState(null);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleProceedToCheckout = () => {
    // Navigate to checkout
  };

  const handleProceedToOrderDetails = (formData) => {
    setOrderData(formData);
  };

  const handleProceedToPayment = () => {
    // Navigate to payment
  };

  const handlePaymentSuccess = () => {
    // Navigate to thank you
  };

  const handleBackToHome = () => {
    setSelectedProduct(null);
    setOrderData(null);
  };

  return (
    <Provider store={store}>
      <AuthProvider>
        <SearchProvider>
                           <Router>
                   <div className="App">
                     <ScrollToTop />
                     <Header />
                     <Routes>
                <Route path="/" element={<HomePage onViewAllClick={() => {}} />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/categories" element={<CategoriesPage onProductClick={handleProductClick} />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-details" element={<OrderDetailsPage />} />
                <Route path="/payment" element={<PaymentPage onPaymentSuccess={handlePaymentSuccess} />} />
                <Route path="/thank-you" element={<ThankYouPage onBackToHome={handleBackToHome} />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/signup-success" element={<SignupSuccess />} />
                <Route path="/search" element={<SearchResultsPage />} />
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <UserProfilePage />
                  </ProtectedRoute>
                } />
                <Route path="/orders" element={
                  <ProtectedRoute>
                    <OrdersPage />
                  </ProtectedRoute>
                } />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </Router>
        </SearchProvider>
      </AuthProvider>
    </Provider>
  );
}

export default App;
