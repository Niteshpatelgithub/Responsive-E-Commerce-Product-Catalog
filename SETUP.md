# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - The app will automatically open at `http://localhost:3000`

## Project Structure

```
src/
  ├── components/          # React components
  │   ├── Header.jsx       # Header with search, cart, wishlist, dark mode
  │   ├── Filters.jsx      # Category and sorting filters
  │   ├── ProductCard.jsx  # Individual product card
  │   ├── ProductGrid.jsx  # Grid of products
  │   ├── ProductDetailsModal.jsx  # Product details modal
  │   ├── CartModal.jsx    # Shopping cart modal
  │   └── WishlistModal.jsx # Wishlist modal
  ├── store/               # Redux store
  │   ├── store.js         # Store configuration
  │   ├── hooks.js         # Typed Redux hooks
  │   └── slices/          # Redux slices
  │       ├── productsSlice.js
  │       ├── cartSlice.js
  │       ├── wishlistSlice.js
  │       ├── filtersSlice.js
  │       └── themeSlice.js
  ├── services/            # API services
  │   └── api.js           # API calls
  ├── utils/               # Utilities
  │   └── toast.js         # Toast notifications
  ├── App.jsx              # Main app component
  ├── main.jsx             # Entry point
  └── index.css            # Tailwind CSS styles
```

## Features Implemented

✅ Responsive Product Grid
✅ Product Details Page (Modal)
✅ Add to Cart
✅ Cart Page with Quantity Control
✅ Search Bar
✅ Category Filter
✅ Price Sorting
✅ Wishlist Feature
✅ Dark Mode

## API Integration

The app currently uses mock data. To connect to a real API:

1. Update `src/services/api.js`
2. Set the `VITE_API_BASE_URL` environment variable
3. Update the API endpoints to match your backend

Example:
```javascript
// In src/services/api.js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://your-api.com';

export const fetchProducts = async () => {
  const response = await api.get('/products');
  return response;
};
```

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Tech Stack

- React 18
- Redux Toolkit
- Tailwind CSS
- Vite
- Axios

