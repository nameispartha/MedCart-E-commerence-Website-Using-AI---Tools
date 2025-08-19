import React from 'react';

const HealthCategories = () => {
  const categories = [
    {
      name: 'Fever',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlhlLKMbFqcvy8-1tyb58rEruXr7X4lcuWPhSiHhXwoywuU3ACv8t0F0ix-yEGDhFQorLbNzqNSpkUv16p7YjU4UadNZVpJrF8jGjcRVbHhWs_XsirCBdR-isS23k0Uxh1TI2YE1ENQeBbSbklVe2I2FuoFFflk1BL4RVZ-6W9JkG5U8hNLEehlOEzUP0GaNtYPTnj9yMpEnZLs1xNPaWS6Vb-PSK--OsKWwDIjR6vSdMerad5s-gPTkzN1IV-1LJlKL0r-j6kqZwr'
    },
    {
      name: 'Diabetes',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBe4GZIXc_HraMIBGj1w_-I00uUdtFLqeRIyY6HjZPfEjV7xX4vRP-xSRk8JTu3likbd-H5zeJfK0-O5-QH4EJUusuDOjazS1mzFXhPFHx6EMWLsNQiF2AMdI_3Aw804tElJFEMYDFAEZtYWOe9oGcmpA4XI-0fWNRROXHOhQuG77Xd7a-7OCKK49wQWLNdIQXWPZ8fYtUH1ixBWcvnpRgTDQ3GpdKCtLZY5IWYvGaTZr9kSH0wGe-q9D42pOu7xJCspwouIbGTeocP'
    },
    {
      name: 'Skin Care',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1bJp3xdCxqTjumkAfJRSoxMlP2Et6TjgAuJ2rnt2lH7Ji3EvTjwQq5RjaBvsuKyyX4ZeSlVBajGorRn-VPH0ZHX6Hu42-8RLQIRKGp2KicAPuIK5wE3NRA7tOXjLU7YH9hnI8ZQN5eZOLU37LYVu88YFpZoIq96I0_mqNs5IQt2xEFGq7f3YEksS9AwFV0ezb4PmpedryDzuO4at2P1lRiGy5MKVf90Xn3WrVCWcd-osK789fewL3zymsbpBOClu8egYrm8VIPuQH'
    },
    {
      name: 'Heart Health',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7bKaF7seLEF7-2tebvlTsLtAPYg3QmbvJBsSUHGEYz4oyvBkdWMkojROgDyFJa8UwVZB86WgJFZlgQtpvVIVU6wZP6kfrxxC9h-wSRixrw2gWRy0NiK50DEcSmHojnEZHtIQyRz4v9hqCQIMciV15Igm6dGyLWtYzlr0x7e2tDDf190457WvubAVg2OhHpVF-n7rE3IZtzxkJgbHkkV9Wp_xMoiX_kaIUVtA9Q8GnkzLccAkpLS_iBwn00jiY9ESrtDNKHEA_m6EU'
    }
  ];

  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold text-center mb-10">Shop by Health Needs</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((category, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl hover:shadow-glow transition-shadow duration-300"
          >
            <div className="flex justify-center items-center h-24">
              <img 
                alt={`${category.name} Icon`} 
                className="max-h-full" 
                src={category.image}
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold">{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HealthCategories;

