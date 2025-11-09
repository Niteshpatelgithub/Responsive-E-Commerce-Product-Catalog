import axios from 'axios';

// DummyJSON API Base URL
const API_BASE_URL = 'https://dummyjson.com';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Transform DummyJSON product to our app's product format
const transformProduct = (product) => {
  // Map DummyJSON categories to our app categories
  const categoryMap = {
    'smartphones': 'electronics',
    'laptops': 'electronics',
    'fragrances': 'home',
    'skincare': 'home',
    'groceries': 'home',
    'home-decoration': 'home',
    'furniture': 'home',
    'tops': 'clothing',
    'womens-dresses': 'clothing',
    'womens-shoes': 'clothing',
    'mens-shirts': 'clothing',
    'mens-shoes': 'clothing',
    'mens-watches': 'clothing',
    'womens-watches': 'clothing',
    'womens-bags': 'clothing',
    'womens-jewellery': 'clothing',
    'sunglasses': 'clothing',
    'automotive': 'sports',
    'motorcycle': 'sports',
    'lighting': 'home',
  };

  return {
    id: product.id,
    name: product.title,
    category: categoryMap[product.category] || product.category || 'home',
    price: product.price,
    description: product.description,
    image: product.thumbnail || product.images?.[0] || '🛍️',
    brand: product.brand,
    rating: product.rating,
    stock: product.stock,
    discountPercentage: product.discountPercentage,
    images: product.images || [],
  };
};

// API Service Functions
export const fetchProducts = async (limit = 100, skip = 0) => {
  try {
    const response = await api.get(`/products`, {
      params: {
        limit,
        skip,
      },
    });
    
    // Transform the products array
    const transformedProducts = response.data.products.map(transformProduct);
    
    return {
      data: transformedProducts,
      status: response.status,
      total: response.data.total,
      skip: response.data.skip,
      limit: response.data.limit,
    };
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);
    
    return {
      data: transformProduct(response.data),
      status: response.status,
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

export const fetchProductsByCategory = async (category) => {
  try {
    // Map our app categories to DummyJSON categories
    const categoryReverseMap = {
      'electronics': ['smartphones', 'laptops'],
      'clothing': ['tops', 'womens-dresses', 'womens-shoes', 'mens-shirts', 'mens-shoes', 'mens-watches', 'womens-watches', 'womens-bags', 'womens-jewellery', 'sunglasses'],
      'home': ['fragrances', 'skincare', 'groceries', 'home-decoration', 'furniture', 'lighting'],
      'sports': ['automotive', 'motorcycle'],
      'books': [],
    };

    if (category === 'all') {
      return await fetchProducts();
    }

    // Fetch products for each category and combine
    const categories = categoryReverseMap[category] || [category];
    const allProducts = [];

    for (const cat of categories) {
      try {
        const response = await api.get(`/products/category/${cat}`);
        if (response.data.products) {
          const transformed = response.data.products.map(transformProduct);
          allProducts.push(...transformed);
        }
      } catch (err) {
        console.warn(`Error fetching category ${cat}:`, err);
      }
    }

    return {
      data: allProducts,
      status: 200,
    };
  } catch (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }
};

export const searchProducts = async (query) => {
  try {
    const response = await api.get(`/products/search`, {
      params: {
        q: query,
      },
    });
    
    const transformedProducts = response.data.products.map(transformProduct);
    
    return {
      data: transformedProducts,
      status: response.status,
      total: response.data.total,
    };
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
};

// Export API instance for custom requests
export default api;

