// ============================================
// VENDORA E-COMMERCE - THEME SYSTEM
// ============================================

// Theme Management
const ThemeManager = {
    STORAGE_KEY: 'vendora-theme',

    // Initialize theme system
    init() {
        this.loadTheme();
        this.setupSystemListener();
    },

    // Get current theme
    getTheme() {
        return localStorage.getItem(this.STORAGE_KEY) || 'system';
    },

    // Set theme
    setTheme(theme) {
        const root = document.documentElement;

        // Remove any existing theme attributes
        root.removeAttribute('data-theme');

        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
        } else if (theme === 'light') {
            root.setAttribute('data-theme', 'light');
        } else {
            // System preference - let CSS media query handle it
            // Check system preference and apply for smooth transition
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                root.setAttribute('data-theme', 'dark');
            } else {
                root.setAttribute('data-theme', 'light');
            }
        }

        // Save to localStorage
        localStorage.setItem(this.STORAGE_KEY, theme);

        // Update toggle button appearance
        this.updateToggleButton(theme);

        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    },

    // Toggle between light and dark
    toggle() {
        const currentTheme = this.getTheme();
        let newTheme;

        if (currentTheme === 'system') {
            // Check what the system currently is and switch to opposite
            const systemIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            newTheme = systemIsDark ? 'light' : 'dark';
        } else {
            newTheme = currentTheme === 'light' ? 'dark' : 'light';
        }

        this.setTheme(newTheme);
    },

    // Load saved theme on page load
    loadTheme() {
        const savedTheme = localStorage.getItem(this.STORAGE_KEY) || 'system';
        this.setTheme(savedTheme);
    },

    // Listen for system theme changes
    setupSystemListener() {
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            mediaQuery.addEventListener('change', (e) => {
                const currentTheme = this.getTheme();
                // Only auto-switch if user hasn't manually set a preference
                if (currentTheme === 'system') {
                    if (e.matches) {
                        document.documentElement.setAttribute('data-theme', 'dark');
                    } else {
                        document.documentElement.setAttribute('data-theme', 'light');
                    }
                }
            });
        }
    },

    // Update toggle button to show current state
    updateToggleButton(theme) {
        const toggleBtn = document.getElementById('themeToggle');
        if (!toggleBtn) return;

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        if (isDark) {
            toggleBtn.innerHTML = '🌙';
            toggleBtn.title = 'Switch to Light Mode';
        } else {
            toggleBtn.innerHTML = '☀️';
            toggleBtn.title = 'Switch to Dark Mode';
        }
    }
};

// ============================================
// PRODUCT DATA WITH RELIABLE IMAGES
// ============================================
const products = [
{
    name: "Wireless Headphones",
    category: "Electronics",
    price: 3500,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    rating: 4.5,
    reviews: 128
},
{
    name: "Smart Watch",
    category: "Electronics",
    price: 7200,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    rating: 4.2,
    reviews: 89
},
{
    name: "Laptop",
    category: "Electronics",
    price: 54000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 256
},
{
    name: "Phone",
    category: "Electronics",
    price: 42000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 342
},
{
    name: "Camera",
    category: "Electronics",
    price: 33000,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 67
},
{
    name: "Keyboard",
    category: "Electronics",
    price: 2700,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop",
    rating: 4.1,
    reviews: 45
},
{
    name: "Running Shoes",
    category: "Fashion",
    price: 4800,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
    rating: 4.4,
    reviews: 156
},
{
    name: "Jacket",
    category: "Fashion",
    price: 7200,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=300&fit=crop",
    rating: 4.0,
    reviews: 78
},
{
    name: "Backpack",
    category: "Fashion",
    price: 2400,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 203
},
{
    name: "T-Shirt",
    category: "Fashion",
    price: 1500,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
    rating: 3.9,
    reviews: 112
},
{
    name: "Coffee Maker",
    category: "Home",
    price: 5700,
    image: "https://images.unsplash.com/photo-1638202539979-5b90600aacb2?mark=https:%2F%2Fimages.unsplash.com%2Fopengraph%2Flogo.png&mark-w=64&mark-align=top%2Cleft&mark-pad=50&h=630&w=1200&crop=faces%2Cedges&blend-w=1&blend=000000&blend-mode=normal&blend-alpha=10&auto=format&fit=crop&q=60&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzQ3MjA3OTA1fA&ixlib=rb-4.1.0",
    rating: 4.5,
    reviews: 94
},
{
    name: "Blender",
    category: "Home",
    price: 3600,
    image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=300&fit=crop",
    rating: 4.2,
    reviews: 67
},
{
    name: "Office Chair",
    category: "Home",
    price: 10800,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 145
},
{
    name: "Desk Lamp",
    category: "Home",
    price: 1800,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",
    rating: 4.3,
    reviews: 89
},
{
    name: "CCTV Camera",
    category: "Electronics",
    price: 10800,
    image: "https://images.unsplash.com/photo-1681894739893-112132e9525f?blend=000000&blend-alpha=10&blend-mode=normal&blend-w=1&crop=faces%2Cedges&h=630&mark=https:%2F%2Fimages.unsplash.com%2Fopengraph%2Flogo.png&mark-align=top%2Cleft&mark-pad=50&mark-w=64&w=1200&auto=format&fit=crop&q=60&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzIyMzEzNzgyfA&ixlib=rb-4.0.3",
    rating: 4.6,
    reviews: 145
},
{
    name: "Refrigerator",
    category: "Home",
    price: 32500,
    image: "https://media.istockphoto.com/id/2162681544/photo/modern-kitchen-with-front-view-of-refrigerator-and-white-cabinets.webp?a=1&b=1&s=612x612&w=0&k=20&c=PHVSyZDma4CfHQOoZooup2EjkZd6sBazJ7q3mCtNO_4=",
    rating: 4.6,
    reviews: 145
}
];

let cart = [];
let currentUser = null;

// ============================================
// CURRENCY CONFIGURATION - PHILIPPINE PESO
// ============================================
const CURRENCY_SYMBOL = '₱';
const TAX_RATE = 0.12; // Philippines VAT is 12%
const SHIPPING_COST = 299; // PHP
const SHIPPING_THRESHOLD = 2500; // Free shipping over this amount

// ============================================
// THEME TOGGLE FUNCTION
// ============================================
function toggleTheme() {
    ThemeManager.toggle();
}

// ============================================
// AUTHENTICATION SYSTEM - INTEGRATED
// ============================================

function toggleAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal.style.display === 'none' || modal.style.display === '') {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    } else {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function switchAuthTab(tab) {
    // Update tab buttons
    document.querySelectorAll('.auth-tab').forEach(btn => {
        btn.classList.remove('active');
    });

    // Find the button that was clicked and activate it
    const tabButtons = document.querySelectorAll('.auth-tab');
    if (tab === 'login') {
        tabButtons[0].classList.add('active');
    } else {
        tabButtons[1].classList.add('active');
    }

    // Show/hide forms
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (tab === 'login') {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    } else {
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
    }
}

function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        alert('Please enter both email and password');
        return;
    }

    // Simulate login - in real app, this would validate against backend
    currentUser = {
        email: email,
        name: email.split('@')[0]
    };

    // Update UI
    updateAuthUI();
    toggleAuthModal();

    // Clear form
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';

    alert(`Welcome back, ${currentUser.name}!`);
}

function handleSignup() {
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const termsAgreed = document.getElementById('termsAgree').checked;

    if (!name || !email || !password) {
        alert('Please fill in all required fields');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    if (!termsAgreed) {
        alert('Please agree to the Terms & Conditions');
        return;
    }

    // Simulate signup - in real app, this would create account in backend
    currentUser = {
        email: email,
        name: name
    };

    // Update UI
    updateAuthUI();
    toggleAuthModal();

    // Clear form
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
    document.getElementById('signupConfirmPassword').value = '';
    document.getElementById('termsAgree').checked = false;

    alert(`Welcome to Vendora, ${currentUser.name}! Your account has been created successfully.`);
}

function handleLogout() {
    currentUser = null;
    cart = [];
    updateCartCount();
    updateAuthUI();
    alert('You have been logged out successfully.');
}

function updateAuthUI() {
    const authBtn = document.querySelector('.auth-toggle-btn');
    const userBanner = document.getElementById('userBanner');
    const userNameDisplay = document.getElementById('userNameDisplay');

    if (currentUser) {
        // User is logged in
        authBtn.style.display = 'none';
        userBanner.style.display = 'flex';
        userNameDisplay.textContent = `Welcome, ${currentUser.name}!`;
    } else {
        // User is logged out
        authBtn.style.display = 'block';
        userBanner.style.display = 'none';
    }
}

// ============================================
// PRODUCT RENDER - FIXED VERSION
// ============================================

function renderProducts(){
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;
    const container = document.getElementById("products");

    if (!container) {
        console.error("Products container not found!");
        return;
    }

    container.innerHTML = "";

    const filteredProducts = products.filter(p =>
        (category === "All" || p.category === category) &&
        p.name.toLowerCase().includes(search)
    );

    if (filteredProducts.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">No products found matching your search.</div>';
        return;
    }

    filteredProducts.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/300x200/ff6a00/ffffff?text=${encodeURIComponent(p.name)}'">
            <h4>${p.name}</h4>
            <p style="color: var(--text-secondary); font-size: 13px; text-transform: uppercase;">${p.category}</p>
            <div style="color: var(--warning); margin: 8px 0;">${generateStars(p.rating)} <span style="color: var(--text-muted); font-size: 13px;">(${p.reviews})</span></div>
            <h3 style="color: var(--primary); font-size: 22px; margin: 10px 0;">${CURRENCY_SYMBOL}${p.price.toLocaleString('en-PH')}</h3>
            <button onclick="event.stopPropagation(); addToCart('${p.name}', ${p.price})" class="add-cart-btn" style="width: 100%; padding: 12px; background: linear-gradient(135deg, var(--primary), var(--primary-light)); color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: 600; margin-top: 10px;">
                Add to Cart
            </button>
        `;
        card.onclick = () => openProduct(p.name);
        container.appendChild(card);
    });
}

// ============================================
// STAR DISPLAY
// ============================================

function generateStars(rating){
    let stars = "";
    for(let i = 1; i <= 5; i++){
        if(i <= Math.floor(rating)){
            stars += "★";
        } else if(i === Math.ceil(rating) && !Number.isInteger(rating)){
            stars += "½";
        } else {
            stars += "☆";
        }
    }
    return stars;
}

// ============================================
// PRODUCT POPUP
// ============================================

function openProduct(name){
    const product = products.find(p => p.name === name);

    if (!product) return;

    const popup = document.createElement("div");
    popup.className = "popup";
    popup.id = "productPopup";
    popup.style.cssText = "position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); display: flex; justify-content: center; align-items: center; z-index: 1000; backdrop-filter: blur(5px);";
    popup.innerHTML = `
    <div class="popup-box" style="background: var(--modal-bg); padding: 35px; border-radius: 20px; text-align: center; width: 90%; max-width: 400px; box-shadow: 0 25px 50px var(--shadow-popup); animation: slideUp 0.3s ease; border: 1px solid var(--border-color);">
        <img src="${product.image}" alt="${product.name}" style="width: 100%; max-width: 250px; height: 200px; object-fit: cover; border-radius: 15px; margin-bottom: 20px;" onerror="this.src='https://placehold.co/250x200/ff6a00/ffffff?text=${encodeURIComponent(product.name)}'">
        <h2 style="font-size: 24px; color: var(--text-primary); margin-bottom: 10px;">${product.name}</h2>
        <p style="color: var(--warning); font-size: 18px;">${generateStars(product.rating)} <span style="color: var(--text-muted);">(${product.reviews})</span></p>
        <h3 style="color: var(--primary); font-size: 28px; margin: 15px 0;">${CURRENCY_SYMBOL}${product.price.toLocaleString('en-PH')}</h3>
        <div class="popup-buttons" style="display: flex; flex-direction: column; gap: 10px; margin-top: 20px;">
            <button onclick="addToCart('${product.name}', ${product.price}); closePopup();" class="add-cart-btn" style="padding: 14px 24px; border: none; border-radius: 10px; cursor: pointer; font-weight: 600; font-size: 15px; background: linear-gradient(135deg, var(--primary), var(--primary-light)); color: white;">
                Add to Cart
            </button>
            <button onclick="buyNow('${product.name}', ${product.price})" class="buy-btn" style="padding: 14px 24px; border: none; border-radius: 10px; cursor: pointer; font-weight: 600; font-size: 15px; background: linear-gradient(135deg, var(--success), var(--success-dark)); color: white;">
                Buy Now
            </button>
            <button onclick="closePopup()" class="close-btn" style="padding: 14px 24px; border: none; border-radius: 10px; cursor: pointer; font-weight: 600; font-size: 15px; background: var(--bg-secondary); color: var(--text-secondary);">Close</button>
        </div>
    </div>
    `;
    document.body.appendChild(popup);
}

function closePopup(){
    const popup = document.getElementById("productPopup");
    if(popup) popup.remove();
}

// ============================================
// BUY NOW FUNCTIONALITY
// ============================================

function buyNow(name, price) {
    if (!currentUser) {
        alert('Please login or create an account to complete your purchase.');
        closePopup();
        toggleAuthModal();
        return;
    }

    // Calculate shipping
    const shipping = price >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const tax = price * TAX_RATE;
    const total = price + shipping + tax;

    // Create checkout modal
    const checkoutModal = document.createElement("div");
    checkoutModal.className = "popup checkout-popup";
    checkoutModal.id = "checkoutModal";
    checkoutModal.style.cssText = "position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); display: flex; justify-content: center; align-items: center; z-index: 1001; backdrop-filter: blur(5px);";
    checkoutModal.innerHTML = `
    <div class="popup-box checkout-box" style="background: var(--modal-bg); padding: 35px; border-radius: 20px; width: 90%; max-width: 450px; max-height: 85vh; overflow-y: auto; box-shadow: 0 25px 50px var(--shadow-popup); border: 1px solid var(--border-color);">
        <h2 style="text-align: center; margin-bottom: 25px; color: var(--text-primary); font-size: 24px;">🛒 Checkout</h2>
        <div class="checkout-item" style="display: flex; gap: 15px; padding: 15px; background: var(--bg-secondary); border-radius: 12px; margin-bottom: 20px; border: 1px solid var(--border-color);">
            <img src="${products.find(p => p.name === name)?.image || ''}" alt="${name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;" onerror="this.style.display='none'">
            <div class="item-details" style="text-align: left;">
                <h4 style="font-size: 16px; color: var(--text-primary); margin-bottom: 5px;">${name}</h4>
                <p class="price" style="font-size: 18px; color: var(--primary); font-weight: 700;">${CURRENCY_SYMBOL}${price.toLocaleString('en-PH')}</p>
            </div>
        </div>
        <div class="checkout-summary" style="background: var(--card-bg); border: 2px solid var(--border-color); border-radius: 12px; padding: 20px; margin-bottom: 20px;">
            <div class="summary-row" style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; color: var(--text-secondary);">
                <span>Subtotal:</span>
                <span>${CURRENCY_SYMBOL}${price.toLocaleString('en-PH')}</span>
            </div>
            <div class="summary-row" style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; color: var(--text-secondary);">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'FREE' : CURRENCY_SYMBOL + shipping.toLocaleString('en-PH')}</span>
            </div>
            <div class="summary-row" style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; color: var(--text-secondary);">
                <span>VAT (12%):</span>
                <span>${CURRENCY_SYMBOL}${tax.toFixed(2)}</span>
            </div>
            <div class="summary-row total" style="display: flex; justify-content: space-between; border-top: 2px solid var(--border-color); padding-top: 15px; margin-top: 15px; font-size: 18px; color: var(--text-primary); font-weight: 600;">
                <span><strong>Total:</strong></span>
                <span><strong>${CURRENCY_SYMBOL}${total.toFixed(2)}</strong></span>
            </div>
        </div>
        <div class="payment-method" style="margin-bottom: 20px;">
            <h4 style="font-size: 16px; margin-bottom: 10px; color: var(--text-primary);">Payment Method</h4>
            <select id="paymentMethod" style="width: 100%; padding: 12px; border: 2px solid var(--border-color); border-radius: 8px; font-size: 14px; background: var(--input-bg); color: var(--text-primary);">
                <option value="card">Credit/Debit Card</option>
                <option value="gcash">GCash</option>
                <option value="maya">Maya</option>
                <option value="cod">Cash on Delivery</option>
            </select>
        </div>
        <div class="checkout-buttons" style="display: flex; gap: 10px;">
            <button onclick="processPayment('${name}', ${price}, ${total})" class="confirm-btn" style="flex: 1; padding: 14px 24px; background: linear-gradient(135deg, var(--success), var(--success-dark)); color: white; border: none; border-radius: 10px; font-weight: 600; font-size: 15px; cursor: pointer; transition: all 0.3s ease;">
                Confirm Purchase
            </button>
            <button onclick="closeCheckout()" class="cancel-btn" style="flex: 1; padding: 14px 24px; background: var(--bg-secondary); color: var(--text-secondary); border: none; border-radius: 10px; font-weight: 600; font-size: 15px; cursor: pointer; transition: all 0.3s ease;">Cancel</button>
        </div>
    </div>
    `;
    document.body.appendChild(checkoutModal);
}

function closeCheckout() {
    const modal = document.getElementById("checkoutModal");
    if (modal) modal.remove();
}

function processPayment(name, price, total) {
    const paymentMethod = document.getElementById('paymentMethod').value;

    // Simulate payment processing
    const confirmBtn = document.querySelector('.confirm-btn');
    confirmBtn.textContent = 'Processing...';
    confirmBtn.disabled = true;

    setTimeout(() => {
        closeCheckout();
        closePopup();

        // Show success message with order details
        alert(`✅ Order Placed Successfully!\n\nOrder Summary:\n• Product: ${name}\n• Total Paid: ${CURRENCY_SYMBOL}${Number(total).toFixed(2)}\n• Payment Method: ${paymentMethod.toUpperCase()}\n• Order ID: VDR-${Date.now().toString().slice(-8)}\n\nThank you for your purchase! A confirmation email has been sent to ${currentUser.email}.`);
    }, 1500);
}

// ============================================
// CART SYSTEM
// ============================================

function addToCart(name, price){
    cart.push({name, price});
    updateCartCount();

    // Show feedback
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = '✓ Added!';
    btn.style.background = 'linear-gradient(135deg, var(--success), var(--success-dark))';

    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 1500);
}

function updateCartCount(){
    const el = document.getElementById("cartCount");
    if(el) el.textContent = cart.length;
}

function showCart(){
    if(cart.length === 0){
        alert("Your cart is empty. Start shopping to add items!");
        return;
    }

    let text = "🛒 Shopping Cart\n\n";
    let total = 0;

    cart.forEach(item => {
        text += `${item.name} - ${CURRENCY_SYMBOL}${item.price.toLocaleString('en-PH')}\n`;
        total += item.price;
    });

    text += `\n💰 Total: ${CURRENCY_SYMBOL}${total.toLocaleString('en-PH')}`;
    text += `\n\nProceed to checkout?`;

    if(confirm(text)) {
        if (!currentUser) {
            alert('Please login or create an account to complete your purchase.');
            toggleAuthModal();
        } else {
            // Show checkout for cart items
            showCartCheckout();
        }
    }
}

function showCartCheckout() {
    let subtotal = 0;
    let itemsHtml = '';

    cart.forEach(item => {
        subtotal += item.price;
        itemsHtml += `
        <div class="checkout-item" style="display: flex; gap: 15px; padding: 15px; background: var(--bg-secondary); border-radius: 12px; margin-bottom: 10px; border: 1px solid var(--border-color);">
            <div class="item-details" style="text-align: left; flex: 1;">
                <h4 style="font-size: 16px; color: var(--text-primary); margin-bottom: 5px;">${item.name}</h4>
                <p class="price" style="font-size: 18px; color: var(--primary); font-weight: 700;">${CURRENCY_SYMBOL}${item.price.toLocaleString('en-PH')}</p>
            </div>
        </div>
        `;
    });

    // Calculate shipping and tax
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const tax = subtotal * TAX_RATE;
    const total = subtotal + shipping + tax;

    const checkoutModal = document.createElement("div");
    checkoutModal.className = "popup checkout-popup";
    checkoutModal.id = "checkoutModal";
    checkoutModal.style.cssText = "position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); display: flex; justify-content: center; align-items: center; z-index: 1001; backdrop-filter: blur(5px);";
    checkoutModal.innerHTML = `
    <div class="popup-box checkout-box" style="background: var(--modal-bg); padding: 35px; border-radius: 20px; width: 90%; max-width: 450px; max-height: 85vh; overflow-y: auto; box-shadow: 0 25px 50px var(--shadow-popup); border: 1px solid var(--border-color);">
        <h2 style="text-align: center; margin-bottom: 25px; color: var(--text-primary); font-size: 24px;">🛒 Checkout</h2>
        <div class="cart-items" style="max-height: 200px; overflow-y: auto; margin-bottom: 20px;">
            ${itemsHtml}
        </div>
        <div class="checkout-summary" style="background: var(--card-bg); border: 2px solid var(--border-color); border-radius: 12px; padding: 20px; margin-bottom: 20px;">
            <div class="summary-row" style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; color: var(--text-secondary);">
                <span>Subtotal:</span>
                <span>${CURRENCY_SYMBOL}${subtotal.toLocaleString('en-PH')}</span>
            </div>
            <div class="summary-row" style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; color: var(--text-secondary);">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'FREE' : CURRENCY_SYMBOL + shipping.toLocaleString('en-PH')}</span>
            </div>
            <div class="summary-row" style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; color: var(--text-secondary);">
                <span>VAT (12%):</span>
                <span>${CURRENCY_SYMBOL}${tax.toFixed(2)}</span>
            </div>
            <div class="summary-row total" style="display: flex; justify-content: space-between; border-top: 2px solid var(--border-color); padding-top: 15px; margin-top: 15px; font-size: 18px; color: var(--text-primary); font-weight: 600;">
                <span><strong>Total:</strong></span>
                <span><strong>${CURRENCY_SYMBOL}${total.toFixed(2)}</strong></span>
            </div>
        </div>
        <div class="payment-method" style="margin-bottom: 20px;">
            <h4 style="font-size: 16px; margin-bottom: 10px; color: var(--text-primary);">Payment Method</h4>
            <select id="paymentMethod" style="width: 100%; padding: 12px; border: 2px solid var(--border-color); border-radius: 8px; font-size: 14px; background: var(--input-bg); color: var(--text-primary);">
                <option value="card">Credit/Debit Card</option>
                <option value="gcash">GCash</option>
                <option value="maya">Maya</option>
                <option value="cod">Cash on Delivery</option>
            </select>
        </div>
        <div class="checkout-buttons" style="display: flex; gap: 10px;">
            <button onclick="processCartPayment(${total})" class="confirm-btn" style="flex: 1; padding: 14px 24px; background: linear-gradient(135deg, var(--success), var(--success-dark)); color: white; border: none; border-radius: 10px; font-weight: 600; font-size: 15px; cursor: pointer; transition: all 0.3s ease;">
                Confirm Purchase
            </button>
            <button onclick="closeCheckout()" class="cancel-btn" style="flex: 1; padding: 14px 24px; background: var(--bg-secondary); color: var(--text-secondary); border: none; border-radius: 10px; font-weight: 600; font-size: 15px; cursor: pointer; transition: all 0.3s ease;">Cancel</button>
        </div>
    </div>
    `;
    document.body.appendChild(checkoutModal);
}

function processCartPayment(total) {
    const paymentMethod = document.getElementById('paymentMethod').value;

    // Simulate payment processing
    const confirmBtn = document.querySelector('.confirm-btn');
    confirmBtn.textContent = 'Processing...';
    confirmBtn.disabled = true;

    setTimeout(() => {
        closeCheckout();

        // Clear cart after successful purchase
        const itemCount = cart.length;
        cart = [];
        updateCartCount();

        // Show success message
        alert(`✅ Order Placed Successfully!\n\nOrder Summary:\n• Items: ${itemCount} products\n• Total Paid: ${CURRENCY_SYMBOL}${Number(total).toFixed(2)}\n• Payment Method: ${paymentMethod.toUpperCase()}\n• Order ID: VDR-${Date.now().toString().slice(-8)}\n\nThank you for your purchase! A confirmation email has been sent to ${currentUser.email}.`);
    }, 1500);
}

// ============================================
// CONTACT FORM
// ============================================

function submitContact(e){
    e.preventDefault();
    const name = document.getElementById("contactName").value;
    alert(`Thank you ${name}! Your message has been sent. We'll get back to you within 24 hours.`);
    document.getElementById("contactForm").reset();
}

// ============================================
// PAGE NAVIGATION
// ============================================

function showPage(page, event){
    // Prevent default link behavior to stop page reload
    if(event) event.preventDefault();

    const pages = ["homePage", "aboutPage", "contactPage", "termsPage"];

    pages.forEach(p => {
        const el = document.getElementById(p);
        if(el) el.style.display = "none";
    });

    const targetPage = document.getElementById(page + "Page");
    if(targetPage) targetPage.style.display = "block";

    if(page === "home") {
        renderProducts();
    }

    // Update active nav state
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.classList.remove('active');
    });

    // Find the nav link that was clicked and activate it
    if(event && event.target) {
        event.target.classList.add('active');
    }

    // Scroll to top
    window.scrollTo(0, 0);

    return false;
}

// ============================================
// TERMS SECTION NAVIGATION
// ============================================

function showTermsSection(sectionId, event){
    // Prevent default link behavior
    if(event) event.preventDefault();

    // Hide all sections
    document.querySelectorAll('.terms-section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all links
    document.querySelectorAll('.terms-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionId);
    if(selectedSection) {
        selectedSection.classList.add('active');
    }

    // Activate clicked link
    if(event && event.target) {
        event.target.classList.add('active');
    }

    return false;
}

// ============================================
// INITIALIZE
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    console.log("Vendora Loaded - With Dark Mode Support");

    // Initialize theme system
    ThemeManager.init();

    // Ensure products container exists and render
    const productsContainer = document.getElementById("products");
    if (productsContainer) {
        renderProducts();
        console.log("Products rendered successfully");
    } else {
        console.error("Products container not found!");
    }

    // Close modal when clicking outside
    const authModal = document.getElementById('authModal');
    if (authModal) {
        authModal.addEventListener('click', function(e) {
            if (e.target === this) {
                toggleAuthModal();
            }
        });
    }

    // Close popup when pressing Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.getElementById('authModal');
            if (modal && modal.style.display === 'flex') {
                toggleAuthModal();
            }
            closePopup();
            closeCheckout();
        }
    });
});
