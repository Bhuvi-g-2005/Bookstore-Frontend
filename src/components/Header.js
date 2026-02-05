import React, { useState, useEffect } from 'react';
import { ShoppingCart, Heart, User, HelpCircle, Book, Menu, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BookstoreHeader() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [logoError, setLogoError] = useState(false);
    const [categories, setCategories] = useState([]);
    const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
    const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const LOGO_PATH = 'src/components/logo.jpeg';
    const USE_IMAGE_LOGO = true;

    useEffect(() => {
        fetchMainCategories();
    }, []);

    const fetchMainCategories = async () => {
        try {
            setIsLoading(true);
            setError(null);

            console.log('Fetching main categories from API...');

            const response = await fetch('http://localhost:2026/api/categories/main', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            console.log('Response status:', response.status);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('Main categories data received:', data);

            if (!Array.isArray(data)) {
                console.error('Expected array but got:', typeof data);
                throw new Error('Invalid data format received from API');
            }

            const processedCategories = data.map(category => ({
                id: category.id,
                name: category.name,
                description: category.description || ''
            }));

            console.log('Processed main categories:', processedCategories);
            setCategories(processedCategories);

        } catch (error) {
            console.error('Error fetching main categories:', error);
            setError(error.message);
            setCategories([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLoginClick = () => {
        navigate('/userlogin');
    };

    const handleAccountClick = () => {
        const userPhone = localStorage.getItem('bookstoreuser');
        if (userPhone) {
            navigate('/account');
        } else {
            navigate('/userlogin');
        }
    };

    const handleLogoClick = () => {
        navigate('/');
    };

    const handleHelpClick = () => {
        navigate('/help');
    };

    const handleLogoError = () => {
        setLogoError(true);
    };

    const handleCategoryClick = (categoryId, categoryName) => {
        console.log('Main category clicked:', categoryId, categoryName);
        navigate(`/category/${categoryId}`, { state: { categoryName, isMainCategory: true } });
        setIsCategoriesOpen(false);
        setIsMobileCategoriesOpen(false);
        setMobileMenuOpen(false);
    };

    const handleRetryFetch = () => {
        fetchMainCategories();
    };

    return (
        <>
            <style jsx>{`
                .header-container {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
                    box-shadow: 0 4px 6px rgba(101, 67, 33, 0.2);
                    position: sticky;
                    top: 0;
                    z-index: 1000;
                    width: 100%;
                    height: 100px;
                }

                .header-content {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }

                .header-inner {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    height: 5rem;
                }

                .logo-section {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    cursor: pointer;
                    transition: transform 0.3s ease;
                }

                .logo-section:hover {
                    transform: scale(1.02);
                }

                .logo-image {
                    height: 3rem;
                    width: auto;
                    max-width: 3rem;
                    object-fit: contain;
                    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
                    transition: filter 0.3s ease;
                }

                .logo-section:hover .logo-image {
                    filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4)) brightness(1.1);
                }

                .logo-icon {
                    height: 2rem;
                    width: 2rem;
                    color: #F4A460;
                    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
                    transition: all 0.3s ease;
                }

                .logo-section:hover .logo-icon {
                    filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4));
                    color: #FFD700;
                }

                .brand-name {
                    font-size: 2.0rem;
                    font-weight: 700;
                    letter-spacing: 0.5px;
                    background: linear-gradient(45deg, #FFF8DC, #F4A460);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    transition: all 0.3s ease;
                }

                .logo-section:hover .brand-name {
                    background: linear-gradient(45deg, #FFFFFF, #FFD700);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .desktop-nav {
                    display: none;
                }

                @media (min-width: 768px) {
                    .desktop-nav {
                        display: flex;
                        align-items: center;
                        gap: 2.0rem;
                    }
                }

                .nav-link {
                    color: #FFF8DC;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    position: relative;
                    padding: 0.5rem 0;
                    text-decoration: none;
                }

                .nav-link:hover {
                    color: #F4A460;
                    transform: translateY(-1px);
                }

                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: linear-gradient(to right, #F4A460, #D2691E);
                    transition: width 0.3s ease;
                }

                .nav-link:hover::after {
                    width: 100%;
                }

                .nav-link-with-icon {
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                }

                .categories-dropdown {
                    position: relative;
                }

                .categories-toggle {
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                    background: none;
                    border: none;
                    color: #FFF8DC;
                    font-weight: 500;
                    font-size: 1rem;
                    cursor: pointer;
                    padding: 0.5rem 0;
                    transition: all 0.3s ease;
                    position: relative;
                }

                .categories-toggle:hover {
                    color: #F4A460;
                    transform: translateY(-1px);
                }

                .categories-toggle::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: linear-gradient(to right, #F4A460, #D2691E);
                    transition: width 0.3s ease;
                }

                .categories-toggle:hover::after {
                    width: 100%;
                }

                .dropdown-menu {
                    position: absolute;
                    top: 100%;
                    left: 0;
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
                    border-radius: 0.5rem;
                    box-shadow: 0 4px 6px rgba(101, 67, 33, 0.2);
                    min-width: 250px;
                    max-height: 400px;
                    overflow-y: auto;
                    z-index: 1000;
                    margin-top: 0.5rem;
                    border: 1px solid #D2B48C;
                }

                .dropdown-item {
                    color: #FFF8DC;
                    padding: 0.75rem 1rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border-bottom: 1px solid rgba(255, 248, 220, 0.1);
                    text-decoration: none;
                    display: block;
                }

                .dropdown-item:last-child {
                    border-bottom: none;
                }

                .dropdown-item:hover {
                    background: rgba(255, 248, 220, 0.1);
                    color: #F4A460;
                    transform: translateX(4px);
                }

                .dropdown-category-name {
                    font-weight: 600;
                    font-size: 0.95rem;
                }

                .dropdown-category-description {
                    font-size: 0.75rem;
                    color: #F4A460;
                    margin-top: 0.25rem;
                    opacity: 0.9;
                    line-height: 1.3;
                }

                .loading-spinner {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 1rem;
                    color: #FFF8DC;
                }

                .spinner {
                    width: 1rem;
                    height: 1rem;
                    border: 2px solid rgba(255, 248, 220, 0.3);
                    border-top-color: #FFF8DC;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin-right: 0.5rem;
                }

                @keyframes spin {
                    to {
                        transform: rotate(360deg);
                    }
                }

                .no-categories {
                    padding: 1rem;
                    color: #FFF8DC;
                    text-align: center;
                }

                .error-message {
                    padding: 1rem;
                    color: #FFB6C1;
                    text-align: center;
                    font-size: 0.875rem;
                }

                .retry-button {
                    background: linear-gradient(135deg, #FFF8DC 0%, #FFFAF0 100%);
                    border: 2px solid #D2B48C;
                    padding: 0.5rem 1rem;
                    font-weight: 600;
                    color: #8B4513;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-top: 0.5rem;
                    font-size: 0.875rem;
                }

                .retry-button:hover {
                    transform: translateY(-2px);
                    background: linear-gradient(135deg, #FFFFFF 0%, #FFF8DC 100%);
                    border-color: #C19A6B;
                }

                .desktop-actions {
                    display: none;
                }

                @media (min-width: 768px) {
                    .desktop-actions {
                        display: flex;
                        align-items: center;
                        gap: 1.5rem;
                    }
                }

                .action-link {
                    color: #FFF8DC;
                    transition: all 0.3s ease;
                    position: relative;
                    cursor: pointer;
                    text-decoration: none;
                }

                .action-link:hover {
                    color: #F4A460;
                    transform: translateY(-1px);
                }

                .action-link-with-text {
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                }

                .action-text {
                    font-size: 0.875rem;
                }

                .badge {
                    position: absolute;
                    top: -0.5rem;
                    right: -0.5rem;
                    background: linear-gradient(135deg, #D2691E 0%, #B8860B 100%);
                    color: #FFF8DC;
                    font-size: 0.75rem;
                    border-radius: 50%;
                    height: 1rem;
                    width: 1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 600;
                    box-shadow: 0 2px 4px rgba(101, 67, 33, 0.3);
                }

                .cart-badge {
                    background: linear-gradient(135deg, #CD853F 0%, #8B6914 100%);
                }

                .login-button {
                    background: linear-gradient(135deg, #FFF8DC 0%, #FFFAF0 100%);
                    border: 2px solid #D2B48C;
                    padding: 0.5rem 1.5rem;
                    font-weight: 600;
                    color: #8B4513;
                    border-radius: 1.5rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 2px 4px rgba(101, 67, 33, 0.2);
                }

                .login-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 8px rgba(101, 67, 33, 0.3);
                    background: linear-gradient(135deg, #FFFFFF 0%, #FFF8DC 100%);
                    border-color: #C19A6B;
                }

                .mobile-menu-button {
                    display: block;
                    color: #FFF8DC;
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 0.5rem;
                    transition: all 0.3s ease;
                }

                @media (min-width: 768px) {
                    .mobile-menu-button {
                        display: none;
                    }
                }

                .mobile-menu-button:hover {
                    transform: scale(1.1);
                    color: #F4A460;
                }

                .mobile-menu {
                    display: block;
                    padding: 1rem 0;
                    border-top: 1px solid rgba(255, 248, 220, 0.2);
                    background: rgba(139, 69, 19, 0.95);
                    backdrop-filter: blur(10px);
                }

                @media (min-width: 768px) {
                    .mobile-menu {
                        display: none;
                    }
                }

                .mobile-nav {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .mobile-link {
                    color: #FFF8DC;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    text-decoration: none;
                    display: block;
                }

                .mobile-link:hover {
                    color: #F4A460;
                    background: rgba(244, 164, 96, 0.1);
                    transform: translateX(4px);
                }

                .mobile-link-with-icon {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .mobile-login-button {
                    background: linear-gradient(135deg, #FFF8DC 0%, #FFFAF0 100%);
                    border: 2px solid #D2B48C;
                    padding: 0.75rem;
                    font-weight: 600;
                    color: #8B4513;
                    border-radius: 0.75rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-top: 0.5rem;
                    width: 100%;
                    text-align: center;
                }

                .mobile-login-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 8px rgba(101, 67, 33, 0.3);
                    background: linear-gradient(135deg, #FFFFFF 0%, #FFF8DC 100%);
                }

                .mobile-categories-toggle {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    width: 100%;
                    background: none;
                    border: none;
                    color: #FFF8DC;
                    font-weight: 500;
                    font-size: 1rem;
                    cursor: pointer;
                    padding: 0.5rem;
                    border-radius: 0.5rem;
                    transition: all 0.3s ease;
                    text-align: left;
                }

                .mobile-categories-toggle:hover {
                    color: #F4A460;
                    background: rgba(244, 164, 96, 0.1);
                }

                .mobile-categories-content {
                    background: rgba(139, 69, 19, 0.8);
                    border-radius: 0.5rem;
                    margin: 0.5rem 0;
                    max-height: 300px;
                    overflow-y: auto;
                    border: 1px solid rgba(255, 248, 220, 0.2);
                }

                .mobile-category-item {
                    color: #FFF8DC;
                    padding: 0.75rem 1rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border-bottom: 1px solid rgba(255, 248, 220, 0.1);
                    text-decoration: none;
                    display: block;
                }

                .mobile-category-item:last-child {
                    border-bottom: none;
                }

                .mobile-category-item:hover {
                    background: rgba(255, 248, 220, 0.1);
                    color: #F4A460;
                    transform: translateX(4px);
                }

                .mobile-category-name {
                    font-weight: 600;
                    font-size: 0.95rem;
                }

                .mobile-category-description {
                    font-size: 0.75rem;
                    color: #F4A460;
                    margin-top: 0.25rem;
                    opacity: 0.9;
                    line-height: 1.3;
                }

                .clickable {
                    cursor: pointer;
                }

                @media (max-width: 640px) {
                    .logo-image {
                        height: 2.5rem;
                        max-width: 2.5rem;
                    }

                    .logo-icon {
                        height: 1.75rem;
                        width: 1.75rem;
                    }

                    .brand-name {
                        font-size: 1.5rem;
                    }
                }

                @media (max-width: 480px) {
                    .brand-name {
                        font-size: 1.25rem;
                    }
                }
            `}</style>

            <header className="header-container">
                <div className="header-content">
                    <div className="header-inner">
                        <div className="logo-section" onClick={handleLogoClick}>
                            {USE_IMAGE_LOGO && !logoError ? (
                                <img
                                    src={LOGO_PATH}
                                    alt="Venkateshwara Bookstore Logo"
                                    className="logo-image"
                                    onError={handleLogoError}
                                />
                            ) : (
                                <Book className="logo-icon" />
                            )}
                            <span className="brand-name">Venkateshwara Bookstore</span>
                        </div>

                        <nav className="desktop-nav">
                            <div className="categories-dropdown"
                                onMouseEnter={() => setIsCategoriesOpen(true)}
                                onMouseLeave={() => setIsCategoriesOpen(false)}>
                                <button className="categories-toggle">
                                    Categories
                                    {isCategoriesOpen ?
                                        <ChevronUp className="h-4 w-4" /> :
                                        <ChevronDown className="h-4 w-4" />
                                    }
                                </button>

                                {isCategoriesOpen && (
                                    <div className="dropdown-menu">
                                        {isLoading ? (
                                            <div className="loading-spinner">
                                                <span className="spinner"></span>
                                                Loading categories...
                                            </div>
                                        ) : error ? (
                                            <div className="error-message">
                                                <div>Failed to load categories</div>
                                                <div style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                                                    {error}
                                                </div>
                                                <button
                                                    className="retry-button"
                                                    onClick={handleRetryFetch}
                                                >
                                                    Retry
                                                </button>
                                            </div>
                                        ) : categories.length > 0 ? (
                                            categories.map((category) => (
                                                <div
                                                    key={category.id}
                                                    className="dropdown-item"
                                                    onClick={() => handleCategoryClick(category.id, category.name)}
                                                >
                                                    <div className="dropdown-category-name">
                                                        {category.name}
                                                    </div>
                                                    {category.description && (
                                                        <div className="dropdown-category-description">
                                                            {category.description}
                                                        </div>
                                                    )}
                                                </div>
                                            ))
                                        ) : (
                                            <div className="no-categories">
                                                No categories available
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <a href="#new-arrivals" className="nav-link">
                                New Arrivals
                            </a>
                            <div onClick={handleHelpClick} className="nav-link nav-link-with-icon clickable">
                                <HelpCircle className="h-4 w-4" />
                                <span>Help</span>
                            </div>
                            <div onClick={handleAccountClick} className="nav-link nav-link-with-icon clickable">
                                <User className="h-4 w-4" />
                                <span>Account</span>
                            </div>
                        </nav>

                        <div className="desktop-actions">
                            <a href="#wishlist" className="action-link relative">
                                <Heart className="h-5 w-5" />
                                <span className="badge">3</span>
                            </a>
                            <a href="#cart" className="action-link relative">
                                <ShoppingCart className="h-5 w-5" />
                                <span className="badge cart-badge">2</span>
                            </a>
                            <button className="login-button" onClick={handleLoginClick}>
                                Login / Sign Up
                            </button>
                        </div>

                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="mobile-menu-button"
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>

                    {mobileMenuOpen && (
                        <div className="mobile-menu">
                            <nav className="mobile-nav">
                                <button
                                    className="mobile-categories-toggle"
                                    onClick={() => setIsMobileCategoriesOpen(!isMobileCategoriesOpen)}
                                >
                                    <span>Categories</span>
                                    {isMobileCategoriesOpen ?
                                        <ChevronUp className="h-4 w-4" /> :
                                        <ChevronDown className="h-4 w-4" />
                                    }
                                </button>

                                {isMobileCategoriesOpen && (
                                    <div className="mobile-categories-content">
                                        {isLoading ? (
                                            <div className="loading-spinner" style={{ padding: '1rem' }}>
                                                <span className="spinner"></span>
                                                Loading categories...
                                            </div>
                                        ) : error ? (
                                            <div className="error-message" style={{ padding: '1rem' }}>
                                                <div>Failed to load categories</div>
                                                <div style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                                                    {error}
                                                </div>
                                                <button
                                                    className="retry-button"
                                                    onClick={handleRetryFetch}
                                                    style={{ marginTop: '0.5rem' }}
                                                >
                                                    Retry
                                                </button>
                                            </div>
                                        ) : categories.length > 0 ? (
                                            categories.map((category) => (
                                                <div
                                                    key={category.id}
                                                    className="mobile-category-item"
                                                    onClick={() => handleCategoryClick(category.id, category.name)}
                                                >
                                                    <div className="mobile-category-name">
                                                        {category.name}
                                                    </div>
                                                    {category.description && (
                                                        <div className="mobile-category-description">
                                                            {category.description}
                                                        </div>
                                                    )}
                                                </div>
                                            ))
                                        ) : (
                                            <div className="no-categories" style={{ padding: '1rem' }}>
                                                No categories available
                                            </div>
                                        )}
                                    </div>
                                )}

                                <a href="#new-arrivals" className="mobile-link">
                                    New Arrivals
                                </a>
                                <div onClick={handleHelpClick} className="mobile-link mobile-link-with-icon clickable">
                                    <HelpCircle className="h-4 w-4" />
                                    <span>Help</span>
                                </div>
                                <div className="mobile-link mobile-link-with-icon clickable" onClick={handleAccountClick}>
                                    <User className="h-5 w-5" />
                                    <span>Account</span>
                                </div>
                                <a href="#wishlist" className="mobile-link mobile-link-with-icon">
                                    <Heart className="h-5 w-5" />
                                    <span>Wishlist (3)</span>
                                </a>
                                <a href="#cart" className="mobile-link mobile-link-with-icon">
                                    <ShoppingCart className="h-5 w-5" />
                                    <span>Cart (2)</span>
                                </a>
                                <button className="mobile-login-button" onClick={handleLoginClick}>
                                    Login / Sign Up
                                </button>
                            </nav>
                        </div>
                    )}
                </div>
            </header>
        </>
    );
}