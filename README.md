# MedCart - Medical Delivery Platform

A modern, responsive React application for ordering medicines and health products online. Built with React, Vite, and Tailwind CSS.

## Features

- 🏥 **Medical Product Catalog** - Browse through thousands of health products
- 📋 **Prescription Upload** - Easy prescription upload functionality
- 🛒 **Shopping Cart** - Add products to cart with real-time updates
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- 🎨 **Modern UI/UX** - Clean, professional design with smooth animations
- ⭐ **Customer Reviews** - Read testimonials from satisfied customers
- 🔍 **Search Functionality** - Find products quickly with search bar

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Responsive Design** - Mobile-first approach

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd medcart
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
medcart/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation and search
│   │   ├── Hero.jsx            # Main banner section
│   │   ├── HealthCategories.jsx # Health need categories
│   │   ├── FeaturedProducts.jsx # Product showcase
│   │   ├── PrescriptionUpload.jsx # Upload functionality
│   │   ├── Testimonials.jsx    # Customer reviews
│   │   └── Footer.jsx          # Site footer
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # Application entry point
│   └── index.css               # Global styles and Tailwind
├── public/                     # Static assets
├── index.html                  # HTML template
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── package.json                # Dependencies and scripts
```

## Components Overview

### Header
- Responsive navigation with mobile menu
- Search functionality
- Login/Signup buttons
- Shopping cart icon

### Hero
- Eye-catching banner with call-to-action
- Upload prescription and shop now buttons
- Responsive text sizing

### Health Categories
- Four main health categories (Fever, Diabetes, Skin Care, Heart Health)
- Hover effects and smooth transitions
- Responsive grid layout

### Featured Products
- Product cards with images, prices, and add to cart buttons
- Responsive grid (1 column on mobile, 4 on desktop)
- Clean, modern design

### Prescription Upload
- Drag and drop interface
- File size validation
- Secure upload messaging

### Testimonials
- Customer reviews with star ratings
- Profile pictures and names
- Responsive layout

### Footer
- Company information and links
- Contact details
- Social media icons
- Responsive grid layout

## Responsive Design

The application is built with a mobile-first approach and includes:

- **Mobile (< 640px)**: Single column layouts, stacked elements
- **Tablet (640px - 1024px)**: Two-column grids, medium-sized elements
- **Desktop (> 1024px)**: Multi-column layouts, full-sized elements

## Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:

```javascript
colors: {
  primary: '#1994e6',
  secondary: '#f0f8ff',
  background: '#f9f9f9',
  'text-primary': '#334155',
  'text-secondary': '#64748b',
  // ... more colors
}
```

### Styling
Global styles and utility classes are defined in `src/index.css`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email contact@medcart.com or create an issue in the repository.
