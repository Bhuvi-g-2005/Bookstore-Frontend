import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AddBookDetails.css';

const AddBookDetails = () => {
    const navigate = useNavigate();
    const [bookData, setBookData] = useState({
        category: '',
        bookName: '',
        image: '',
        author: '',
        quantity: '',
        price: '',
        offers: '',
        description: ''
    });

    const [categories, setCategories] = useState([]);
    const [errors, setErrors] = useState({});
    const [imageError, setImageError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [categoriesLoading, setCategoriesLoading] = useState(true);

    // Fetch categories from API
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setCategoriesLoading(true);
                // Update the endpoint to match your backend
                const response = await fetch('http://localhost:2026/api/categories');

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                console.log('Fetched categories:', data); // Debug log
                setCategories(data);
            } catch (error) {
                console.error('Error fetching categories:', error);
                // Show user-friendly error
                alert('Failed to load categories. Please refresh the page or contact support.');
                setCategories([]);
            } finally {
                setCategoriesLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBookData({
            ...bookData,
            [name]: value
        });
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
        // Reset image error when image URL changes
        if (name === 'image' && imageError) {
            setImageError(false);
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!bookData.category) {
            newErrors.category = 'Category is required';
        }
        if (!bookData.bookName.trim()) {
            newErrors.bookName = 'Book name is required';
        }
        if (!bookData.author.trim()) {
            newErrors.author = 'Author name is required';
        }
        if (!bookData.quantity) {
            newErrors.quantity = 'Quantity is required';
        } else if (isNaN(bookData.quantity) || parseInt(bookData.quantity) < 0) {
            newErrors.quantity = 'Quantity must be a positive number';
        }
        if (!bookData.price) {
            newErrors.price = 'Price is required';
        } else if (isNaN(bookData.price) || parseFloat(bookData.price) < 0) {
            newErrors.price = 'Price must be a positive number';
        }
        if (!bookData.description.trim()) {
            newErrors.description = 'Description is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {
            setLoading(true);
            try {
                const formData = new FormData();
                formData.append('category', bookData.category);
                formData.append('bookName', bookData.bookName);
                formData.append('author', bookData.author);
                formData.append('quantity', bookData.quantity);
                formData.append('price', bookData.price);
                formData.append('offers', bookData.offers);
                formData.append('description', bookData.description);

                // Convert base64 preview back to file if needed
                const fileInput = document.getElementById('imageUpload');
                if (fileInput.files[0]) {
                    formData.append('image', fileInput.files[0]);
                }

                const response = await fetch('http://localhost:2026/api/books', {
                    method: 'POST',
                    body: formData
                });

                if (!response.ok) {
                    throw new Error('Failed to add book');
                }

                const result = await response.json();
                console.log(result);

                alert('Book added successfully!');
                handleClearForm();

            } catch (error) {
                console.error('Error adding book:', error);
                alert('Failed to add book. Please try again.');
            } finally {
                setLoading(false);
            }
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setBookData({
                    ...bookData,
                    image: reader.result
                });
                setImageError(false);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleImageError = () => {
        setImageError(true);
    };

    const handleClearForm = () => {
        setBookData({
            category: '',
            bookName: '',
            image: '',
            author: '',
            quantity: '',
            price: '',
            offers: '',
            description: ''
        });
        setErrors({});
        setImageError(false);

        // Clear file input
        const fileInput = document.getElementById('imageUpload');
        if (fileInput) {
            fileInput.value = '';
        }
    };

    const handleBackToAdmin = () => {
        navigate('/admindashboard');
    };

    // Get selected category details for display
    const getSelectedCategoryDetails = () => {
        if (!bookData.category) return null;
        const selected = categories.find(cat => cat.id === bookData.category);
        return selected;
    };

    const selectedCategory = getSelectedCategoryDetails();

    return (
        <div className="add-book-page">
            {/* Back to Admin Dashboard Button */}
            <div className="back-button-container">
                <button onClick={handleBackToAdmin} className="back-to-admin-btn">
                    <svg className="back-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M20 11H7.83L13.42 5.41L12 4L4 12L12 20L13.41 18.59L7.83 13H20V11Z" fill="currentColor" />
                    </svg>
                    Back to Admin Dashboard
                </button>
            </div>

            <div className="add-book-container">
                <header className="add-book-header">
                    <h1>Add New Book</h1>
                    <p>Enter the details of the book you want to add to the collection</p>
                </header>

                <div className="add-book-card">
                    <form onSubmit={handleSubmit} className="add-book-form">
                        {/* Category Field */}
                        <div className="form-group">
                            <label htmlFor="category">Category <span style={{ color: 'red' }}>*</span></label>
                            <div className="select-wrapper">
                                <select
                                    id="category"
                                    name="category"
                                    value={bookData.category}
                                    onChange={handleChange}
                                    className={errors.category ? 'error' : ''}
                                    disabled={categoriesLoading}
                                >
                                    <option value="">
                                        {categoriesLoading ? 'Loading categories...' : 'Select Category'}
                                    </option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.mainCategory}
                                            {category.subcategory1 && ` → ${category.subcategory1}`}
                                            {category.subcategory2 && ` → ${category.subcategory2}`}
                                        </option>
                                    ))}
                                </select>
                                {categoriesLoading && (
                                    <div className="select-loading">
                                        <span className="loading-spinner"></span>
                                    </div>
                                )}
                            </div>
                            {errors.category && <span className="error-message">{errors.category}</span>}

                            {/* Show selected category details */}
                            {selectedCategory && (
                                <div style={{
                                    marginTop: '0.5rem',
                                    padding: '0.75rem',
                                    backgroundColor: '#f0f9ff',
                                    borderRadius: '6px',
                                    fontSize: '0.875rem',
                                    color: '#0369a1'
                                }}>
                                    <strong>Selected:</strong> {selectedCategory.mainCategory}
                                    {selectedCategory.subcategory1 && ` → ${selectedCategory.subcategory1}`}
                                    {selectedCategory.subcategory2 && ` → ${selectedCategory.subcategory2}`}
                                </div>
                            )}

                            {/* No categories message */}
                            {!categoriesLoading && categories.length === 0 && (
                                <div style={{
                                    marginTop: '0.5rem',
                                    padding: '0.75rem',
                                    backgroundColor: '#fef3c7',
                                    borderRadius: '6px',
                                    fontSize: '0.875rem',
                                    color: '#92400e'
                                }}>
                                    No categories available. Please add categories first.
                                </div>
                            )}
                        </div>

                        {/* Book Name Field */}
                        <div className="form-group">
                            <label htmlFor="bookName">Book Name <span style={{ color: 'red' }}>*</span></label>
                            <input
                                type="text"
                                id="bookName"
                                name="bookName"
                                value={bookData.bookName}
                                onChange={handleChange}
                                placeholder="Enter book name"
                                className={errors.bookName ? 'error' : ''}
                            />
                            {errors.bookName && <span className="error-message">{errors.bookName}</span>}
                        </div>

                        {/* Image Field - Upload */}
                        <div className="form-group">
                            <label htmlFor="image">Book Image</label>

                            {/* Image Upload Option */}
                            <div className="image-upload-section">
                                <label htmlFor="imageUpload" className="upload-label">
                                    <svg className="upload-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <path d="M19 13C19.7 13 20.37 13.13 21 13.35V9L15 3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H13.35C13.13 20.37 13 19.7 13 19C13 15.69 15.69 13 19 13ZM14 4.5L19.5 10H14V4.5ZM23 18V20H15V18H23Z" fill="currentColor" />
                                    </svg>
                                    Upload Image
                                </label>
                                <input
                                    type="file"
                                    id="imageUpload"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="upload-input"
                                />
                            </div>

                            {/* Preview Image */}
                            {bookData.image && (
                                <div className="image-preview">
                                    <p className="preview-label">Preview:</p>
                                    <div className="preview-container">
                                        <img
                                            src={bookData.image}
                                            alt="Book preview"
                                            className="preview-image"
                                            onError={handleImageError}
                                        />
                                        {imageError && (
                                            <div className="image-error-overlay">
                                                <span>⚠️</span>
                                            </div>
                                        )}
                                    </div>
                                    {imageError && (
                                        <div className="image-error">
                                            Invalid image or failed to load
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Author Field */}
                        <div className="form-group">
                            <label htmlFor="author">Author <span style={{ color: 'red' }}>*</span></label>
                            <input
                                type="text"
                                id="author"
                                name="author"
                                value={bookData.author}
                                onChange={handleChange}
                                placeholder="Enter author name"
                                className={errors.author ? 'error' : ''}
                            />
                            {errors.author && <span className="error-message">{errors.author}</span>}
                        </div>

                        {/* Price Field */}
                        <div className="form-group">
                            <label htmlFor="price">Price <span style={{ color: 'red' }}>*</span></label>
                            <input
                                type="number"
                                id="price"
                                name="price"
                                value={bookData.price}
                                onChange={handleChange}
                                placeholder="Enter price"
                                min="0"
                                step="0.01"
                                className={errors.price ? 'error' : ''}
                            />
                            {errors.price && <span className="error-message">{errors.price}</span>}
                        </div>

                        {/* Quantity Field */}
                        <div className="form-group">
                            <label htmlFor="quantity">Quantity <span style={{ color: 'red' }}>*</span></label>
                            <input
                                type="number"
                                id="quantity"
                                name="quantity"
                                value={bookData.quantity}
                                onChange={handleChange}
                                placeholder="Enter quantity"
                                min="0"
                                className={errors.quantity ? 'error' : ''}
                            />
                            {errors.quantity && <span className="error-message">{errors.quantity}</span>}
                        </div>

                        {/* Offers Field */}
                        <div className="form-group">
                            <label htmlFor="offers">Offers / Discount</label>
                            <input
                                type="text"
                                id="offers"
                                name="offers"
                                value={bookData.offers}
                                onChange={handleChange}
                                placeholder="E.g., 20% off, Buy 1 Get 1, etc."
                            />
                        </div>

                        {/* Description Field */}
                        <div className="form-group">
                            <label htmlFor="description">Description <span style={{ color: 'red' }}>*</span></label>
                            <textarea
                                id="description"
                                name="description"
                                value={bookData.description}
                                onChange={handleChange}
                                placeholder="Enter book description"
                                rows="4"
                                className={errors.description ? 'error' : ''}
                            />
                            {errors.description && <span className="error-message">{errors.description}</span>}
                        </div>

                        {/* Submit Button */}
                        <div className="form-actions">
                            <button
                                type="submit"
                                className="add-button"
                                disabled={loading || categoriesLoading}
                            >
                                {loading ? (
                                    <>
                                        <span className="loading-spinner-small"></span>
                                        Adding Book...
                                    </>
                                ) : (
                                    'Add Book'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddBookDetails;