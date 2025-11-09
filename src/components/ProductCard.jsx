import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/slices/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '../store/slices/wishlistSlice';
import { showToast } from '../utils/toast';

const ProductCard = ({ product, onProductClick }) => {
  const dispatch = useAppDispatch();
  const isInWishlist = useAppSelector((state) =>
    selectIsInWishlist(state, product.id)
  );

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    showToast('Product added to cart!', 'success');
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    dispatch(toggleWishlist(product));
    showToast(
      isInWishlist ? 'Removed from wishlist!' : 'Added to wishlist!',
      'success'
    );
  };

  return (
    <div
      className="card cursor-pointer hover:-translate-y-1"
      onClick={() => onProductClick(product)}
    >
      <div className="relative">
        <div className="w-full h-64 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center overflow-hidden relative">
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
          <div className={`w-full h-full flex items-center justify-center text-6xl ${typeof product.image === 'string' && product.image.startsWith('http') ? 'hidden' : ''}`}>
            {product.image || '🛍️'}
          </div>
        </div>
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full bg-white dark:bg-slate-800 shadow-lg hover:scale-110 transition-transform ${
            isInWishlist ? 'text-red-500' : 'text-slate-400'
          }`}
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
        </button>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <span className="text-xs uppercase text-slate-500 dark:text-slate-400 mb-1">
          {product.category}
        </span>
        <h3 className="text-lg font-semibold mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            className="btn btn-primary text-sm"
          >
            <svg
              className="w-4 h-4"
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
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

