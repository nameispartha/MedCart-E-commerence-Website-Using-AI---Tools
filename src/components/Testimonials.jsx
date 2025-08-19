import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sophia Bennett',
      rating: 5,
      comment: '"MedCart has been a lifesaver for me. The convenience of ordering my medications from home is unmatched, and the delivery is always prompt and reliable. Highly recommend!"',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASt41NkteIFZPL_4b0GDceC2R2DjJHs3kG1GBrCDQNwSKR78YdzdOyASIlfqNNeThF2k1Llnixlx-XsXGwzs2KOFcXItu2RK7jiRIMemzglXQQcrxBv10qHkBNFlIKk79J9LtOmQfE-7V74C6QH2fuqExaENactbpWi1ly7tv-6tmayN3cQchKzBM3D-up5KL1xkX6kHsKqQrFYb37VWt9QWyXwaCyB2grglDTZZ3xidJCbFbuqBNTSDaCdWx-yml1uGR7iOYtSUlR'
    },
    {
      name: 'Ethan Carter',
      rating: 4,
      comment: '"I\'ve been using MedCart for a few months now, and I\'m impressed with their service. The app is user-friendly, and the customer support is excellent. A great option for managing your health needs."',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfa0mEJcWJsBPjMiFS9bbXh5qb3xAe3Lp0WJDQtSHUzILWWho4rghhGzZX4-R7RE2Cfdrd-MpRSvcvgOyOUBi4s00UR-N_3Fm1aNwo6Nc1HjK5bI2WkpiRfa0Ar__ePEaGunwFZ_FsQnRMCJwm0riKf9xyxfVJChfUtPLrulU1l5faSdhn5nEA7B9RhGkWsF-sLHzpFUQ_lETxLJVrGGuH-3z018IcsoelwQwKuKg6n76CfGGgdt7JwOtPHsQZLzaG9LXcKPY84ZDU'
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg 
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-warning' : 'text-gray-300'}`} 
        fill="currentColor" 
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
      </svg>
    ));
  };

  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="card">
            <div className="flex items-start">
              <img 
                alt={testimonial.name} 
                className="h-14 w-14 rounded-full object-cover mr-4" 
                src={testimonial.image}
              />
              <div>
                <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                <div className="flex items-center mt-1">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
            </div>
            <p className="mt-4 text-text-secondary">{testimonial.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

