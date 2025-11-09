import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/slices/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '../store/slices/wishlistSlice';
import { showToast } from '../utils/toast';

const ProductDetailsModal = ({ product, isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const isInWishlist = useAppSelector((state) =>
    selectIsInWishlist(state, product?.id)
  );
  const isInCart = useAppSelector((state) =>
    state.cart.items.some((item) => item.id === product?.id)
  );

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    showToast('Product added to cart!', 'success');
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product));
    showToast(
      isInWishlist ? 'Removed from wishlist!' : 'Added to wishlist!',
      'success'
    );
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center ${
        isOpen ? 'block' : 'hidden'
      }`}
    >
      <div
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto animate-slide-up">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors z-10"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          <div className="w-full h-96 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center overflow-hidden relative">
            {typeof product.image === 'string' && product.image.startsWith('http') ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.nextElementSibling;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
            ) : null}
            <div className={`w-full h-full flex items-center justify-center text-8xl ${typeof product.image === 'string' && product.image.startsWith('http') ? 'hidden' : ''}`}>
              {product.image || '🛍️'}
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-sm uppercase text-slate-500 dark:text-slate-400 mb-2">
              {product.category}
            </span>
            {product.brand && (
              <span className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                Brand: {product.brand}
              </span>
            )}
            <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">
                ${product.price.toFixed(2)}
              </div>
              {product.discountPercentage && (
                <span className="text-sm text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded">
                  {product.discountPercentage}% off
                </span>
              )}
            </div>
            {product.rating && (
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-semibold">{product.rating}</span>
                {product.stock !== undefined && (
                  <span className="text-sm text-slate-500 dark:text-slate-400 ml-4">
                    Stock: {product.stock}
                  </span>
                )}
              </div>
            )}
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              {product.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
              <button
                onClick={handleAddToCart}
                className="btn btn-primary flex-1 justify-center"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {isInCart ? 'Update Cart' : 'Add to Cart'}
              </button>
              <button
                onClick={handleToggleWishlist}
                className="btn btn-secondary flex-1 justify-center"
              >
                <svg
                  className="w-5 h-5"
                  fill={isInWishlist ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;

