// Shop Page JavaScript Functionality
document.addEventListener('DOMContentLoaded', function() {
    initShopFilters();
    initSorting();
    initViewToggle();
    initPagination();
    initPriceSlider();
    initShopProductInteractions();
});

// Initialize Shop Filters
function initShopFilters() {
    const filterOptions = document.querySelectorAll('.filter-option input[type="checkbox"]');
    const ratingOptions = document.querySelectorAll('.rating-option input[type="radio"]');
    
    // Category filters
    filterOptions.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            applyFilters();
        });
    });
    
    // Rating filters
    ratingOptions.forEach(radio => {
        radio.addEventListener('change', function() {
            applyFilters();
        });
    });
}

// Apply Filters
function applyFilters() {
    const selectedCategories = Array.from(document.querySelectorAll('.filter-option input[type="checkbox"]:checked'))
        .map(cb => cb.nextElementSibling.nextSibling.textContent.trim());
    
    const selectedRating = document.querySelector('.rating-option input[type="radio"]:checked');
    const minRating = selectedRating ? parseInt(selectedRating.value) : 0;
    
    const priceSlider = document.querySelector('.price-slider');
    const maxPrice = priceSlider ? parseInt(priceSlider.value) : 10000000;
    
    const productCards = document.querySelectorAll('.shop-grid .product-card');
    
    productCards.forEach(card => {
        let showCard = true;
        
        // Category filter
        if (selectedCategories.length > 0 && !selectedCategories.includes('All Products')) {
            const productName = card.querySelector('h4').textContent;
            // Simple category matching - in real app, you'd have proper category data
            const productCategory = getProductCategory(productName);
            if (!selectedCategories.includes(productCategory)) {
                showCard = false;
            }
        }
        
        // Price filter
        const priceText = card.querySelector('.current-price').textContent;
        const price = parsePrice(priceText);
        if (price > maxPrice) {
            showCard = false;
        }
        
        // Rating filter
        const ratingStars = card.querySelectorAll('.product-rating .stars i.fas').length;
        if (ratingStars < minRating) {
            showCard = false;
        }
        
        // Show/hide card
        card.style.display = showCard ? 'block' : 'none';
    });
    
    updateResultsCount();
}

// Get Product Category (mock function)
function getProductCategory(productName) {
    const categories = {
        'Syltherine': 'Dining',
        'Leviosa': 'Living',
        'Lolito': 'Living',
        'Respira': 'Dining',
        'Grifo': 'Bedroom',
        'Muggo': 'Office',
        'Pingky': 'Living',
        'Potty': 'Dining'
    };
    return categories[productName] || 'All Products';
}

// Parse Price
function parsePrice(priceText) {
    return parseInt(priceText.replace(/[^\d]/g, ''));
}

// Update Results Count
function updateResultsCount() {
    const visibleProducts = document.querySelectorAll('.shop-grid .product-card[style*="block"], .shop-grid .product-card:not([style*="none"])');
    const totalProducts = document.querySelectorAll('.shop-grid .product-card').length;
    const resultsCount = document.querySelector('.results-count');
    
    if (resultsCount) {
        resultsCount.textContent = `Showing 1-${visibleProducts.length} of ${totalProducts} products`;
    }
}

// Initialize Sorting
function initSorting() {
    const sortSelect = document.querySelector('.sort-select');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }
}

// Sort Products
function sortProducts(sortBy) {
    const productsGrid = document.querySelector('.shop-grid');
    const productCards = Array.from(document.querySelectorAll('.shop-grid .product-card'));
    
    productCards.sort((a, b) => {
        switch (sortBy) {
            case 'price-low':
                return parsePrice(a.querySelector('.current-price').textContent) - 
                       parsePrice(b.querySelector('.current-price').textContent);
            case 'price-high':
                return parsePrice(b.querySelector('.current-price').textContent) - 
                       parsePrice(a.querySelector('.current-price').textContent);
            case 'name':
                return a.querySelector('h4').textContent.localeCompare(b.querySelector('h4').textContent);
            case 'rating':
                const ratingA = a.querySelectorAll('.product-rating .stars i.fas').length;
                const ratingB = b.querySelectorAll('.product-rating .stars i.fas').length;
                return ratingB - ratingA;
            default:
                return 0;
        }
    });
    
    // Re-append sorted products
    productCards.forEach(card => {
        productsGrid.appendChild(card);
    });
}

// Initialize View Toggle
function initViewToggle() {
    const viewButtons = document.querySelectorAll('.view-btn');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const view = this.dataset.view;
            
            // Update active button
            viewButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Toggle view
            toggleView(view);
        });
    });
}

// Toggle View
function toggleView(view) {
    const productsGrid = document.querySelector('.shop-grid');
    
    if (view === 'list') {
        productsGrid.classList.add('list-view');
        productsGrid.style.gridTemplateColumns = '1fr';
    } else {
        productsGrid.classList.remove('list-view');
        productsGrid.style.gridTemplateColumns = 'repeat(4, 1fr)';
    }
}

// Initialize Pagination
function initPagination() {
    const pageButtons = document.querySelectorAll('.page-number');
    const prevButton = document.querySelector('.page-btn.prev');
    const nextButton = document.querySelector('.page-btn.next');
    
    pageButtons.forEach(button => {
        button.addEventListener('click', function() {
            const page = parseInt(this.textContent);
            goToPage(page);
        });
    });
    
    if (prevButton) {
        prevButton.addEventListener('click', function() {
            const currentPage = getCurrentPage();
            if (currentPage > 1) {
                goToPage(currentPage - 1);
            }
        });
    }
    
    if (nextButton) {
        nextButton.addEventListener('click', function() {
            const currentPage = getCurrentPage();
            const totalPages = getTotalPages();
            if (currentPage < totalPages) {
                goToPage(currentPage + 1);
            }
        });
    }
}

// Get Current Page
function getCurrentPage() {
    const activePage = document.querySelector('.page-number.active');
    return activePage ? parseInt(activePage.textContent) : 1;
}

// Get Total Pages
function getTotalPages() {
    const pageNumbers = document.querySelectorAll('.page-number');
    return pageNumbers.length;
}

// Go to Page
function goToPage(page) {
    const pageNumbers = document.querySelectorAll('.page-number');
    const prevButton = document.querySelector('.page-btn.prev');
    const nextButton = document.querySelector('.page-btn.next');
    
    // Update active page
    pageNumbers.forEach(btn => btn.classList.remove('active'));
    pageNumbers[page - 1].classList.add('active');
    
    // Update navigation buttons
    if (prevButton) {
        prevButton.disabled = page === 1;
    }
    if (nextButton) {
        nextButton.disabled = page === pageNumbers.length;
    }
    
    // Simulate page change (in real app, you'd load new products)
    showNotification(`Navigated to page ${page}`, 'info');
}

// Initialize Price Slider
function initPriceSlider() {
    const priceSlider = document.querySelector('.price-slider');
    
    if (priceSlider) {
        priceSlider.addEventListener('input', function() {
            updatePriceDisplay(this.value);
            applyFilters();
        });
    }
}

// Update Price Display
function updatePriceDisplay(value) {
    const priceDisplay = document.querySelector('.price-display');
    if (priceDisplay) {
        const maxPrice = formatPrice(value);
        priceDisplay.querySelector('span:last-child').textContent = maxPrice;
    }
}

// Format Price
function formatPrice(price) {
    return `Rp ${parseInt(price).toLocaleString('id-ID')}`;
}

// Initialize Shop Product Interactions
function initShopProductInteractions() {
    const productCards = document.querySelectorAll('.shop-grid .product-card');
    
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

// Add to Cart Functionality (reuse from main JS)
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

// Toggle Wishlist (reuse from main JS)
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

// Share Product (reuse from main JS)
function shareProduct(productCard) {
    const productName = productCard.querySelector('h4').textContent;
    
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

// Add to Compare (reuse from main JS)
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

// Show Product Quick View (reuse from main JS)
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

// Update Cart Icon (reuse from main JS)
function updateCartIcon() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartIcon = document.querySelector('.header-icons .fa-shopping-cart');
    
    if (cartIcon) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartIcon.setAttribute('data-count', totalItems);
    }
}

// Update Wishlist Icon (reuse from main JS)
function updateWishlistIcon() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const wishlistIcon = document.querySelector('.header-icons .fa-heart');
    
    if (wishlistIcon) {
        wishlistIcon.setAttribute('data-count', wishlist.length);
    }
}

// Notification System (reuse from main JS)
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

// Initialize cart and wishlist icons on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartIcon();
    updateWishlistIcon();
});
