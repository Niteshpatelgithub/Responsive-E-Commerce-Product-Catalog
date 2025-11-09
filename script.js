// Sample Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 99.99,
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
        image: "🎧"
    },
    {
        id: 2,
        name: "Smartphone",
        category: "electronics",
        price: 699.99,
        description: "Latest smartphone with advanced camera system and 5G connectivity.",
        image: "📱"
    },
    {
        id: 3,
        name: "Laptop",
        category: "electronics",
        price: 1299.99,
        description: "Powerful laptop with high-performance processor and stunning display.",
        image: "💻"
    },
    {
        id: 4,
        name: "T-Shirt",
        category: "clothing",
        price: 19.99,
        description: "Comfortable cotton t-shirt available in multiple colors and sizes.",
        image: "👕"
    },
    {
        id: 5,
        name: "Jeans",
        category: "clothing",
        price: 49.99,
        description: "Classic denim jeans with perfect fit and durability.",
        image: "👖"
    },
    {
        id: 6,
        name: "Sneakers",
        category: "clothing",
        price: 79.99,
        description: "Comfortable and stylish sneakers for everyday wear.",
        image: "👟"
    },
    {
        id: 7,
        name: "JavaScript Guide",
        category: "books",
        price: 29.99,
        description: "Comprehensive guide to modern JavaScript programming.",
        image: "📘"
    },
    {
        id: 8,
        name: "Web Design Book",
        category: "books",
        price: 24.99,
        description: "Learn the fundamentals of beautiful web design.",
        image: "📗"
    },
    {
        id: 9,
        name: "Coffee Maker",
        category: "home",
        price: 89.99,
        description: "Programmable coffee maker with multiple brewing options.",
        image: "☕"
    },
    {
        id: 10,
        name: "Blender",
        category: "home",
        price: 59.99,
        description: "High-powered blender for smoothies and cooking.",
        image: "🌀"
    },
    {
        id: 11,
        name: "Yoga Mat",
        category: "sports",
        price: 24.99,
        description: "Non-slip yoga mat for comfortable workouts.",
        image: "🧘"
    },
    {
        id: 12,
        name: "Dumbbells",
        category: "sports",
        price: 69.99,
        description: "Adjustable dumbbells for home workouts.",
        image: "🏋️"
    },
    {
        id: 13,
        name: "Tablet",
        category: "electronics",
        price: 399.99,
        description: "Versatile tablet perfect for work and entertainment.",
        image: "📱"
    },
    {
        id: 14,
        name: "Jacket",
        category: "clothing",
        price: 89.99,
        description: "Warm and stylish jacket for all seasons.",
        image: "🧥"
    },
    {
        id: 15,
        name: "Cookbook",
        category: "books",
        price: 19.99,
        description: "Collection of delicious recipes from around the world.",
        image: "📖"
    }
];

// State Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let filteredProducts = [...products];
let currentTheme = localStorage.getItem('theme') || 'light';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');
const cartBtn = document.getElementById('cartBtn');
const wishlistBtn = document.getElementById('wishlistBtn');
const darkModeToggle = document.getElementById('darkModeToggle');
const cartModal = document.getElementById('cartModal');
const wishlistModal = document.getElementById('wishlistModal');
const productModal = document.getElementById('productModal');
const cartItems = document.getElementById('cartItems');
const wishlistItems = document.getElementById('wishlistItems');
const cartBadge = document.getElementById('cartBadge');
const wishlistBadge = document.getElementById('wishlistBadge');
const cartTotal = document.getElementById('cartTotal');
const toast = document.getElementById('toast');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    applyTheme(currentTheme);
    updateBadges();
    renderProducts();
    setupEventListeners();
});

// Theme Management
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = darkModeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('theme', theme);
}

darkModeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
});

// Event Listeners Setup
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', handleSearch);
    
    // Filters
    categoryFilter.addEventListener('change', handleFilter);
    sortFilter.addEventListener('change', handleFilter);
    
    // Modal Controls
    cartBtn.addEventListener('click', () => openModal(cartModal));
    wishlistBtn.addEventListener('click', () => openModal(wishlistModal));
    
    // Close Modals
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });
    
    // Checkout
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);
}

// Search Functionality
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    applyFilters(searchTerm);
}

// Filter and Sort Functionality
function handleFilter() {
    applyFilters(searchInput.value.toLowerCase().trim());
}

function applyFilters(searchTerm = '') {
    const category = categoryFilter.value;
    const sortBy = sortFilter.value;
    
    // Filter by category and search
    filteredProducts = products.filter(product => {
        const matchesCategory = category === 'all' || product.category === category;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
    
    // Sort products
    filteredProducts.sort((a, b) => {
        switch(sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'name':
                return a.name.localeCompare(b.name);
            default:
                return a.id - b.id;
        }
    });
    
    renderProducts();
}

// Render Products
function renderProducts() {
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = filteredProducts.map(product => {
        const isInWishlist = wishlist.some(item => item.id === product.id);
        return `
            <div class="product-card" onclick="openProductDetails(${product.id})">
                <div class="product-image">
                    ${product.image}
                    <button class="product-wishlist-btn ${isInWishlist ? 'active' : ''}" 
                            onclick="event.stopPropagation(); toggleWishlist(${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                        <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Product Details Modal
function openProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const isInWishlist = wishlist.some(item => item.id === product.id);
    const isInCart = cart.some(item => item.id === product.id);
    const cartItem = cart.find(item => item.id === product.id);
    
    document.getElementById('productDetails').innerHTML = `
        <div class="product-details-image">${product.image}</div>
        <div class="product-details-info">
            <div class="product-category">${product.category}</div>
            <h2>${product.name}</h2>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <p class="product-description">${product.description}</p>
            <div class="product-details-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal(productModal);">
                    <i class="fas fa-cart-plus"></i> ${isInCart ? 'Update Cart' : 'Add to Cart'}
                </button>
                <button class="btn btn-secondary" onclick="toggleWishlist(${product.id})">
                    <i class="fas fa-heart"></i> ${isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>
            </div>
        </div>
    `;
    
    openModal(productModal);
}

// Cart Functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateBadges();
    showToast('Product added to cart!', 'success');
    
    // Update cart modal if open
    if (cartModal.classList.contains('show')) {
        renderCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateBadges();
    renderCart();
    showToast('Product removed from cart!', 'success');
}

function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateBadges();
        renderCart();
    }
}

function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
            </div>
        `;
        cartTotal.textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => {
        const total = (item.price * item.quantity).toFixed(2);
        return `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    </div>
                    <div class="cart-item-total">$${total}</div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})" title="Remove">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function handleCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }
    
    showToast('Checkout functionality would be implemented here!', 'success');
    // In a real application, you would redirect to a checkout page or process payment
}

// Wishlist Functionality
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const index = wishlist.findIndex(item => item.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Removed from wishlist!', 'success');
    } else {
        wishlist.push(product);
        showToast('Added to wishlist!', 'success');
    }
    
    saveWishlist();
    updateBadges();
    renderProducts();
    
    // Update wishlist modal if open
    if (wishlistModal.classList.contains('show')) {
        renderWishlist();
    }
    
    // Update product details modal if open
    if (productModal.classList.contains('show')) {
        openProductDetails(productId);
    }
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    updateBadges();
    renderWishlist();
    renderProducts();
    showToast('Removed from wishlist!', 'success');
}

function renderWishlist() {
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-heart"></i>
                <h3>Your wishlist is empty</h3>
                <p>Add products you love to your wishlist!</p>
            </div>
        `;
        return;
    }
    
    wishlistItems.innerHTML = wishlist.map(item => {
        return `
            <div class="wishlist-item" onclick="openProductDetails(${item.id}); closeModal(wishlistModal);">
                <div class="wishlist-item-image">${item.image}</div>
                <div class="wishlist-item-info">
                    <div class="wishlist-item-name">${item.name}</div>
                    <div class="wishlist-item-price">$${item.price.toFixed(2)}</div>
                    <button class="btn btn-primary" style="width: 100%; margin-top: 0.5rem;" 
                            onclick="event.stopPropagation(); addToCart(${item.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="btn btn-secondary" style="width: 100%; margin-top: 0.5rem;" 
                            onclick="event.stopPropagation(); removeFromWishlist(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Badge Updates
function updateBadges() {
    const cartQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = cartQuantity;
    cartBadge.style.display = cartQuantity > 0 ? 'flex' : 'none';
    
    wishlistBadge.textContent = wishlist.length;
    wishlistBadge.style.display = wishlist.length > 0 ? 'flex' : 'none';
}

// Modal Functions
function openModal(modal) {
    modal.classList.add('show');
    
    if (modal === cartModal) {
        renderCart();
    } else if (modal === wishlistModal) {
        renderWishlist();
    }
}

function closeModal(modal) {
    modal.classList.remove('show');
}

// Toast Notification
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Initialize cart and wishlist displays
updateBadges();

