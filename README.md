# Responsive E-Commerce Product Catalog

A modern, responsive e-commerce product catalog built with React, Redux Toolkit, Tailwind CSS, and API integration.

## Features

✅ **Responsive Product Grid** - Beautiful grid layout that adapts to all screen sizes
✅ **Product Details Page** - Detailed product view with modal
✅ **Add to Cart** - Seamless cart functionality with persistence
✅ **Cart Page with Quantity Control** - Full cart management with quantity adjustments
✅ **Search Bar** - Real-time product search
✅ **Category Filter** - Filter products by category
✅ **Price Sorting** - Sort by price (low to high, high to low) and name
✅ **Wishlist Feature** - Save favorite products
✅ **Dark Mode** - Beautiful dark theme with persistence

## Tech Stack

- **React 18** - Modern React with hooks
- **Redux Toolkit** - State management
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Axios** - HTTP client for API requests

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Project Structure

```
src/
  ├── components/          # React components
  │   ├── Header.jsx
  │   ├── Filters.jsx
  │   ├── ProductCard.jsx
  │   ├── ProductGrid.jsx
  │   ├── ProductDetailsModal.jsx
  │   ├── CartModal.jsx
  │   └── WishlistModal.jsx
  ├── store/              # Redux store and slices
  │   ├── store.js
  │   ├── hooks.js
  │   └── slices/
  │       ├── productsSlice.js
  │       ├── cartSlice.js
  │       ├── wishlistSlice.js
  │       ├── filtersSlice.js
  │       └── themeSlice.js
  ├── services/           # API services
  │   └── api.js
  ├── utils/              # Utility functions
  │   └── toast.js
  ├── App.jsx             # Main App component
  ├── main.jsx            # Entry point
  └── index.css           # Tailwind CSS styles
```

## API Integration

The project is integrated with [DummyJSON API](https://dummyjson.com/) for product data.

### API Endpoints Used

- **GET /products** - Fetch all products (with pagination support)
- **GET /products/:id** - Fetch a single product by ID
- **GET /products/category/:category** - Fetch products by category
- **GET /products/search?q=query** - Search products

### API Configuration

The API is configured in `src/services/api.js` with the base URL set to `https://dummyjson.com`.

### Data Transformation

The API response is automatically transformed to match the app's product structure:
- `title` → `name`
- `thumbnail` → `image` (with fallback to emoji)
- Categories are mapped to our app's category system:
  - `smartphones`, `laptops` → `electronics`
  - `tops`, `womens-dresses`, `mens-shirts`, etc. → `clothing`
  - `fragrances`, `skincare`, `home-decoration`, etc. → `home`
  - `automotive`, `motorcycle` → `sports`

### Using a Custom API

To use a different API:

1. Update `API_BASE_URL` in `src/services/api.js`
2. Modify the `transformProduct` function to match your API's response structure
3. Update the API endpoint calls as needed

## State Management

The app uses Redux Toolkit for state management with the following slices:

- **productsSlice** - Manages product data and loading states
- **cartSlice** - Handles cart operations with localStorage persistence
- **wishlistSlice** - Manages wishlist with localStorage persistence
- **filtersSlice** - Handles search, category filter, and sorting
- **themeSlice** - Manages dark mode theme

## Features in Detail

### Cart Management
- Add products to cart
- Update quantities
- Remove items
- Persistent cart (localStorage)
- Total calculation

### Wishlist
- Add/remove products from wishlist
- Persistent wishlist (localStorage)
- Quick add to cart from wishlist

### Search & Filters
- Real-time search by product name or description
- Category filtering
- Price sorting (low to high, high to low)
- Name sorting (A to Z)

### Dark Mode
- Toggle between light and dark themes
- Persistent theme preference
- Smooth transitions

## Customization

### Colors
Customize colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your color palette
      }
    }
  }
}
```

### API Endpoints
Update API endpoints in `src/services/api.js`:

```javascript
export const fetchProducts = async () => {
  const response = await api.get('/products');
  return response;
};
```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

