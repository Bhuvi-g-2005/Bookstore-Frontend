// ViewInventory.js - View and manage book inventory
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Filter, Package, Trash2 } from 'lucide-react';

const ViewInventory = () => {
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedSubCategory, setSelectedSubCategory] = useState('all');
    const [selectedSubCategory2, setSelectedSubCategory2] = useState('all');
    const [sortBy, setSortBy] = useState('category');

    // Alert states
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertType, setAlertType] = useState('');

    // API Base URL
    const API_BASE_URL = 'http://localhost:2026';

    // Show popup alert
    const showPopupAlert = (message, type = 'info') => {
        setAlertMessage(message);
        setAlertType(type);
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
    };

    // Fetch categories
    const fetchCategories = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/categories`);
            if (!response.ok) throw new Error('Failed to fetch categories');
            const data = await response.json();
            console.log('Fetched categories:', data);
            setCategories(data);
        } catch (err) {
            console.error('Error fetching categories:', err);
            showPopupAlert('Failed to load categories', 'error');
        }
    };

    // Fetch books
    const fetchBooks = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch(`${API_BASE_URL}/api/books`);

            if (!response.ok) {
                throw new Error('Failed to fetch books');
            }

            const data = await response.json();
            console.log('Fetched books:', data);
            setBooks(data);

        } catch (err) {
            console.error('Error fetching books:', err);
            setError(err.message);
            showPopupAlert(err.message, 'error');
            setBooks([]);
        } finally {
            setLoading(false);
        }
    };

    // Initial load
    useEffect(() => {
        fetchCategories();
        fetchBooks();
    }, []);

    // Handle stock update (add to stock)
    const handleInStock = async (bookId) => {
        const stockToAdd = prompt('Enter quantity to add to stock:');

        if (!stockToAdd) return;

        if (isNaN(stockToAdd) || parseInt(stockToAdd) <= 0) {
            showPopupAlert('Please enter a valid positive number', 'error');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/books/${bookId}/stock`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    action: 'add',
                    quantity: parseInt(stockToAdd)
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to update stock');
            }

            const result = await response.json();
            showPopupAlert(`Stock updated successfully! New stock: ${result.newStock}`, 'success');
            await fetchBooks();

        } catch (err) {
            console.error('Error updating stock:', err);
            showPopupAlert(err.message, 'error');
        }
    };

    // Handle restock
    const handleRestock = async (bookId) => {
        const restockAmount = prompt('Enter restock quantity:');

        if (!restockAmount) return;

        if (isNaN(restockAmount) || parseInt(restockAmount) <= 0) {
            showPopupAlert('Please enter a valid positive number', 'error');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/books/${bookId}/restock`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    quantity: parseInt(restockAmount)
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to restock');
            }

            const result = await response.json();
            showPopupAlert(`Book restocked successfully! New stock: ${result.newStock}`, 'success');
            await fetchBooks();

        } catch (err) {
            console.error('Error restocking book:', err);
            showPopupAlert(err.message, 'error');
        }
    };

    // Handle delete
    const handleDelete = async (bookId, bookTitle) => {
        if (!window.confirm(`Are you sure you want to delete "${bookTitle}"?`)) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/books/${bookId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to delete book');
            }

            showPopupAlert('Book deleted successfully', 'success');
            await fetchBooks();

        } catch (err) {
            console.error('Error deleting book:', err);
            showPopupAlert(err.message, 'error');
        }
    };

    // Get unique main categories from fetched categories
    const getMainCategories = () => {
        const uniqueMainCategories = [...new Set(categories.map(cat => cat.mainCategory))];
        return uniqueMainCategories.map(name => ({
            id: name,
            name: name
        }));
    };

    // Get subcategories based on selected main category
    const getSubCategories = () => {
        if (selectedCategory === 'all' || !categories.length) return [];

        // Get all categories that match the selected main category
        const matchingCategories = categories.filter(cat => cat.mainCategory === selectedCategory);

        // Extract unique subcategory1 values
        const uniqueSubCategories = [...new Set(matchingCategories.map(cat => cat.subcategory1).filter(Boolean))];

        return uniqueSubCategories.map(name => ({
            name: name
        }));
    };

    // Get subcategories2 based on selected subcategory
    const getSubCategories2 = () => {
        if (selectedSubCategory === 'all' || !categories.length) return [];

        // Get all categories that match the selected main category and subcategory1
        const matchingCategories = categories.filter(cat =>
            cat.mainCategory === selectedCategory &&
            cat.subcategory1 === selectedSubCategory
        );

        // Extract unique subcategory2 values
        const uniqueSubCategories2 = [...new Set(matchingCategories.map(cat => cat.subcategory2).filter(Boolean))];

        return uniqueSubCategories2;
    };

    // Get category display name for a book
    const getCategoryDisplayName = (categoryId) => {
        const category = categories.find(cat => cat.id === categoryId);
        if (!category) return categoryId;

        let display = category.mainCategory;
        if (category.subcategory1) display += ` → ${category.subcategory1}`;
        if (category.subcategory2) display += ` → ${category.subcategory2}`;

        return display;
    };

    // Filter and sort books
    const getFilteredAndSortedBooks = () => {
        let filtered = books.filter(book => {
            // Search filter
            const matchesSearch =
                book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.author?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.isbn?.toLowerCase().includes(searchTerm.toLowerCase());

            // Get book's category details
            const bookCategory = categories.find(cat => cat.id === book.category);

            // Category filters
            let matchesCategory = selectedCategory === 'all';
            let matchesSubCategory = selectedSubCategory === 'all';
            let matchesSubCategory2 = selectedSubCategory2 === 'all';

            if (bookCategory) {
                if (selectedCategory !== 'all') {
                    matchesCategory = bookCategory.mainCategory === selectedCategory;
                }

                if (selectedSubCategory !== 'all') {
                    matchesSubCategory = bookCategory.subcategory1 === selectedSubCategory;
                }

                if (selectedSubCategory2 !== 'all') {
                    matchesSubCategory2 = bookCategory.subcategory2 === selectedSubCategory2;
                }
            }

            return matchesSearch && matchesCategory && matchesSubCategory && matchesSubCategory2;
        });

        // Sort books
        filtered.sort((a, b) => {
            const categoryA = categories.find(cat => cat.id === a.category);
            const categoryB = categories.find(cat => cat.id === b.category);

            switch (sortBy) {
                case 'category':
                    return (categoryA?.mainCategory || '').localeCompare(categoryB?.mainCategory || '');
                case 'subcategory':
                    return (categoryA?.subcategory1 || '').localeCompare(categoryB?.subcategory1 || '');
                case 'subcategory2':
                    return (categoryA?.subcategory2 || '').localeCompare(categoryB?.subcategory2 || '');
                case 'author':
                    return (a.author || '').localeCompare(b.author || '');
                case 'limitedstock':
                    return a.stock - b.stock;
                case 'outofstock':
                    return (a.stock === 0 ? -1 : 1) - (b.stock === 0 ? -1 : 1);
                case 'notsoldforlongtime':
                    const dateA = new Date(a.lastSoldDate || 0);
                    const dateB = new Date(b.lastSoldDate || 0);
                    return dateA - dateB;
                default:
                    return 0;
            }
        });

        return filtered;
    };

    const filteredBooks = getFilteredAndSortedBooks();

    // Get stock status
    const getStockStatus = (stock) => {
        if (stock === 0) return { text: 'Out of Stock', color: '#f44336', bg: '#ffebee' };
        if (stock <= 5) return { text: 'Low Stock', color: '#ff9800', bg: '#fff3e0' };
        if (stock <= 20) return { text: 'Limited Stock', color: '#ffc107', bg: '#fffde7' };
        return { text: 'In Stock', color: '#4caf50', bg: '#e8f5e9' };
    };

    return (
        <>
            <style jsx>{`
                .inventory-container {
                    min-height: 100vh;
                    background: #FFFFFF;
                    padding: 2rem;
                    position: relative;
                }

                .inventory-container::before {
                    content: '';
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4A574' fill-opacity='0.03'%3E%3Cpath d='M0 0h80v80H0z'/%3E%3Cpath d='M20 20h40v40H20z'/%3E%3C/g%3E%3C/svg%3E");
                    pointer-events: none;
                }

                .content-wrapper {
                    position: relative;
                    z-index: 1;
                    max-width: 1400px;
                    margin: 0 auto;
                }

                .header {
                    background: linear-gradient(145deg, #8B6F47 0%, #6B5538 100%);
                    padding: 1.5rem 2rem;
                    border-radius: 16px;
                    margin-bottom: 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 20px 60px rgba(107, 85, 56, 0.4);
                    border: 3px solid #A0826D;
                }

                .header-left {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .back-button {
                    background: rgba(255, 255, 255, 0.15);
                    border: 2px solid rgba(255, 255, 255, 0.2);
                    color: #FFF8E7;
                    padding: 0.5rem 1rem;
                    border-radius: 12px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.3s;
                    font-weight: 600;
                }

                .back-button:hover {
                    background: rgba(255, 255, 255, 0.25);
                    transform: translateX(-3px);
                }

                .header-title {
                    color: #FFF8E7;
                    margin: 0;
                    font-size: 1.8rem;
                    font-weight: 700;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
                }

                .header-subtitle {
                    color: #E8D4B8;
                    margin: 0;
                    font-size: 0.9rem;
                }

                .stats-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 1rem;
                    margin-bottom: 2rem;
                }

                .stat-card {
                    background: white;
                    padding: 1.5rem;
                    border-radius: 12px;
                    border: 2px solid #D4A574;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                }

                .stat-value {
                    font-size: 2rem;
                    font-weight: 700;
                    color: #8B6F47;
                    margin: 0;
                }

                .stat-label {
                    color: #6B5538;
                    font-size: 0.9rem;
                    margin: 0.5rem 0 0 0;
                }

                .filters-container {
                    background: white;
                    padding: 1.5rem;
                    border-radius: 12px;
                    margin-bottom: 2rem;
                    border: 2px solid #D4A574;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                }

                .filters-row {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 1fr;
                    gap: 1rem;
                    margin-bottom: 1rem;
                }

                .sort-row {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1rem;
                }

                .filter-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .filter-label {
                    color: #5D4037;
                    font-size: 0.875rem;
                    font-weight: 600;
                }

                .search-input, .filter-select {
                    padding: 0.75rem;
                    border: 2px solid #D4A574;
                    border-radius: 8px;
                    font-size: 0.875rem;
                    background: #FFFAF0;
                    color: #5D4037;
                    transition: all 0.3s;
                }

                .search-input:focus, .filter-select:focus {
                    outline: none;
                    border-color: #8B6F47;
                    box-shadow: 0 0 0 3px rgba(139, 111, 71, 0.1);
                }

                .books-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                }

                .book-card {
                    background: white;
                    border-radius: 12px;
                    overflow: hidden;
                    border: 2px solid #D4A574;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                    transition: all 0.3s;
                }

                .book-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
                }

                .book-image-container {
                    position: relative;
                    width: 100%;
                    height: 250px;
                    background: linear-gradient(145deg, #8B6F47 0%, #6B5538 100%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .book-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .no-image {
                    color: #E8D4B8;
                    font-size: 3rem;
                }

                .stock-badge {
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    padding: 0.5rem 1rem;
                    border-radius: 20px;
                    font-size: 0.75rem;
                    font-weight: 600;
                    text-transform: uppercase;
                }

                .book-details {
                    padding: 1.5rem;
                }

                .book-title {
                    color: #5D4037;
                    font-size: 1.1rem;
                    font-weight: 700;
                    margin: 0 0 0.5rem 0;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .book-author {
                    color: #8B6F47;
                    font-size: 0.9rem;
                    margin: 0 0 0.5rem 0;
                }

                .book-category {
                    color: #6B5538;
                    font-size: 0.85rem;
                    margin: 0 0 1rem 0;
                }

                .book-info-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 0.75rem;
                    margin-bottom: 1rem;
                    padding: 1rem;
                    background: #FFFAF0;
                    border-radius: 8px;
                }

                .info-item {
                    display: flex;
                    flex-direction: column;
                }

                .info-label {
                    color: #6B5538;
                    font-size: 0.75rem;
                    font-weight: 600;
                    margin-bottom: 0.25rem;
                }

                .info-value {
                    color: #5D4037;
                    font-size: 0.9rem;
                    font-weight: 500;
                }

                .book-actions {
                    display: flex;
                    gap: 0.5rem;
                }

                .action-btn {
                    flex: 1;
                    padding: 0.75rem;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: 600;
                    font-size: 0.875rem;
                    transition: all 0.3s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                }

                .instock-btn {
                    background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
                    color: white;
                }

                .instock-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 8px rgba(76, 175, 80, 0.3);
                }

                .restock-btn {
                    background: linear-gradient(135deg, #2196F3 0%, #1976D2 100%);
                    color: white;
                }

                .restock-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 8px rgba(33, 150, 243, 0.3);
                }

                .delete-btn {
                    background: linear-gradient(135deg, #f44336 0%, #d32f2f 100%);
                    color: white;
                }

                .delete-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 8px rgba(244, 67, 54, 0.3);
                }

                .alert-popup {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 1rem 1.5rem;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    z-index: 10000;
                    min-width: 300px;
                    animation: slideInRight 0.3s ease-out;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    font-weight: 500;
                }

                .alert-popup.success {
                    background: #d4edda;
                    border: 1px solid #c3e6cb;
                    color: #155724;
                }

                .alert-popup.error {
                    background: #f8d7da;
                    border: 1px solid #f5c6cb;
                    color: #721c24;
                }

                @keyframes slideInRight {
                    from {
                        opacity: 0;
                        transform: translateX(100%);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                .loading-container {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    min-height: 400px;
                    gap: 1rem;
                }

                .loading-spinner {
                    width: 50px;
                    height: 50px;
                    border: 5px solid #E8D4B8;
                    border-top-color: #8B6F47;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }

                .loading-text {
                    color: #8B6F47;
                    font-weight: 600;
                }

                @keyframes spin {
                    to { transform: rotate(360deg); }
                }

                .no-data {
                    text-align: center;
                    padding: 3rem;
                    color: #6B5538;
                }

                .error-container {
                    text-align: center;
                    padding: 3rem;
                    color: #f44336;
                }

                @media (max-width: 768px) {
                    .inventory-container {
                        padding: 1rem;
                    }

                    .filters-row {
                        grid-template-columns: 1fr;
                    }
                    
                    .books-grid {
                        grid-template-columns: 1fr;
                    }
                    
                    .book-actions {
                        flex-direction: column;
                    }

                    .stats-container {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
            `}</style>

            <div className="inventory-container">
                {/* Alert Popup */}
                {showAlert && (
                    <div className={`alert-popup ${alertType}`}>
                        <span>{alertType === 'success' ? '✅' : '❌'}</span>
                        <span>{alertMessage}</span>
                    </div>
                )}

                <div className="content-wrapper">
                    {/* Header */}
                    <div className="header">
                        <div className="header-left">
                            <button className="back-button" onClick={() => navigate(-1)}>
                                <ArrowLeft size={20} />
                                Back
                            </button>
                            <div>
                                <h1 className="header-title">Inventory Management</h1>
                                <p className="header-subtitle">Browse and manage your book collection</p>
                            </div>
                        </div>
                    </div>

                    {/* Statistics */}
                    <div className="stats-container">
                        <div className="stat-card">
                            <p className="stat-value">{books.length}</p>
                            <p className="stat-label">Total Books</p>
                        </div>
                        <div className="stat-card">
                            <p className="stat-value">{books.filter(b => b.stock > 0).length}</p>
                            <p className="stat-label">In Stock</p>
                        </div>
                        <div className="stat-card">
                            <p className="stat-value">{books.filter(b => b.stock === 0).length}</p>
                            <p className="stat-label">Out of Stock</p>
                        </div>
                        <div className="stat-card">
                            <p className="stat-value">{books.filter(b => b.stock > 0 && b.stock <= 5).length}</p>
                            <p className="stat-label">Low Stock</p>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="filters-container">
                        <div className="filters-row">
                            <div className="filter-group">
                                <label className="filter-label">
                                    <Search size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                                    Search Books
                                </label>
                                <input
                                    type="text"
                                    className="search-input"
                                    placeholder="Search by title, author, ISBN..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="filter-group">
                                <label className="filter-label">Main Category</label>
                                <select
                                    className="filter-select"
                                    value={selectedCategory}
                                    onChange={(e) => {
                                        setSelectedCategory(e.target.value);
                                        setSelectedSubCategory('all');
                                        setSelectedSubCategory2('all');
                                    }}
                                >
                                    <option value="all">All Categories</option>
                                    {getMainCategories().map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="filter-group">
                                <label className="filter-label">Sub Category 1</label>
                                <select
                                    className="filter-select"
                                    value={selectedSubCategory}
                                    onChange={(e) => {
                                        setSelectedSubCategory(e.target.value);
                                        setSelectedSubCategory2('all');
                                    }}
                                    disabled={selectedCategory === 'all'}
                                >
                                    <option value="all">All Sub Categories</option>
                                    {getSubCategories().map(sub => (
                                        <option key={sub.name} value={sub.name}>{sub.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="filter-group">
                                <label className="filter-label">Sub Category 2</label>
                                <select
                                    className="filter-select"
                                    value={selectedSubCategory2}
                                    onChange={(e) => setSelectedSubCategory2(e.target.value)}
                                    disabled={selectedSubCategory === 'all'}
                                >
                                    <option value="all">All</option>
                                    {getSubCategories2().map(sub2 => (
                                        <option key={sub2} value={sub2}>{sub2}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="sort-row">
                            <div className="filter-group">
                                <label className="filter-label">
                                    <Filter size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                                    Sort By
                                </label>
                                <select
                                    className="filter-select"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="category">Category</option>
                                    <option value="subcategory">Sub Category</option>
                                    <option value="subcategory2">Sub Category 2</option>
                                    <option value="author">Author Name</option>
                                    <option value="limitedstock">Limited Stock (Lowest First)</option>
                                    <option value="outofstock">Out of Stock</option>
                                    <option value="notsoldforlongtime">Not Sold for Long Time</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Books Grid */}
                    {loading ? (
                        <div className="loading-container">
                            <div className="loading-spinner"></div>
                            <p className="loading-text">Loading inventory...</p>
                        </div>
                    ) : error ? (
                        <div className="error-container">
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
                            <h3>Error Loading Books</h3>
                            <p>{error}</p>
                            <button
                                className="action-btn restock-btn"
                                style={{ maxWidth: '200px', margin: '1rem auto' }}
                                onClick={fetchBooks}
                            >
                                Retry
                            </button>
                        </div>
                    ) : filteredBooks.length === 0 ? (
                        <div className="no-data">
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📚</div>
                            <h3>No books found</h3>
                            <p>
                                {books.length === 0
                                    ? 'Your inventory is empty. Start by adding some books!'
                                    : 'Try adjusting your filters to see more results.'}
                            </p>
                        </div>
                    ) : (
                        <div className="books-grid">
                            {filteredBooks.map((book) => {
                                const stockStatus = getStockStatus(book.stock);

                                return (
                                    <div key={book.id} className="book-card">
                                        <div className="book-image-container">
                                            {book.imageUrl ? (
                                                <img src={book.imageUrl} alt={book.title} className="book-image" />
                                            ) : (
                                                <div className="no-image">📖</div>
                                            )}
                                            <div
                                                className="stock-badge"
                                                style={{
                                                    background: stockStatus.bg,
                                                    color: stockStatus.color
                                                }}
                                            >
                                                {stockStatus.text}
                                            </div>
                                        </div>
                                        <div className="book-details">
                                            <h3 className="book-title">{book.title}</h3>
                                            <p className="book-author">by {book.author}</p>
                                            <p className="book-category">
                                                {getCategoryDisplayName(book.category)}
                                            </p>

                                            <div className="book-info-grid">
                                                <div className="info-item">
                                                    <span className="info-label">Price</span>
                                                    <span className="info-value">₹{book.price || 'N/A'}</span>
                                                </div>
                                                <div className="info-item">
                                                    <span className="info-label">Stock</span>
                                                    <span className="info-value">{book.stock} units</span>
                                                </div>
                                                <div className="info-item">
                                                    <span className="info-label">ISBN</span>
                                                    <span className="info-value">{book.isbn || 'N/A'}</span>
                                                </div>
                                                <div className="info-item">
                                                    <span className="info-label">Publisher</span>
                                                    <span className="info-value">{book.publisher || 'N/A'}</span>
                                                </div>
                                            </div>

                                            <div className="book-actions">
                                                <button
                                                    className="action-btn instock-btn"
                                                    onClick={() => handleInStock(book.id)}
                                                    title="Add stock"
                                                >
                                                    <Package size={16} />
                                                    In Stock
                                                </button>
                                                <button
                                                    className="action-btn restock-btn"
                                                    onClick={() => handleRestock(book.id)}
                                                    title="Restock book"
                                                >
                                                    <Package size={16} />
                                                    Restock
                                                </button>
                                                <button
                                                    className="action-btn delete-btn"
                                                    onClick={() => handleDelete(book.id, book.title)}
                                                    title="Delete book"
                                                >
                                                    <Trash2 size={16} />
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default ViewInventory;