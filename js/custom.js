// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initProductInteractions();
    initNewsletterForm();
    initSmoothScrolling();
    initImageLazyLoading();
    initCartFunctionality();
    initSearchFunctionality();
    initDynamicFeatures();
    initCategoryFiltering();
    initSetupImageInteractions();
    initSocialLinks();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav ul');
    const hamburger = document.querySelector('.hamburger');
    
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav ul a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            nav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!nav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            nav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
}

// Product Interactions
function initProductInteractions() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        // Add to cart functionality
        const addToCartBtn = card.querySelector('.btn-add-cart');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                addToCart(card);
            });
        }
        
        // Wishlist functionality
        const wishlistIcon = card.querySelector('.action-icons .fa-heart');
        if (wishlistIcon) {
            wishlistIcon.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleWishlist(card, wishlistIcon);
            });
        }
        
        // Share functionality
        const shareIcon = card.querySelector('.action-icons .fa-share');
        if (shareIcon) {
            shareIcon.addEventListener('click', function(e) {
                e.stopPropagation();
                shareProduct(card);
            });
        }
        
        // Compare functionality
        const compareIcon = card.querySelector('.action-icons .fa-balance-scale');
        if (compareIcon) {
            compareIcon.addEventListener('click', function(e) {
                e.stopPropagation();
                addToCompare(card);
            });
        }
        
        // Product card click for quick view
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.product-actions')) {
                showProductQuickView(card);
            }
        });
    });
}

// Add to Cart Functionality
function addToCart(productCard) {
    const productName = productCard.querySelector('h4').textContent;
    const productPrice = productCard.querySelector('.current-price').textContent;
    
    // Create cart item
    const cartItem = {
        name: productName,
        price: productPrice,
        image: productCard.querySelector('img').src,
        quantity: 1
    };
    
    // Get existing cart or create new one
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if item already exists
    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(cartItem);
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Show success message
    showNotification(`${productName} added to cart!`, 'success');
    
    // Update cart icon
    updateCartIcon();
}

// Toggle Wishlist
function toggleWishlist(productCard, icon) {
    const productName = productCard.querySelector('h4').textContent;
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    const existingIndex = wishlist.findIndex(item => item.name === productName);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        icon.classList.remove('active');
        showNotification(`${productName} removed from wishlist`, 'info');
    } else {
        wishlist.push({
            name: productName,
            price: productCard.querySelector('.current-price').textContent,
            image: productCard.querySelector('img').src
        });
        icon.classList.add('active');
        showNotification(`${productName} added to wishlist!`, 'success');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistIcon();
}

// Share Product
function shareProduct(productCard) {
    const productName = productCard.querySelector('h4').textContent;
    const productImage = productCard.querySelector('img').src;
    
    if (navigator.share) {
        navigator.share({
            title: productName,
            text: `Check out this amazing ${productName} from Furniro!`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const shareText = `Check out this amazing ${productName} from Furniro! ${window.location.href}`;
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('Product link copied to clipboard!', 'success');
        });
    }
}

// Add to Compare
function addToCompare(productCard) {
    const productName = productCard.querySelector('h4').textContent;
    let compareList = JSON.parse(localStorage.getItem('compareList')) || [];
    
    if (compareList.length >= 3) {
        showNotification('You can compare maximum 3 products', 'warning');
        return;
    }
    
    const existingItem = compareList.find(item => item.name === productName);
    if (existingItem) {
        showNotification(`${productName} is already in compare list`, 'info');
        return;
    }
    
    compareList.push({
        name: productName,
        price: productCard.querySelector('.current-price').textContent,
        image: productCard.querySelector('img').src
    });
    
    localStorage.setItem('compareList', JSON.stringify(compareList));
    showNotification(`${productName} added to compare list!`, 'success');
}

// Show Product Quick View
function showProductQuickView(productCard) {
    const productName = productCard.querySelector('h4').textContent;
    const productPrice = productCard.querySelector('.current-price').textContent;
    const productImage = productCard.querySelector('img').src;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <div class="modal-body">
                <img src="${productImage}" alt="${productName}">
                <div class="modal-info">
                    <h3>${productName}</h3>
                    <p class="modal-price">${productPrice}</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.</p>
                    <button class="btn-primary" onclick="addToCart(this.closest('.product-modal').querySelector('.modal-info'))">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Newsletter Form
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter');
    const emailInput = newsletterForm?.querySelector('input[type="email"]');
    const subscribeBtn = newsletterForm?.querySelector('.btn-subscribe');
    
    if (subscribeBtn && emailInput) {
        subscribeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = emailInput.value.trim();
            
            if (validateEmail(email)) {
                // Simulate subscription
                showNotification('Thank you for subscribing!', 'success');
                emailInput.value = '';
            } else {
                showNotification('Please enter a valid email address', 'error');
            }
        });
        
        emailInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                subscribeBtn.click();
            }
        });
    }
}

// Email Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Smooth Scrolling
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Image Lazy Loading
function initImageLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Cart Functionality
function initCartFunctionality() {
    const cartIcon = document.querySelector('.header-icons .fa-shopping-cart');
    
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            showCartModal();
        });
    }
    
    updateCartIcon();
}

// Show Cart Modal
function showCartModal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const modal = document.createElement('div');
    modal.className = 'cart-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <h3>Shopping Cart</h3>
            <div class="cart-items">
                ${cart.length === 0 ? '<p>Your cart is empty</p>' : cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="item-info">
                            <h4>${item.name}</h4>
                            <p>${item.price}</p>
                            <div class="quantity-controls">
                                <button onclick="updateQuantity('${item.name}', -1)">-</button>
                                <span>${item.quantity}</span>
                                <button onclick="updateQuantity('${item.name}', 1)">+</button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            ${cart.length > 0 ? '<button class="btn-primary">Checkout</button>' : ''}
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
}

// Update Cart Icon
function updateCartIcon() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartIcon = document.querySelector('.header-icons .fa-shopping-cart');
    
    if (cartIcon) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartIcon.setAttribute('data-count', totalItems);
    }
}

// Update Wishlist Icon
function updateWishlistIcon() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const wishlistIcon = document.querySelector('.header-icons .fa-heart');
    
    if (wishlistIcon) {
        wishlistIcon.setAttribute('data-count', wishlist.length);
    }
}

// Search Functionality
function initSearchFunctionality() {
    const searchIcon = document.querySelector('.header-icons .fa-search');
    
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            showSearchModal();
        });
    }
}

// Show Search Modal
function showSearchModal() {
    const modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <div class="search-container">
                <input type="text" placeholder="Search for products..." class="search-input">
                <button class="search-btn">Search</button>
            </div>
            <div class="search-results"></div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const searchInput = modal.querySelector('.search-input');
    const searchBtn = modal.querySelector('.search-btn');
    
    searchInput.focus();
    
    searchBtn.addEventListener('click', () => {
        performSearch(searchInput.value);
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });
    
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
}

// Perform Search
function performSearch(query) {
    const products = document.querySelectorAll('.product-card h4');
    const results = [];
    
    products.forEach(product => {
        if (product.textContent.toLowerCase().includes(query.toLowerCase())) {
            results.push(product.closest('.product-card'));
        }
    });
    
    const resultsContainer = document.querySelector('.search-results');
    resultsContainer.innerHTML = results.length > 0 ? 
        results.map(product => product.outerHTML).join('') : 
        '<p>No products found</p>';
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for modals and notifications
const additionalStyles = `
    .product-modal, .cart-modal, .search-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    }
    
    .modal-content {
        background: white;
        padding: 30px;
        border-radius: 15px;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
    }
    
    .modal-close {
        position: absolute;
        top: 15px;
        right: 20px;
        font-size: 24px;
        cursor: pointer;
        color: #999;
    }
    
    .modal-body {
        display: flex;
        gap: 20px;
        align-items: center;
    }
    
    .modal-body img {
        width: 150px;
        height: 150px;
        object-fit: cover;
        border-radius: 10px;
    }
    
    .modal-info h3 {
        margin-bottom: 10px;
        color: #2c2c2c;
    }
    
    .modal-price {
        font-size: 18px;
        font-weight: 600;
        color: #ff6b35;
        margin-bottom: 15px;
    }
    
    .cart-item {
        display: flex;
        gap: 15px;
        padding: 15px 0;
        border-bottom: 1px solid #eee;
    }
    
    .cart-item img {
        width: 60px;
        height: 60px;
        object-fit: cover;
        border-radius: 8px;
    }
    
    .item-info h4 {
        margin-bottom: 5px;
        font-size: 14px;
    }
    
    .quantity-controls {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 10px;
    }
    
    .quantity-controls button {
        width: 25px;
        height: 25px;
        border: 1px solid #ddd;
        background: white;
        border-radius: 4px;
        cursor: pointer;
    }
    
    .search-container {
        display: flex;
        gap: 10px;
        margin-bottom: 20px;
    }
    
    .search-input {
        flex: 1;
        padding: 12px;
        border: 2px solid #e9ecef;
        border-radius: 8px;
        font-size: 16px;
    }
    
    .search-btn {
        padding: 12px 20px;
        background: #ff6b35;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
    }
    
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-success {
        background: #2ed573;
    }
    
    .notification-error {
        background: #ff4757;
    }
    
    .notification-warning {
        background: #ffa502;
    }
    
    .notification-info {
        background: #3742fa;
    }
    
    .header-icons i[data-count]:after {
        content: attr(data-count);
        position: absolute;
        top: -8px;
        right: -8px;
        background: #ff4757;
        color: white;
        border-radius: 50%;
        width: 18px;
        height: 18px;
        font-size: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .header-icons i {
        position: relative;
    }
    
    .action-icons .fa-heart.active {
        color: #ff4757;
    }
    
    @media (max-width: 768px) {
        .modal-body {
            flex-direction: column;
            text-align: center;
        }
        
        .modal-body img {
            width: 200px;
            height: 200px;
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// ===== NEW DYNAMIC FEATURES =====

// Initialize Dynamic Features
function initDynamicFeatures() {
    initLoadMoreTips();
    initNewsletterWithStatus();
    initAnimatedCounters();
}

// Load More Tips Functionality
function initLoadMoreTips() {
    const loadMoreBtn = document.getElementById('loadMoreTips');
    const hiddenTips = document.querySelectorAll('.hidden-tip');
    let currentIndex = 0;
    
    if (loadMoreBtn && hiddenTips.length > 0) {
        loadMoreBtn.addEventListener('click', function() {
            if (currentIndex < hiddenTips.length) {
                const tipToShow = hiddenTips[currentIndex];
                tipToShow.classList.remove('hidden-tip');
                tipToShow.classList.add('show');
                currentIndex++;
                
                // Hide button if all tips are shown
                if (currentIndex >= hiddenTips.length) {
                    loadMoreBtn.style.display = 'none';
                }
            }
        });
    }
}

// Enhanced Newsletter with Status
function initNewsletterWithStatus() {
    const newsletterForm = document.querySelector('.newsletter');
    const emailInput = document.getElementById('newsletterEmail');
    const subscribeBtn = document.getElementById('subscribeBtn');
    const statusDiv = document.getElementById('newsletterStatus');
    
    if (subscribeBtn && emailInput && statusDiv) {
        subscribeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = emailInput.value.trim();
            
            if (validateEmail(email)) {
                // Simulate subscription with loading state
                subscribeBtn.textContent = 'Subscribing...';
                subscribeBtn.disabled = true;
                
                setTimeout(() => {
                    showNewsletterStatus('Thank you for subscribing! You will receive our latest updates.', 'success');
                    emailInput.value = '';
                    subscribeBtn.textContent = 'Subscribe';
                    subscribeBtn.disabled = false;
                }, 1500);
            } else {
                showNewsletterStatus('Please enter a valid email address', 'error');
            }
        });
        
        emailInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                subscribeBtn.click();
            }
        });
    }
}

// Show Newsletter Status
function showNewsletterStatus(message, type) {
    const statusDiv = document.getElementById('newsletterStatus');
    if (statusDiv) {
        statusDiv.textContent = message;
        statusDiv.className = `newsletter-status ${type} show`;
        
        setTimeout(() => {
            statusDiv.classList.remove('show');
        }, 5000);
    }
}

// Initialize Category Filtering
function initCategoryFiltering() {
    const rangeCards = document.querySelectorAll('.range-card');
    const productCards = document.querySelectorAll('.product-card');
    
    rangeCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            filterProductsByCategory(category, productCards);
            
            // Add visual feedback
            rangeCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Filter Products by Category
function filterProductsByCategory(category, productCards) {
    productCards.forEach(card => {
        const cardCategory = card.dataset.category;
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
    
    showNotification(`Showing ${category} products`, 'info');
}

// Initialize Setup Image Interactions
function initSetupImageInteractions() {
    const setupImages = document.querySelectorAll('.setup-image');
    const exploreBtns = document.querySelectorAll('.explore-btn');
    const setupCtas = document.querySelectorAll('.setup-cta');
    
    setupImages.forEach(image => {
        image.addEventListener('click', function() {
            const room = this.dataset.room;
            showRoomDetails(room);
        });
        
        // Add enhanced hover effect with delay
        let hoverTimeout;
        image.addEventListener('mouseenter', function() {
            hoverTimeout = setTimeout(() => {
                this.style.transform = 'translateY(-8px) scale(1.02)';
                this.style.zIndex = '10';
            }, 200);
        });
        
        image.addEventListener('mouseleave', function() {
            clearTimeout(hoverTimeout);
            this.style.transform = 'translateY(0) scale(1)';
            this.style.zIndex = '1';
        });
        
        // Add click animation
        image.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-4px) scale(0.98)';
        });
        
        image.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
    });
    
    // Enhanced explore button interactions
    exploreBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const room = this.closest('.setup-image').dataset.room;
            handleExploreClick(room);
        });
        
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Setup CTA button interactions
    setupCtas.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent.trim();
            handleSetupAction(action);
        });
        
        // Add ripple effect
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Show Room Details
function showRoomDetails(room) {
    const roomNames = {
        'dining': 'Dining Room',
        'bedroom': 'Bedroom',
        'office': 'Office Space',
        'kitchen': 'Kitchen',
        'living': 'Living Room',
        'outdoor': 'Outdoor Space',
        'bathroom': 'Bathroom'
    };
    
    const roomName = roomNames[room] || room;
    showNotification(`Explore ${roomName} furniture collection`, 'info');
    
    // Add visual feedback
    const clickedImage = document.querySelector(`[data-room="${room}"]`);
    if (clickedImage) {
        clickedImage.style.transform = 'translateY(-8px) scale(1.05)';
        setTimeout(() => {
            clickedImage.style.transform = 'translateY(-8px) scale(1.02)';
        }, 200);
    }
    
    // In a real app, you would navigate to the category page
    // window.location.href = `shop.html?category=${room}`;
}

// Handle Explore Click
function handleExploreClick(room) {
    const roomNames = {
        'dining': 'Dining Room',
        'bedroom': 'Bedroom',
        'office': 'Office Space',
        'kitchen': 'Kitchen',
        'living': 'Living Room',
        'outdoor': 'Outdoor Space',
        'bathroom': 'Bathroom'
    };
    
    const roomName = roomNames[room] || room;
    showNotification(`Opening ${roomName} collection...`, 'success');
    
    // Simulate loading
    setTimeout(() => {
        showNotification(`${roomName} collection loaded!`, 'success');
    }, 1000);
}

// Handle Setup Action
function handleSetupAction(action) {
    if (action.includes('View All Collections')) {
        showNotification('Loading all furniture collections...', 'info');
        setTimeout(() => {
            showNotification('All collections loaded successfully!', 'success');
        }, 1500);
    } else if (action.includes('Get Design Consultation')) {
        showNotification('Connecting you with our design experts...', 'info');
        setTimeout(() => {
            showNotification('Design consultation request submitted!', 'success');
        }, 2000);
    }
}

// Initialize Social Links
function initSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.dataset.platform;
            handleSocialClick(platform);
        });
        
        // Add click animation
        link.addEventListener('mousedown', function() {
            this.style.transform = 'translateX(5px) scale(0.95)';
        });
        
        link.addEventListener('mouseup', function() {
            this.style.transform = 'translateX(5px) scale(1)';
        });
    });
}

// Handle Social Click
function handleSocialClick(platform) {
    const socialUrls = {
        'facebook': 'https://facebook.com/furniro',
        'instagram': 'https://instagram.com/furniro',
        'twitter': 'https://twitter.com/furniro'
    };
    
    const url = socialUrls[platform];
    if (url) {
        showNotification(`Opening ${platform} page...`, 'info');
        // In a real app, you would open the social media page
        // window.open(url, '_blank');
    }
}

// Initialize Animated Counters
function initAnimatedCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.count);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    // Intersection Observer for counter animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// Enhanced Product Interactions with Animation
function enhanceProductInteractions() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        // Add staggered animation on load
        const index = Array.from(productCards).indexOf(card);
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('animate-in');
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 20px 50px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        });
    });
}

// Initialize enhanced interactions
document.addEventListener('DOMContentLoaded', function() {
    enhanceProductInteractions();
});

// Add CSS for animations
const animationStyles = `
    .product-card.animate-in {
        animation: slideInUp 0.6s ease forwards;
        opacity: 0;
        transform: translateY(30px);
    }
    
    @keyframes slideInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .range-card.active {
        border: 2px solid #ff6b35;
        box-shadow: 0 8px 25px rgba(255, 107, 53, 0.3);
    }
    
    .range-card {
        transition: all 0.3s ease;
        cursor: pointer;
    }
    
    .range-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .setup-cta {
        position: relative;
        overflow: hidden;
    }
    
    .setup-image {
        position: relative;
        overflow: hidden;
    }
    
    .setup-image::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        transition: left 0.5s;
        z-index: 2;
    }
    
    .setup-image:hover::before {
        left: 100%;
    }
`;

// Inject animation styles
const animationStyleSheet = document.createElement('style');
animationStyleSheet.textContent = animationStyles;
document.head.appendChild(animationStyleSheet);
