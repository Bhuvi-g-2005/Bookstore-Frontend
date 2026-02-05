import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './Content.css';
import {
    Search,
    Filter,
    Heart,
    Eye,
    Star,
    Truck,
    Shield,
    Clock,
    BookOpen,
    ChevronDown,
    Check,
    X,
    ShoppingCart,
    BarChart3,
    Share2,
    Package
} from 'lucide-react';

const Content = () => {
    const [books, setBooks] = useState([]);
    const [filteredBooks, setFilteredBooks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [wishlist, setWishlist] = useState(new Set());
    const [quickViewBook, setQuickViewBook] = useState(null);
    const [sortOption, setSortOption] = useState('featured');
    const [showFilters, setShowFilters] = useState(false);
    const [priceRange, setPriceRange] = useState([0, 5000]);
    const [minRating, setMinRating] = useState(0);
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
    const [quantities, setQuantities] = useState({});
    const searchRef = useRef(null);

    // Popular search tags
    const popularTags = [
        { name: 'Bestsellers', icon: '🔥' },
        { name: 'New Arrivals', icon: '🆕' },
        { name: 'Discounts', icon: '💸' },
        { name: 'Award Winning', icon: '🏆' },
        { name: 'Free Delivery', icon: '🚚' },

    ];

    // Sort options
    const sortOptions = [
        { value: 'featured', label: 'Featured' },
        { value: 'price-low', label: 'Price: Low to High' },
        { value: 'price-high', label: 'Price: High to Low' },
        { value: 'rating', label: 'Rating: High to Low' },
        { value: 'newest', label: 'Newest Arrivals' },
        { value: 'bestseller', label: 'Best Sellers' },
        { value: 'discount', label: 'Highest Discount' }
    ];

    const API_URL = 'http://localhost:2026/api';

    // Fetch books from backend
    useEffect(() => {
        const fetchBooks = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`${API_URL}/books`);
                const booksWithMetadata = response.data.map(book => ({
                    ...book,
                    discount: book.discount || Math.floor(Math.random() * 50) + 10,
                    originalPrice: book.originalPrice || (book.price ? book.price * (1 + Math.random() * 0.5) : null),
                    freeDelivery: Math.random() > 0.3,
                    isBestseller: Math.random() > 0.7,
                    isNewArrival: Math.random() > 0.8,
                    ratingCount: Math.floor(Math.random() * 500) + 50,
                    savings: book.price && book.originalPrice
                        ? Math.round(book.originalPrice - book.price)
                        : 0,
                    deliveryTime: Math.random() > 0.5 ? '1-2 days' : '3-5 days',
                    stock: Math.floor(Math.random() * 50) + 10
                }));
                setBooks(booksWithMetadata);
                setFilteredBooks(booksWithMetadata);

                // Initialize quantities
                const initialQuantities = {};
                booksWithMetadata.forEach(book => {
                    initialQuantities[book.id || book._id] = 1;
                });
                setQuantities(initialQuantities);

                const uniqueCategories = ['All', ...new Set(response.data.map(book => book.category))];
                setCategories(uniqueCategories);
                setError(null);
            } catch (err) {
                setError('Unable to load books. Please check your connection.');
                console.error('Error fetching books:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    // Apply filters and sorting
    useEffect(() => {
        let filtered = [...books];

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(book =>
                book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by category
        if (selectedCategory !== 'All') {
            filtered = filtered.filter(book => book.category === selectedCategory);
        }

        // Filter by price range
        filtered = filtered.filter(book =>
            (!book.price && priceRange[0] === 0) ||
            (book.price >= priceRange[0] && book.price <= priceRange[1])
        );

        // Filter by minimum rating
        if (minRating > 0) {
            filtered = filtered.filter(book => book.rating >= minRating);
        }

        // Apply sorting
        filtered.sort((a, b) => {
            switch (sortOption) {
                case 'price-low':
                    return (a.price || 0) - (b.price || 0);
                case 'price-high':
                    return (b.price || 0) - (a.price || 0);
                case 'rating':
                    return (b.rating || 0) - (a.rating || 0);
                case 'newest':
                    return new Date(b.publishedDate || 0) - new Date(a.publishedDate || 0);
                case 'bestseller':
                    return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
                case 'discount':
                    return (b.discount || 0) - (a.discount || 0);
                default:
                    return 0;
            }
        });

        setFilteredBooks(filtered);
    }, [books, searchTerm, selectedCategory, sortOption, priceRange, minRating]);

    // Event handlers
    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
        setShowCategoryDropdown(false);
    };

    const handleTagClick = (tagName) => {
        setSearchTerm(tagName);
    };

    const toggleWishlist = (bookId, e) => {
        e?.stopPropagation();
        setWishlist(prev => {
            const newSet = new Set(prev);
            newSet.has(bookId) ? newSet.delete(bookId) : newSet.add(bookId);
            return newSet;
        });
    };

    const handleQuickView = (book) => {
        setQuickViewBook(book);
    };

    const closeQuickView = () => {
        setQuickViewBook(null);
    };

    const handleSortChange = (value) => {
        setSortOption(value);
    };

    const clearAllFilters = () => {
        setSearchTerm('');
        setSelectedCategory('All');
        setPriceRange([0, 5000]);
        setMinRating(0);
        setSortOption('featured');
    };

    // Quantity handlers
    const handleQuantityChange = (bookId, value) => {
        const numValue = parseInt(value);
        if (numValue >= 1 && numValue <= 10) {
            setQuantities(prev => ({
                ...prev,
                [bookId]: numValue
            }));
        }
    };

    const handleQuantityIncrement = (bookId) => {
        const current = quantities[bookId] || 1;
        if (current < 10) {
            setQuantities(prev => ({
                ...prev,
                [bookId]: current + 1
            }));
        }
    };

    const handleQuantityDecrement = (bookId) => {
        const current = quantities[bookId] || 1;
        if (current > 1) {
            setQuantities(prev => ({
                ...prev,
                [bookId]: current - 1
            }));
        }
    };

    // Add to cart handler
    const handleAddToCart = (book) => {
        const quantity = quantities[book.id || book._id] || 1;
        alert(`Added ${quantity} x "${book.title}" to cart!`);
        // In a real app, you would dispatch to Redux/Context or make an API call
    };

    // Buy now handler
    const handleBuyNow = (book) => {
        const quantity = quantities[book.id || book._id] || 1;
        alert(`Proceeding to checkout with ${quantity} x "${book.title}"`);
        // In a real app, you would navigate to checkout
    };

    // Calculate savings percentage
    const calculateSavings = (original, current) => {
        if (!original || !current) return { percentage: 0, amount: 0 };
        const amount = original - current;
        const percentage = Math.round((amount / original) * 100);
        return { percentage, amount: Math.round(amount) };
    };

    // Render stars for rating
    const renderStars = (rating) => {
        return Array(5).fill(0).map((_, i) => (
            <Star
                key={i}
                size={14}
                className={`star ${i < Math.floor(rating || 0) ? 'filled' : ''}`}
            />
        ));
    };

    // Loading state
    if (loading) {
        return (
            <div className="content-container">
                <div className="search-section">
                    <div className="search-bar-container">
                        <div className="search-input-container">
                            <Search className="search-icon" />
                            <input
                                ref={searchRef}
                                type="text"
                                placeholder="Search books by title, author, or ISBN..."
                                className="search-input"
                                disabled
                            />
                        </div>
                        <button className="search-btn" disabled>
                            <Search size={20} />
                            Search
                        </button>
                    </div>
                </div>
                <div className="loading-overlay">
                    <div className="loading-spinner"></div>
                    <p className="loading-text">Loading your book collection...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="content-container">
                <div className="error-state">
                    <div className="error-icon-container">
                        <BookOpen size={64} />
                    </div>
                    <h3>Oops! Something went wrong</h3>
                    <p className="error-message">{error}</p>
                    <div className="error-actions">
                        <button className="retry-btn" onClick={() => window.location.reload()}>
                            <Clock size={16} />
                            Try Again
                        </button>
                        <button className="contact-btn">
                            Contact Support
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="content-container">
            {/* Enhanced Search Section */}
            <div className="search-section">
                <div className="search-header">
                    <h1 className="search-title">
                        Discover Your Next Favorite Book
                        <span className="search-subtitle">Over {books.length} titles available</span>
                    </h1>
                </div>

                <div className="search-bar-container">
                    <div className="search-input-container">
                        <Search className="search-icon" />
                        <input
                            ref={searchRef}
                            type="text"
                            placeholder="Search books by title, author, or ISBN..."
                            value={searchTerm}
                            onChange={handleSearch}
                            className="search-input"
                        />
                        {searchTerm && (
                            <button
                                className="clear-search-btn"
                                onClick={() => setSearchTerm('')}
                                aria-label="Clear search"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                    <button className="search-btn">
                        <Search size={20} />
                        Search
                    </button>
                </div>

                {/* Quick Search Tags */}
                <div className="quick-search-tags">
                    <span className="tags-label">Trending searches:</span>
                    <div className="tags-container">
                        {popularTags.map(tag => (
                            <button
                                key={tag.name}
                                className="search-tag"
                                onClick={() => handleTagClick(tag.name)}
                            >
                                <span className="tag-icon">{tag.icon}</span>
                                {tag.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Search Results Info */}
                {searchTerm && (
                    <div className="search-results-header">
                        <div className="results-info">
                            <h2 className="results-title">
                                Results for "{searchTerm}"
                                <span className="results-count">
                                    ({filteredBooks.length} books found)
                                </span>
                            </h2>
                            <button
                                className="clear-search-link"
                                onClick={() => setSearchTerm('')}
                            >
                                Clear search
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Category Navigation */}
            <div className="category-section">
                <div className="category-header">
                    <h2 className="category-title">
                        <BookOpen size={24} />
                        Browse Categories
                    </h2>
                    <div className="category-stats">
                        <span className="total-books-count">
                            <strong>{books.length}</strong> books in stock
                        </span>
                    </div>
                </div>

                <div className="category-navigation">
                    <div className="category-dropdown">
                        <button
                            className={`category-dropdown-btn ${showCategoryDropdown ? 'active' : ''}`}
                            onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                        >
                            <span className="selected-category">
                                {selectedCategory === 'All' ? 'All Categories' : selectedCategory}
                            </span>
                            <ChevronDown size={16} />
                        </button>
                        {showCategoryDropdown && (
                            <div className="category-dropdown-menu">
                                {categories.map(category => (
                                    <button
                                        key={category}
                                        className={`category-item ${selectedCategory === category ? 'selected' : ''}`}
                                        onClick={() => handleCategorySelect(category)}
                                    >
                                        <span className="category-name">{category}</span>
                                        <span className="category-book-count">
                                            {category === 'All' ? books.length :
                                                books.filter(b => b.category === category).length}
                                        </span>
                                        {selectedCategory === category && <Check size={16} />}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="category-filters">
                        {categories.slice(0, 6).map(category => (
                            <button
                                key={category}
                                className={`category-filter-btn ${selectedCategory === category ? 'active' : ''}`}
                                onClick={() => handleCategorySelect(category)}
                            >
                                {category}
                                <span className="filter-count">
                                    {category === 'All' ? books.length :
                                        books.filter(b => b.category === category).length}
                                </span>
                            </button>
                        ))}
                        {categories.length > 6 && (
                            <button
                                className="category-more-btn"
                                onClick={() => setShowCategoryDropdown(true)}
                            >
                                More
                                <ChevronDown size={16} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Active Filters */}
                {(selectedCategory !== 'All' || minRating > 0 || priceRange[0] > 0 || priceRange[1] < 5000) && (
                    <div className="active-filters">
                        <span className="filters-label">Active filters:</span>
                        {selectedCategory !== 'All' && (
                            <div className="filter-tag">
                                Category: {selectedCategory}
                                <button
                                    className="remove-filter"
                                    onClick={() => setSelectedCategory('All')}
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        )}
                        {minRating > 0 && (
                            <div className="filter-tag">
                                Rating: {minRating}+
                                <button
                                    className="remove-filter"
                                    onClick={() => setMinRating(0)}
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        )}
                        <button
                            className="clear-all-filters"
                            onClick={clearAllFilters}
                        >
                            Clear all
                        </button>
                    </div>
                )}
            </div>

            {/* Books Grid */}
            <div className="books-section">
                <div className="books-header">
                    <div className="books-title-section">
                        <h2 className="books-section-title">
                            {selectedCategory === 'All' ? 'All Books' : selectedCategory}
                            <span className="books-count"> ({filteredBooks.length})</span>
                        </h2>
                        <div className="sort-selector">
                            <span className="sort-label">Sort by:</span>
                            <select
                                className="sort-dropdown"
                                value={sortOption}
                                onChange={(e) => handleSortChange(e.target.value)}
                            >
                                {sortOptions.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="books-grid-info">
                        <div className="grid-stats">
                            <span className="showing-text">
                                Showing {Math.min(filteredBooks.length, 12)} of {filteredBooks.length} books
                            </span>
                        </div>
                    </div>
                </div>

                {filteredBooks.length > 0 ? (
                    <>
                        <div className="books-grid">
                            {filteredBooks.slice(0, 12).map(book => {
                                const savings = calculateSavings(book.originalPrice, book.price);
                                const isInWishlist = wishlist.has(book.id || book._id);
                                const isBestseller = book.isBestseller;
                                const isNewArrival = book.isNewArrival;
                                const quantity = quantities[book.id || book._id] || 1;

                                return (
                                    <div
                                        key={book.id || book._id}
                                        className="book-card"
                                        onMouseEnter={(e) => e.currentTarget.classList.add('hovered')}
                                        onMouseLeave={(e) => e.currentTarget.classList.remove('hovered')}
                                    >
                                        {/* Badges Container */}
                                        <div className="badges-container">
                                            {savings.percentage > 0 && (
                                                <div className="discount-badge">
                                                    {savings.percentage}% OFF
                                                </div>
                                            )}
                                            {isBestseller && (
                                                <div className="bestseller-badge">
                                                    🔥 Bestseller
                                                </div>
                                            )}
                                            {isNewArrival && (
                                                <div className="new-arrival-badge">
                                                    NEW
                                                </div>
                                            )}
                                        </div>

                                        {/* Book Image */}
                                        <div className="book-image-container">
                                            <div className="book-image-wrapper">
                                                {book.imageUrl ? (
                                                    <img
                                                        src={book.imageUrl}
                                                        alt={book.title}
                                                        className="book-image"
                                                        loading="lazy"
                                                    />
                                                ) : (
                                                    <div className="book-image-placeholder">
                                                        <BookOpen size={48} />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Quick View Overlay */}
                                            <div className="quick-view-overlay">
                                                <button
                                                    className="quick-view-btn"
                                                    onClick={() => handleQuickView(book)}
                                                >
                                                    <Eye size={18} />
                                                    Quick Look
                                                </button>
                                            </div>

                                            {/* Category Tag */}
                                            <div className="category-tag">
                                                {book.category}
                                            </div>
                                        </div>

                                        {/* Book Info */}
                                        <div className="book-info-container">
                                            {/* Book Title and Author */}
                                            <h3 className="book-title" title={book.title}>
                                                {book.title}
                                            </h3>

                                            <p className="book-author" title={book.author}>
                                                By {book.author}
                                            </p>

                                            {/* Rating and Reviews */}
                                            <div className="book-rating-container">
                                                <div className="stars-container">
                                                    {renderStars(book.rating)}
                                                    <span className="rating-value">{book.rating || 'N/A'}</span>
                                                </div>
                                                <span className="rating-count">
                                                    ({book.ratingCount || 0} reviews)
                                                </span>
                                            </div>

                                            {/* Delivery Info */}
                                            {book.freeDelivery && (
                                                <div className="delivery-info">
                                                    <Truck size={14} />
                                                    <span>FREE delivery in {book.deliveryTime}</span>
                                                </div>
                                            )}

                                            {/* Pricing Section */}
                                            <div className="pricing-container">
                                                {book.originalPrice && book.price ? (
                                                    <>
                                                        <div className="original-price-row">
                                                            <span className="original-price-label">M.R.P.:</span>
                                                            <span className="original-price">
                                                                <span className="currency">₹</span>
                                                                {book.originalPrice.toFixed(2)}
                                                            </span>
                                                        </div>
                                                        <div className="current-price-row">
                                                            <span className="current-price">
                                                                <span className="currency">₹</span>
                                                                {book.price.toFixed(2)}
                                                            </span>
                                                            {savings.percentage > 0 && (
                                                                <span className="savings-badge">
                                                                    Save ₹{savings.amount}
                                                                </span>
                                                            )}
                                                        </div>
                                                        {savings.percentage > 0 && (
                                                            <div className="savings-info">
                                                                <span className="savings-percentage">
                                                                    ({savings.percentage}% off)
                                                                </span>
                                                            </div>
                                                        )}
                                                    </>
                                                ) : (
                                                    <div className="current-price">
                                                        <span className="currency">₹</span>
                                                        {book.price ? book.price.toFixed(2) : 'Free'}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Quantity Selector */}
                                            <div className="quantity-selector">
                                                <label htmlFor={`quantity-${book.id}`} className="quantity-label">
                                                    Quantity:
                                                </label>
                                                <div className="quantity-controls">
                                                    <button
                                                        className="quantity-btn minus"
                                                        onClick={() => handleQuantityDecrement(book.id || book._id)}
                                                        disabled={quantity <= 1}
                                                    >
                                                        -
                                                    </button>
                                                    <input
                                                        type="number"
                                                        id={`quantity-${book.id}`}
                                                        min="1"
                                                        max="10"
                                                        value={quantity}
                                                        onChange={(e) => handleQuantityChange(book.id || book._id, e.target.value)}
                                                        className="quantity-input"
                                                    />
                                                    <button
                                                        className="quantity-btn plus"
                                                        onClick={() => handleQuantityIncrement(book.id || book._id)}
                                                        disabled={quantity >= 10}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="action-buttons">
                                                <button
                                                    className="add-to-cart-btn"
                                                    onClick={() => handleAddToCart(book)}
                                                >
                                                    <ShoppingCart size={18} />
                                                    Add to Cart
                                                </button>
                                                <button
                                                    className="buy-now-btn"
                                                    onClick={() => handleBuyNow(book)}
                                                >
                                                    Buy Now
                                                </button>
                                            </div>

                                            {/* Quick Actions Bar */}
                                            <div className="quick-actions-bar">
                                                <button
                                                    className={`wishlist-btn ${isInWishlist ? 'active' : ''}`}
                                                    onClick={(e) => toggleWishlist(book.id || book._id, e)}
                                                    aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                                                    title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                                >
                                                    <Heart size={20} />
                                                    <span className="wishlist-label">
                                                        {isInWishlist ? 'In Wishlist' : 'Wishlist'}
                                                    </span>
                                                </button>

                                                <button
                                                    className="compare-btn"
                                                    title="Compare"
                                                >
                                                    <BarChart3 size={20} />
                                                    <span className="compare-label">Compare</span>
                                                </button>

                                                <button
                                                    className="share-btn"
                                                    title="Share"
                                                >
                                                    <Share2 size={20} />
                                                    <span className="share-label">Share</span>
                                                </button>
                                            </div>

                                            {/* Additional Info */}
                                            <div className="additional-info">
                                                {book.freeDelivery && (
                                                    <div className="info-item">
                                                        <Shield size={12} />
                                                        <span>Secure transaction</span>
                                                    </div>
                                                )}
                                                <div className="info-item">
                                                    <Package size={12} />
                                                    <span>In stock: {book.stock} units</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                ) : (
                    <div className="no-results-state">
                        <div className="no-results-illustration">
                            <BookOpen size={80} />
                        </div>
                        <h3 className="no-results-title">
                            No books found
                        </h3>
                        <p className="no-results-message">
                            {searchTerm
                                ? `We couldn't find any books matching "${searchTerm}"`
                                : 'No books match your current filters'
                            }
                        </p>
                        <div className="no-results-suggestions">
                            <p className="suggestions-title">Try these suggestions:</p>
                            <ul className="suggestions-list">
                                <li>Check your spelling or try different keywords</li>
                                <li>Browse all categories</li>
                                <li>Adjust your price range or filters</li>
                            </ul>
                        </div>
                        <button
                            className="browse-all-btn"
                            onClick={clearAllFilters}
                        >
                            <BookOpen size={16} />
                            Browse All Books
                        </button>
                    </div>
                )}

                {/* View All Button */}
                {filteredBooks.length > 12 && (
                    <div className="view-all-container">
                        <button className="view-all-btn">
                            View All {filteredBooks.length} Books
                            <ChevronDown size={16} />
                        </button>
                    </div>
                )}
            </div>

            {/* Quick View Modal */}
            {quickViewBook && (
                <div className="quick-view-modal-overlay">
                    <div className="quick-view-modal">
                        <button
                            className="modal-close-btn"
                            onClick={closeQuickView}
                        >
                            <X size={24} />
                        </button>

                        <div className="modal-content">
                            <div className="modal-image-section">
                                <div className="modal-book-image">
                                    {quickViewBook.imageUrl ? (
                                        <img
                                            src={quickViewBook.imageUrl}
                                            alt={quickViewBook.title}
                                            className="modal-img"
                                        />
                                    ) : (
                                        <div className="modal-placeholder">
                                            <BookOpen size={64} />
                                        </div>
                                    )}
                                </div>
                                <div className="modal-thumbnails">
                                    {/* Thumbnail images would go here */}
                                </div>
                            </div>

                            <div className="modal-info-section">
                                <div className="modal-header">
                                    <h2 className="modal-title">{quickViewBook.title}</h2>
                                    <p className="modal-author">by {quickViewBook.author}</p>
                                </div>

                                <div className="modal-rating-section">
                                    <div className="modal-stars">
                                        {renderStars(quickViewBook.rating)}
                                        <span className="modal-rating-value">
                                            {quickViewBook.rating || 'N/A'}
                                        </span>
                                    </div>
                                    <span className="modal-rating-count">
                                        ({quickViewBook.ratingCount || 0} customer reviews)
                                    </span>
                                </div>

                                <div className="modal-pricing">
                                    {quickViewBook.originalPrice && quickViewBook.price && (
                                        <div className="modal-original-price">
                                            <span>M.R.P.: </span>
                                            <span className="strikethrough">₹{quickViewBook.originalPrice.toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div className="modal-current-price">
                                        <span className="price">₹{quickViewBook.price?.toFixed(2) || 'Free'}</span>
                                        {quickViewBook.originalPrice && quickViewBook.price && (
                                            <span className="modal-savings">
                                                Save ₹{calculateSavings(quickViewBook.originalPrice, quickViewBook.price).amount}
                                            </span>
                                        )}
                                    </div>
                                    <div className="modal-inclusive">
                                        Inclusive of all taxes
                                    </div>
                                </div>

                                <div className="modal-features">
                                    {quickViewBook.freeDelivery && (
                                        <div className="feature-item">
                                            <Truck size={16} />
                                            <span>FREE delivery</span>
                                        </div>
                                    )}
                                    <div className="feature-item">
                                        <Shield size={16} />
                                        <span>Secure transaction</span>
                                    </div>
                                    <div className="feature-item">
                                        <Clock size={16} />
                                        <span>30-day returns</span>
                                    </div>
                                </div>

                                <div className="modal-actions">
                                    <button className="modal-add-to-cart">
                                        Add to Cart
                                    </button>
                                    <button className="modal-buy-now">
                                        Buy Now
                                    </button>
                                    <button
                                        className={`modal-wishlist ${wishlist.has(quickViewBook.id || quickViewBook._id) ? 'active' : ''}`}
                                        onClick={(e) => toggleWishlist(quickViewBook.id || quickViewBook._id, e)}
                                    >
                                        <Heart size={20} />
                                        {wishlist.has(quickViewBook.id || quickViewBook._id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                    </button>
                                </div>

                                <div className="modal-description-section">
                                    <h4>Description</h4>
                                    <p className="modal-description">
                                        {quickViewBook.description || 'No description available.'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Content;