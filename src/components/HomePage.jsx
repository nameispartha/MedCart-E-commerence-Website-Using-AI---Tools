import { useNavigate } from 'react-router-dom';
import Hero from './Hero';
import HealthCategories from './HealthCategories';
import FeaturedProducts from './FeaturedProducts';
import PrescriptionUpload from './PrescriptionUpload';
import Testimonials from './Testimonials';

import UserDashboard from './UserDashboard';
// import ProjectFlow from './ProjectFlow';
import Footer from './Footer';

const HomePage = () => {
  const navigate = useNavigate();

  const handleViewAllClick = () => {
    navigate('/categories');
  };

  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="relative flex size-full min-h-screen flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <main className="main_container flex-1 py-10">
          <Hero />
          <UserDashboard />
          <HealthCategories />
          <FeaturedProducts
            onViewAllClick={handleViewAllClick}
            onProductClick={handleProductClick}
          />

          {/* <ProjectFlow /> */}
          <PrescriptionUpload />
          <Testimonials />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default HomePage;

