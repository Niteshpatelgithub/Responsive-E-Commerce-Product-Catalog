import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { fetchProductsAsync } from './store/slices/productsSlice';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import ProductDetailsModal from './components/ProductDetailsModal';

function App() {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.products);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProductDetails, setShowProductDetails] = useState(false);

  useEffect(() => {
    // Fetch products on component mount
    dispatch(fetchProductsAsync());
  }, [dispatch]);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setShowProductDetails(true);
  };

  const handleCloseProductDetails = () => {
    setShowProductDetails(false);
    setSelectedProduct(null);
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-center">
          <svg
            className="mx-auto h-24 w-24 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-slate-100">
            Error loading products
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{error}</p>
          <button
            onClick={() => dispatch(fetchProductsAsync())}
            className="mt-4 btn btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Header onProductClick={handleProductClick} />
      <main className="container mx-auto px-4 py-8">
        <Filters />
        <ProductGrid onProductClick={handleProductClick} />
      </main>

      <ProductDetailsModal
        product={selectedProduct}
        isOpen={showProductDetails}
        onClose={handleCloseProductDetails}
      />
    </div>
  );
}

export default App;

