import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Hero = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  return (
    <section 
      className="bg-cover bg-center rounded-2xl min-h-[300px] sm:min-h-[400px] lg:min-h-[480px] flex flex-col items-center justify-center text-center text-white p-4 sm:p-6 lg:p-8" 
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.5)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAM0CDOm1oc3iPXaYBIqQmclrnxDnGuCz6Wmklx4PjBW0lt6QgpLEIALQecC3mKKV19CE8qdeZiyTZS8d8TgnFokaCOgIeCHFQZi7kPlhonL1neYo4EYp5PHJ3GjSqqL0nqs4wGf5RIbDKiGWukdzMbRHDGkDG_gQPE-yf3K062YymW__JIMyHiDd55OYeljWTw88K7BCAWwIFIPjRvdlJ7CGaumr8_ufEyeSRt9CJrFW2cdVIPbx66bzOZVkf0suhGCtri4ZP1MzLn")`
      }}
    >
      <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold tracking-tight px-4">
        Order Medicines Instantly. <br className="hidden sm:block"/>From Anywhere.
      </h1>
      <p className="mt-4 text-base sm:text-lg lg:text-xl max-w-2xl px-4">
        Upload your prescription or browse over 10,000+ health products.
      </p>
      <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4 w-full sm:w-auto">
        {isAuthenticated ? (
          <>
            <button 
              onClick={() => navigate('/categories')}
              className="button_primary px-6 sm:px-8 py-2.5 sm:py-3 text-base sm:text-lg w-full sm:w-auto"
            >
              Browse Products
            </button>
            <button 
              onClick={() => navigate('/profile')}
              className="button_secondary px-6 sm:px-8 py-2.5 sm:py-3 text-base sm:text-lg bg-white hover:bg-gray-100 text-primary w-full sm:w-auto"
            >
              View Profile
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={() => navigate('/signup')}
              className="button_primary px-6 sm:px-8 py-2.5 sm:py-3 text-base sm:text-lg w-full sm:w-auto"
            >
              Get Started
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="button_secondary px-6 sm:px-8 py-2.5 sm:py-3 text-base sm:text-lg bg-white hover:bg-gray-100 text-primary w-full sm:w-auto"
            >
              Sign In
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default Hero;
