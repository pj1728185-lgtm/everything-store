// Sample product data
const products = [
    {
        id: 1,
        title: "iPhone 14 Pro Max",
        price: 129900,
        originalPrice: 139900,
        discount: 7,
        rating: 4.5,
        ratingCount: 1234,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
        category: "electronics",
        specifications: {
            "Display": "6.7-inch Super Retina XDR",
            "Processor": "A16 Bionic chip",
            "Storage": "128GB",
            "Camera": "48MP Main camera",
            "Battery": "Up to 29 hours video playback"
        }
    },
    {
        id: 2,
        title: "Samsung Galaxy S23 Ultra",
        price: 124999,
        originalPrice: 134999,
        discount: 7,
        rating: 4.4,
        ratingCount: 987,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400",
        category: "electronics",
        specifications: {
            "Display": "6.8-inch Dynamic AMOLED 2X",
            "Processor": "Snapdragon 8 Gen 2",
            "Storage": "256GB",
            "Camera": "200MP Main camera",
            "S Pen": "Built-in S Pen"
        }
    },
    {
        id: 3,
        title: "MacBook Air M2",
        price: 114900,
        originalPrice: 119900,
        discount: 4,
        rating: 4.6,
        ratingCount: 567,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
        category: "electronics",
        specifications: {
            "Processor": "Apple M2 chip",
            "Memory": "8GB unified memory",
            "Storage": "256GB SSD",
            "Display": "13.6-inch Liquid Retina",
            "Battery": "Up to 18 hours"
        }
    },
    {
        id: 4,
        title: "Nike Air Max 270",
        price: 12995,
        originalPrice: 14995,
        discount: 13,
        rating: 4.3,
        ratingCount: 2341,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        category: "fashion",
        specifications: {
            "Brand": "Nike",
            "Type": "Running Shoes",
            "Material": "Mesh and synthetic",
            "Sole": "Rubber",
            "Closure": "Lace-up"
        }
    },
    {
        id: 5,
        title: "Levi's 501 Original Jeans",
        price: 3999,
        originalPrice: 4999,
        discount: 20,
        rating: 4.2,
        ratingCount: 1876,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
        category: "fashion",
        specifications: {
            "Brand": "Levi's",
            "Fit": "Regular",
            "Material": "100% Cotton",
            "Wash": "Medium Blue",
            "Style": "Classic 5-pocket"
        }
    },
    {
        id: 6,
        title: "The Alchemist - Paulo Coelho",
        price: 299,
        originalPrice: 399,
        discount: 25,
        rating: 4.7,
        ratingCount: 5432,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
        category: "books",
        specifications: {
            "Author": "Paulo Coelho",
            "Pages": "163",
            "Language": "English",
            "Publisher": "HarperOne",
            "Format": "Paperback"
        }
    },
    {
        id: 7,
        title: "Philips Air Fryer",
        price: 8999,
        originalPrice: 12999,
        discount: 31,
        rating: 4.4,
        ratingCount: 987,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
        category: "home",
        specifications: {
            "Capacity": "4.1 Liters",
            "Power": "1400W",
            "Technology": "Rapid Air Technology",
            "Temperature": "Up to 200°C",
            "Timer": "60 minutes"
        }
    },
    {
        id: 8,
        title: "Sony WH-1000XM4 Headphones",
        price: 24990,
        originalPrice: 29990,
        discount: 17,
        rating: 4.6,
        ratingCount: 1543,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        category: "electronics",
        specifications: {
            "Type": "Over-ear wireless",
            "Noise Cancellation": "Industry-leading",
            "Battery": "30 hours",
            "Connectivity": "Bluetooth 5.0",
            "Features": "Touch controls, Voice assistant"
        }
    }
];

// App state
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let currentProducts = [...products];
let nextProductId = Math.max(...products.map(p => p.id)) + 1;
let isAdminMode = localStorage.getItem('adminMode') === 'true';

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    setupEventListeners();
    loadStoredProducts();
    setupAdminAccess();
    if (isAdminMode) {
        showAdminTab();
    }
    
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    }
    
    // PWA install prompt
    setupPWAInstall();
});

// Load products from localStorage if available
function loadStoredProducts() {
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
        const parsedProducts = JSON.parse(storedProducts);
        products.length = 0;
        products.push(...parsedProducts);
        currentProducts = [...products];
        nextProductId = Math.max(...products.map(p => p.id)) + 1;
        loadProducts();
    }
}

// Save products to localStorage
function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

// Event listeners
function setupEventListeners() {
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    
    // Category filtering
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', function() {
            const category = this.dataset.category;
            filterByCategory(category);
        });
    });
    
    // Cart icon click
    document.querySelector('.cart-icon').addEventListener('click', function() {
        showPage('cart');
    });
}

// Navigation functions
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId + 'Page').classList.add('active');
    
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.closest('.nav-item').classList.add('active');
    
    // Load page content
    if (pageId === 'cart') {
        loadCartItems();
    } else if (pageId === 'orders') {
        loadOrders();
    }
}

// Product functions
function loadProducts(productsToShow = products) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        grid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => showProductModal(product);
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-image" onerror="this.src='https://via.placeholder.com/280x200?text=Product+Image'">
        <div class="product-info">
            <div class="product-title">${product.title}</div>
            <div class="product-price">
                <span class="current-price">₹${product.price.toLocaleString()}</span>
                <span class="original-price">₹${product.originalPrice.toLocaleString()}</span>
                <span class="discount">${discount}% off</span>
            </div>
            <div class="product-rating">
                <span class="rating-stars">${product.rating} ★</span>
                <span class="rating-count">(${product.ratingCount.toLocaleString()})</span>
            </div>
            <div class="product-actions">
                <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
                <button class="btn btn-secondary" onclick="event.stopPropagation(); buyNow(${product.id})">Buy Now</button>
            </div>
        </div>
    `;
    
    return card;
}

function showProductModal(product) {
    const modal = document.getElementById('productModal');
    const modalContent = document.getElementById('modalContent');
    
    modalContent.innerHTML = `
        <h2>${product.title}</h2>
        <div style="display: flex; gap: 20px; margin: 20px 0;">
            <img src="${product.image}" alt="${product.title}" style="width: 200px; height: 200px; object-fit: cover; border-radius: 8px;" onerror="this.src='https://via.placeholder.com/200x200?text=Product+Image'">
            <div style="flex: 1;">
                <div class="product-price" style="margin-bottom: 16px;">
                    <span class="current-price">₹${product.price.toLocaleString()}</span>
                    <span class="original-price">₹${product.originalPrice.toLocaleString()}</span>
                    <span class="discount">${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off</span>
                </div>
                <div class="product-rating" style="margin-bottom: 16px;">
                    <span class="rating-stars">${product.rating} ★</span>
                    <span class="rating-count">(${product.ratingCount.toLocaleString()} reviews)</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal();">Add to Cart</button>
                    <button class="btn btn-secondary" onclick="buyNow(${product.id})">Buy Now</button>
                </div>
            </div>
        </div>
        <div>
            <h3>Specifications</h3>
            <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; margin-top: 12px;">
                ${Object.entries(product.specifications).map(([key, value]) => 
                    `<div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee;">
                        <strong>${key}:</strong> <span>${value}</span>
                    </div>`
                ).join('')}
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Search and filter functions
function handleSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (query === '') {
        currentProducts = [...products];
    } else {
        currentProducts = products.filter(product => 
            product.title.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
    }
    
    loadProducts(currentProducts);
}

function filterByCategory(category) {
    currentProducts = products.filter(product => product.category === category);
    loadProducts(currentProducts);
    
    // Update search input to show category
    document.getElementById('searchInput').value = category.charAt(0).toUpperCase() + category.slice(1);
}

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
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
    updateCartCount();
    showNotification('Product added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    loadCartItems();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            loadCartItems();
        }
    }
}

function loadCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <button onclick="showPage('home')">Continue Shopping</button>
            </div>
        `;
        cartSummary.style.display = 'none';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/80x80?text=Product'">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update cart summary
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('total').textContent = `₹${subtotal.toLocaleString()}`;
    cartSummary.style.display = 'block';
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Buy Now and Checkout functions
function buyNow(productId) {
    const product = products.find(p => p.id === productId);
    // Add to cart first
    addToCart(productId);
    // Then proceed to checkout
    setTimeout(() => {
        showPage('cart');
        checkout();
    }, 500);
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showPaymentModal(total);
}

function showPaymentModal(total) {
    const modal = document.getElementById('paymentModal');
    const paymentTotal = document.getElementById('paymentTotal');
    
    paymentTotal.textContent = `₹${total.toLocaleString()}`;
    modal.style.display = 'block';
    
    // Clear any existing payment forms
    const existingForm = document.querySelector('.payment-form');
    if (existingForm) {
        existingForm.remove();
    }
    
    // Clear selected payment method
    document.querySelectorAll('.payment-method').forEach(method => {
        method.classList.remove('selected');
    });
}

function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

function selectPayment(paymentType) {
    // Clear previous selections
    document.querySelectorAll('.payment-method').forEach(method => {
        method.classList.remove('selected');
    });
    
    // Select current payment method
    event.target.closest('.payment-method').classList.add('selected');
    
    // Remove existing form
    const existingForm = document.querySelector('.payment-form');
    if (existingForm) {
        existingForm.remove();
    }
    
    // Show payment form based on type
    const paymentContent = document.getElementById('paymentContent');
    const form = createPaymentForm(paymentType);
    paymentContent.appendChild(form);
}

function createPaymentForm(paymentType) {
    const form = document.createElement('div');
    form.className = 'payment-form';
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    switch (paymentType) {
        case 'paytm':
            form.innerHTML = `
                <h4>Paytm Payment</h4>
                <div class="form-group">
                    <label>Mobile Number</label>
                    <input type="tel" placeholder="Enter your mobile number" required>
                </div>
                <div class="form-group">
                    <label>Paytm Wallet PIN</label>
                    <input type="password" placeholder="Enter 4-digit PIN" maxlength="4" required>
                </div>
                <button class="pay-button" onclick="processPayment('paytm', ${total})">
                    Pay ₹${total.toLocaleString()} via Paytm
                </button>
            `;
            break;
            
        case 'googlepay':
            form.innerHTML = `
                <h4>Google Pay</h4>
                <div class="form-group">
                    <label>UPI ID</label>
                    <input type="text" placeholder="yourname@okaxis" required>
                </div>
                <div class="form-group">
                    <label>UPI PIN</label>
                    <input type="password" placeholder="Enter 6-digit UPI PIN" maxlength="6" required>
                </div>
                <button class="pay-button" onclick="processPayment('googlepay', ${total})">
                    Pay ₹${total.toLocaleString()} via Google Pay
                </button>
            `;
            break;
            
        case 'fampay':
            form.innerHTML = `
                <h4>FamPay</h4>
                <div class="form-group">
                    <label>FamPay Number</label>
                    <input type="tel" placeholder="Enter your FamPay number" required>
                </div>
                <div class="form-group">
                    <label>PIN</label>
                    <input type="password" placeholder="Enter 4-digit PIN" maxlength="4" required>
                </div>
                <button class="pay-button" onclick="processPayment('fampay', ${total})">
                    Pay ₹${total.toLocaleString()} via FamPay
                </button>
            `;
            break;
            
        case 'card':
            form.innerHTML = `
                <h4>Credit/Debit Card</h4>
                <div class="form-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456" maxlength="19" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Expiry Date</label>
                        <input type="text" placeholder="MM/YY" maxlength="5" required>
                    </div>
                    <div class="form-group">
                        <label>CVV</label>
                        <input type="password" placeholder="123" maxlength="3" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>Cardholder Name</label>
                    <input type="text" placeholder="Name on card" required>
                </div>
                <button class="pay-button" onclick="processPayment('card', ${total})">
                    Pay ₹${total.toLocaleString()} via Card
                </button>
            `;
            break;
            
        case 'netbanking':
            form.innerHTML = `
                <h4>Net Banking</h4>
                <div class="form-group">
                    <label>Select Your Bank</label>
                    <select required>
                        <option value="">Choose your bank</option>
                        <option value="sbi">State Bank of India</option>
                        <option value="hdfc">HDFC Bank</option>
                        <option value="icici">ICICI Bank</option>
                        <option value="axis">Axis Bank</option>
                        <option value="kotak">Kotak Mahindra Bank</option>
                        <option value="pnb">Punjab National Bank</option>
                        <option value="bob">Bank of Baroda</option>
                        <option value="canara">Canara Bank</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Customer ID</label>
                    <input type="text" placeholder="Enter your customer ID" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" placeholder="Enter your password" required>
                </div>
                <button class="pay-button" onclick="processPayment('netbanking', ${total})">
                    Pay ₹${total.toLocaleString()} via Net Banking
                </button>
            `;
            break;
    }
    
    return form;
}

function processPayment(paymentMethod, amount) {
    // Validate form inputs
    const form = document.querySelector('.payment-form');
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ff6161';
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    if (!isValid) {
        showNotification('Please fill in all required fields');
        return;
    }
    
    // Disable pay button and show processing
    const payButton = form.querySelector('.pay-button');
    payButton.disabled = true;
    payButton.textContent = 'Processing Payment...';
    
    // Simulate payment processing
    setTimeout(() => {
        const paymentMethods = {
            'paytm': 'Paytm',
            'googlepay': 'Google Pay',
            'fampay': 'FamPay',
            'card': 'Credit/Debit Card',
            'netbanking': 'Net Banking'
        };
        
        // Create order
        const order = {
            id: Date.now(),
            items: [...cart],
            total: amount,
            date: new Date().toLocaleDateString(),
            status: 'Confirmed',
            paymentMethod: paymentMethods[paymentMethod],
            paymentId: 'PAY' + Math.random().toString(36).substr(2, 9).toUpperCase()
        };
        
        orders.unshift(order);
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Clear cart
        cart = [];
        saveCart();
        updateCartCount();
        
        // Close payment modal
        closePaymentModal();
        
        // Show success notification
        showNotification(`Payment successful! Order placed via ${paymentMethods[paymentMethod]}`);
        
        // Navigate to orders page
        showPage('orders');
        
    }, 2000); // 2 second delay to simulate processing
}

// Orders functions
function loadOrders() {
    const ordersList = document.getElementById('ordersList');
    
    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="empty-orders">
                <i class="fas fa-box"></i>
                <p>No orders yet</p>
                <button onclick="showPage('home')">Start Shopping</button>
            </div>
        `;
        return;
    }
    
    ordersList.innerHTML = orders.map(order => `
        <div class="cart-item" style="margin-bottom: 20px;">
            <div style="flex: 1;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <h3>Order #${order.id}</h3>
                    <span style="color: #388e3c; font-weight: 500;">${order.status}</span>
                </div>
                <div style="color: #878787; margin-bottom: 12px;">Ordered on ${order.date}</div>
                <div style="margin-bottom: 12px;">
                    ${order.items.map(item => `
                        <div style="display: flex; justify-content: space-between; padding: 4px 0;">
                            <span>${item.title} (x${item.quantity})</span>
                            <span>₹${(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                    `).join('')}
                </div>
                <div style="font-weight: bold; font-size: 18px; text-align: right;">
                    Total: ₹${order.total.toLocaleString()}
                </div>
            </div>
        </div>
    `).join('');
}

// Utility functions
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1001;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Admin access control
function setupAdminAccess() {
    let clickCount = 0;
    let clickTimer = null;
    
    // Secret method 1: Triple click on logo
    document.querySelector('.logo').addEventListener('click', function() {
        clickCount++;
        
        if (clickTimer) {
            clearTimeout(clickTimer);
        }
        
        clickTimer = setTimeout(() => {
            if (clickCount >= 3) {
                enableAdminAccess();
            }
            clickCount = 0;
        }, 1000);
    });
    
    // Secret method 2: Konami code (up, up, down, down, left, right, left, right, b, a)
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.code);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.length === konamiSequence.length && 
            konamiCode.every((key, index) => key === konamiSequence[index])) {
            enableAdminAccess();
        }
    });
    
    // Secret method 3: Type "admin123" anywhere
    let typedKeys = '';
    document.addEventListener('keypress', function(e) {
        typedKeys += e.key.toLowerCase();
        
        if (typedKeys.length > 8) {
            typedKeys = typedKeys.slice(-8);
        }
        
        if (typedKeys === 'admin123') {
            enableAdminAccess();
        }
    });
}

function enableAdminAccess() {
    if (!isAdminMode) {
        isAdminMode = true;
        localStorage.setItem('adminMode', 'true');
        showAdminTab();
        showNotification('🔓 Admin access enabled!');
    }
}

function showAdminTab() {
    const adminTab = document.getElementById('adminTab');
    if (adminTab) {
        adminTab.style.display = 'flex';
    }
}

function disableAdminAccess() {
    isAdminMode = false;
    localStorage.setItem('adminMode', 'false');
    const adminTab = document.getElementById('adminTab');
    if (adminTab) {
        adminTab.style.display = 'none';
    }
    // Redirect to home if currently on admin page
    if (document.getElementById('adminPage').classList.contains('active')) {
        showPage('home');
    }
    showNotification('🔒 Admin access disabled');
}

// PWA Installation
let deferredPrompt;

function setupPWAInstall() {
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        showInstallPrompt();
    });
    
    window.addEventListener('appinstalled', () => {
        console.log('PWA was installed');
        hideInstallPrompt();
    });
}

function showInstallPrompt() {
    // Create install button in header
    const installBtn = document.createElement('button');
    installBtn.innerHTML = '<i class="fas fa-download"></i> Install App';
    installBtn.className = 'install-btn';
    installBtn.onclick = installPWA;
    
    const headerIcons = document.querySelector('.header-icons');
    headerIcons.insertBefore(installBtn, headerIcons.firstChild);
}

function hideInstallPrompt() {
    const installBtn = document.querySelector('.install-btn');
    if (installBtn) {
        installBtn.remove();
    }
}

function installPWA() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((result) => {
            if (result.outcome === 'accepted') {
                console.log('User accepted the install prompt');
            }
            deferredPrompt = null;
            hideInstallPrompt();
        });
    }
}
