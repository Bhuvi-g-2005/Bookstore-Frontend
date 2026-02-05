import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AddCategory = () => {
    const navigate = useNavigate();
    const [categoryData, setCategoryData] = useState({
        category1: '',
        subcategory1: '',
        subcategory2: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    // New states for categories list and search
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);

    // Fetch categories on component mount
    useEffect(() => {
        fetchCategories();
    }, []);

    // Fetch all categories from backend
    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:2026/api/categories');

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('Fetched categories:', data); // Debug log
            setCategories(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching categories:', error);
            showAlert('error', `Failed to load categories: ${error.message}. Please check if server is running.`);
            setCategories([]); // Set empty array on error
        } finally {
            setLoading(false);
        }
    };

    // Show alert popup
    const showAlert = (type, text) => {
        setMessage({ type, text });

        // Auto-dismiss after 3 seconds
        setTimeout(() => {
            setMessage({ type: '', text: '' });
        }, 3000);
    };

    // Close alert popup
    const closeAlert = () => {
        setMessage({ type: '', text: '' });
    };

    // Check if category already exists
    const checkDuplicateCategory = (mainCategory, subcategory1, subcategory2, excludeId = null) => {
        return categories.some(category => {
            // Skip the category being edited
            if (excludeId && category.id === excludeId) return false;

            const isMainCategorySame = category.mainCategory?.toLowerCase() === mainCategory.toLowerCase();
            const isSubcategory1Same = category.subcategory1?.toLowerCase() === subcategory1.toLowerCase();

            // For cases where subcategory2 might be null/undefined
            const categorySubcategory2 = category.subcategory2 || '';
            const inputSubcategory2 = subcategory2 || '';

            // Check if it's a duplicate
            if (isMainCategorySame && isSubcategory1Same) {
                // If both have subcategory2, check if they match
                if (categorySubcategory2 && inputSubcategory2) {
                    return categorySubcategory2.toLowerCase() === inputSubcategory2.toLowerCase();
                }
                // If one has subcategory2 and the other doesn't, they're different
                if ((categorySubcategory2 && !inputSubcategory2) || (!categorySubcategory2 && inputSubcategory2)) {
                    return false;
                }
                // If neither has subcategory2, they're the same
                return !categorySubcategory2 && !inputSubcategory2;
            }
            return false;
        });
    };

    // Navigate to AdminDashboard specifically
    const handleBack = () => {
        navigate('/admindashboard');
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCategoryData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    // Filter categories based on search term
    const filteredCategories = categories.filter(category => {
        if (!category) return false;

        const searchLower = searchTerm.toLowerCase();
        return (
            (category.mainCategory?.toLowerCase() || '').includes(searchLower) ||
            (category.subcategory1?.toLowerCase() || '').includes(searchLower) ||
            (category.subcategory2?.toLowerCase() || '').includes(searchLower)
        );
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate required fields
        if (!categoryData.category1.trim()) {
            showAlert('error', 'Main category is required!');
            return;
        }

        if (!categoryData.subcategory1.trim()) {
            showAlert('error', 'Subcategory 1 is required!');
            return;
        }

        // Check for duplicate category
        const isDuplicate = checkDuplicateCategory(
            categoryData.category1.trim(),
            categoryData.subcategory1.trim(),
            categoryData.subcategory2.trim(),
            editingId
        );

        if (isDuplicate) {
            showAlert('error', 'This category already exists! Please enter a different category combination.');
            return;
        }

        setIsSubmitting(true);
        closeAlert();

        try {
            // Prepare data object
            const dataToSave = {
                mainCategory: categoryData.category1.trim(),
                subcategory1: categoryData.subcategory1.trim(),
                subcategory2: categoryData.subcategory2.trim() || null
            };

            let response;
            if (editingId) {
                // Update existing category
                response = await fetch(`http://localhost:2026/api/categories/${editingId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(dataToSave)
                });
            } else {
                // Create new category
                response = await fetch('http://localhost:2026/api/categories', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(dataToSave)
                });
            }

            if (!response.ok) {
                const result = await response.json();
                throw new Error(result.error || `HTTP error! status: ${response.status}`);
            }

            // Show success message
            showAlert('success', editingId ? 'Category updated successfully!' : 'Category added successfully!');

            // Reset form and refresh categories
            setCategoryData({
                category1: '',
                subcategory1: '',
                subcategory2: ''
            });
            setEditingId(null);

            // Refresh categories list
            setTimeout(() => {
                fetchCategories();
            }, 500);

        } catch (error) {
            console.error('Error saving category:', error);
            showAlert('error', error.message || 'Something went wrong while saving category');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Handle edit category
    const handleEdit = (category) => {
        setEditingId(category.id);
        setCategoryData({
            category1: category.mainCategory || '',
            subcategory1: category.subcategory1 || '',
            subcategory2: category.subcategory2 || ''
        });

        // Clear any existing messages
        closeAlert();

        // Scroll to form
        setTimeout(() => {
            const formElement = document.getElementById('category-form');
            if (formElement) {
                formElement.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    // Handle delete category
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this category?')) {
            return;
        }

        try {
            const response = await fetch(`http://localhost:2026/api/categories/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const result = await response.json();
                throw new Error(result.error || `HTTP error! status: ${response.status}`);
            }

            showAlert('success', 'Category deleted successfully!');
            fetchCategories();
        } catch (error) {
            console.error('Error deleting category:', error);
            showAlert('error', error.message || 'Failed to delete category');
        }
    };

    // Cancel edit
    const handleCancelEdit = () => {
        setEditingId(null);
        setCategoryData({
            category1: '',
            subcategory1: '',
            subcategory2: ''
        });
        closeAlert();
    };

    // Alert popup styles
    const alertPopupStyle = {
        position: 'fixed',
        top: '100px',
        right: '20px',
        zIndex: 9999,
        minWidth: '300px',
        maxWidth: '400px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        overflow: 'hidden',
        animation: 'slideIn 0.3s ease-out'
    };

    const alertContentStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 20px',
        color: 'white',
        fontSize: '14px',
        fontWeight: '500'
    };

    const successAlertStyle = {
        backgroundColor: '#10b981',
        borderLeft: '4px solid #059669'
    };

    const errorAlertStyle = {
        backgroundColor: '#ef4444',
        borderLeft: '4px solid #dc2626'
    };

    const alertCloseButtonStyle = {
        background: 'none',
        border: 'none',
        color: 'white',
        fontSize: '20px',
        cursor: 'pointer',
        padding: '0',
        marginLeft: '15px',
        opacity: '0.8',
        transition: 'opacity 0.2s'
    };

    // Header Styles - Wood Theme
    const headerStyle = {
        background: 'linear-gradient(145deg, #8B6F47 0%, #6B5538 100%)',
        boxShadow: '0 4px 12px rgba(107, 85, 56, 0.3)',
        borderBottom: '3px solid #A0826D',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        color: 'white'
    };

    const logoContainerStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
    };

    const logoStyle = {
        width: '45px',
        height: '45px',
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
    };

    const buttonContainerStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
    };

    const backButtonStyle = {
        background: 'linear-gradient(135deg, #E8D4B8 0%, #D4C4B0 100%)',
        border: '2px solid #D4A574',
        padding: '12px 28px',
        fontWeight: '600',
        letterSpacing: '0.5px',
        color: '#5D4A37',
        borderRadius: '25px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '1rem',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#FFFFFF',
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
            position: 'relative'
        }}>
            {/* Background Pattern */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4A574' fill-opacity='0.03'%3E%3Cpath d='M0 0h80v80H0z'/%3E%3Cpath d='M20 20h40v40H20z'/%3E%3C/g%3E%3C/svg%3E")`,
                opacity: 1,
                pointerEvents: 'none'
            }}></div>

            {/* Alert Popup */}
            {message.text && (
                <div style={alertPopupStyle}>
                    <div style={{
                        ...alertContentStyle,
                        ...(message.type === 'success' ? successAlertStyle : errorAlertStyle)
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {message.type === 'success' ? (
                                <span style={{ fontSize: '20px' }}>✓</span>
                            ) : (
                                <span style={{ fontSize: '20px' }}>⚠️</span>
                            )}
                            <span>{message.text}</span>
                        </div>
                        <button
                            onClick={closeAlert}
                            style={alertCloseButtonStyle}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}

            {/* Header */}
            <header style={headerStyle}>
                <div style={logoContainerStyle}>
                    <img
                        src="https://img.icons8.com/color/48/000000/book--v1.png"
                        alt="Book Store Logo"
                        style={logoStyle}
                    />
                    <div style={{ lineHeight: '1.2' }}>
                        <h1 style={{
                            fontSize: '1.8rem',
                            margin: 0,
                            background: 'linear-gradient(45deg, #FFF8DC, #F4A460)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontWeight: '700',
                            letterSpacing: '0.5px'
                        }}>
                            Venkateshwara Online Book House
                        </h1>
                        <p style={{
                            margin: 0,
                            fontSize: '0.9rem',
                            opacity: 0.9,
                            color: '#E8D4B8'
                        }}>
                            {editingId ? 'Edit Category' : 'Add New Category'}
                        </p>
                    </div>
                </div>

                <div style={buttonContainerStyle}>
                    <button
                        onClick={handleBack}
                        style={backButtonStyle}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.3)';
                            e.currentTarget.style.background = 'linear-gradient(135deg, #F0E6D2 0%, #E8D4B8 100%)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
                            e.currentTarget.style.background = 'linear-gradient(135deg, #E8D4B8 0%, #D4C4B0 100%)';
                        }}
                    >
                        <span style={{ fontWeight: '600' }}>← Back to Admin Dashboard</span>
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main style={{
                maxWidth: '800px',
                margin: '3rem auto',
                padding: '0 1rem',
                position: 'relative',
                zIndex: 1
            }}>
                {/* Form Container */}
                <div id="category-form" style={{
                    background: 'linear-gradient(145deg, #8B6F47 0%, #6B5538 100%)',
                    borderRadius: '16px',
                    boxShadow: '0 20px 60px rgba(107, 85, 56, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                    overflow: 'hidden',
                    marginBottom: '2rem',
                    border: '3px solid #A0826D'
                }}>
                    {/* Form Header */}
                    <div style={{
                        padding: '2rem 2rem 1rem',
                        borderBottom: '2px solid rgba(255, 255, 255, 0.15)'
                    }}>
                        <h2 style={{
                            color: '#FFF8E7',
                            fontSize: '1.8rem',
                            marginBottom: '0.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
                            fontWeight: '700'
                        }}>
                            <span style={{ fontSize: '1.8rem' }}>📚</span>
                            {editingId ? 'Edit Category' : 'Add New Category'}
                        </h2>
                        <p style={{ color: '#E8D4B8', fontSize: '1rem' }}>
                            Fill in the details to {editingId ? 'update' : 'create'} a book category
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} style={{ padding: '2rem' }}>
                        {/* Category 1 - Required */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                fontWeight: '600',
                                color: '#FFF8E7',
                                fontSize: '1.1rem'
                            }}>
                                Main Category *
                                <span style={{
                                    color: '#e8b8b8',
                                    fontSize: '0.9rem',
                                    marginLeft: '0.5rem',
                                    fontWeight: 'normal'
                                }}>
                                    (Required)
                                </span>
                            </label>
                            <input
                                type="text"
                                name="category1"
                                value={categoryData.category1}
                                onChange={handleChange}
                                placeholder="Enter main category name"
                                required
                                style={{
                                    width: '100%',
                                    padding: '14px 5px',
                                    border: '2px solid #A0826D',
                                    borderRadius: '8px',
                                    fontSize: '1rem',
                                    transition: 'all 0.2s ease',
                                    backgroundColor: '#FFFBF0',
                                    color: '#5D4A37',
                                    outline: 'none'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#D4A574';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(212, 165, 116, 0.2)';
                                    e.target.style.backgroundColor = '#FFFFFF';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#A0826D';
                                    e.target.style.boxShadow = 'none';
                                    e.target.style.backgroundColor = '#FFFBF0';
                                }}
                            />
                        </div>

                        {/* Subcategory 1 - Required */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                fontWeight: '600',
                                color: '#FFF8E7',
                                fontSize: '1.1rem'
                            }}>
                                Subcategory 1
                                <span style={{
                                    color: '#E8D4B8',
                                    fontSize: '0.9rem',
                                    marginLeft: '0.5rem',
                                    fontWeight: 'normal'
                                }}>
                                    (Optional)
                                </span>
                            </label>
                            <input
                                type="text"
                                name="subcategory1"
                                value={categoryData.subcategory1}
                                onChange={handleChange}
                                placeholder="Enter first subcategory"
                                required
                                style={{
                                    width: '100%',
                                    padding: '14px 5px',
                                    border: '2px solid #A0826D',
                                    borderRadius: '8px',
                                    fontSize: '1rem',
                                    transition: 'all 0.2s ease',
                                    backgroundColor: '#FFFBF0',
                                    color: '#5D4A37',
                                    outline: 'none'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#D4A574';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(212, 165, 116, 0.2)';
                                    e.target.style.backgroundColor = '#FFFFFF';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#A0826D';
                                    e.target.style.boxShadow = 'none';
                                    e.target.style.backgroundColor = '#FFFBF0';
                                }}
                            />
                        </div>

                        {/* Subcategory 2 - Optional */}
                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                fontWeight: '600',
                                color: '#FFF8E7',
                                fontSize: '1.1rem'
                            }}>
                                Subcategory 2
                                <span style={{
                                    color: '#C4B5A0',
                                    fontSize: '0.9rem',
                                    marginLeft: '0.5rem',
                                    fontWeight: 'normal',
                                    fontStyle: 'italic'
                                }}>
                                    (Optional)
                                </span>
                            </label>
                            <input
                                type="text"
                                name="subcategory2"
                                value={categoryData.subcategory2}
                                onChange={handleChange}
                                placeholder="Enter second subcategory (optional)"
                                style={{
                                    width: '100%',
                                    padding: '14px 5px',
                                    border: '2px solid #A0826D',
                                    borderRadius: '8px',
                                    fontSize: '1rem',
                                    transition: 'all 0.2s ease',
                                    backgroundColor: '#FFFBF0',
                                    color: '#5D4A37',
                                    outline: 'none'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#D4A574';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(212, 165, 116, 0.2)';
                                    e.target.style.backgroundColor = '#FFFFFF';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#A0826D';
                                    e.target.style.boxShadow = 'none';
                                    e.target.style.backgroundColor = '#FFFBF0';
                                }}
                            />
                        </div>

                        {/* Submit/Cancel Buttons */}
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                style={{
                                    flex: 1,
                                    background: isSubmitting
                                        ? '#C4B5A0'
                                        : 'linear-gradient(135deg, #E8D4B8 0%, #D4C4B0 100%)',
                                    border: '2px solid #D4A574',
                                    padding: '14px',
                                    fontWeight: '600',
                                    color: '#5D4A37',
                                    borderRadius: '8px',
                                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                                    transition: 'all 0.2s ease',
                                    fontSize: '1.1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '10px',
                                    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
                                }}
                                onMouseEnter={(e) => {
                                    if (!isSubmitting) {
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.3)';
                                        e.target.style.background = 'linear-gradient(135deg, #F0E6D2 0%, #E8D4B8 100%)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!isSubmitting) {
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
                                        e.target.style.background = 'linear-gradient(135deg, #E8D4B8 0%, #D4C4B0 100%)';
                                    }
                                }}
                            >
                                {isSubmitting ? (
                                    <>
                                        <span style={{
                                            width: '16px',
                                            height: '16px',
                                            border: '2px solid #5D4A37',
                                            borderTopColor: 'transparent',
                                            borderRadius: '50%',
                                            animation: 'spin 1s linear infinite',
                                            display: 'inline-block'
                                        }}></span>
                                        {editingId ? 'Updating...' : 'Adding...'}
                                    </>
                                ) : (
                                    editingId ? 'Update Category' : 'Add Category'
                                )}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                    style={{
                                        padding: '14px 24px',
                                        background: 'linear-gradient(135deg, #D4A574 0%, #C19A6B 100%)',
                                        border: '2px solid #A0826D',
                                        fontWeight: '600',
                                        color: '#5D4A37',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                        fontSize: '1.1rem',
                                        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.3)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
                                    }}
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Categories List Container */}
                <div style={{
                    background: 'linear-gradient(145deg, #8B6F47 0%, #6B5538 100%)',
                    borderRadius: '16px',
                    boxShadow: '0 20px 60px rgba(107, 85, 56, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                    overflow: 'hidden',
                    border: '3px solid #A0826D'
                }}>
                    {/* Categories Header */}
                    <div style={{
                        padding: '2rem 2rem 1rem',
                        borderBottom: '2px solid rgba(255, 255, 255, 0.15)'
                    }}>
                        <h2 style={{
                            color: '#FFF8E7',
                            fontSize: '1.8rem',
                            marginBottom: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
                            fontWeight: '700'
                        }}>
                            <span style={{ fontSize: '1.8rem' }}>📋</span>
                            All Categories ({filteredCategories.length})
                        </h2>

                        {/* Search Bar */}
                        <div style={{ marginBottom: '1rem', position: 'relative' }}>
                            <span style={{
                                position: 'absolute',
                                left: '16px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                fontSize: '1.2rem',
                                color: '#8B6F47',
                                pointerEvents: 'none'
                            }}>
                                🔍
                            </span>
                            <input
                                type="text"
                                placeholder="Search categories..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                                style={{
                                    width: '90%',
                                    padding: '12px 16px 12px 45px',
                                    border: '2px solid #A0826D',
                                    borderRadius: '8px',
                                    fontSize: '1rem',
                                    transition: 'all 0.2s ease',
                                    backgroundColor: '#FFFBF0',
                                    color: '#5D4A37',
                                    outline: 'none'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#D4A574';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(212, 165, 116, 0.2)';
                                    e.target.style.backgroundColor = '#FFFFFF';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#A0826D';
                                    e.target.style.boxShadow = 'none';
                                    e.target.style.backgroundColor = '#FFFBF0';
                                }}
                            />
                        </div>
                    </div>

                    {/* Categories List */}
                    <div style={{ padding: '0 2rem 2rem', maxHeight: '500px', overflowY: 'auto' }}>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '3rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    border: '3px solid #D4A574',
                                    borderTopColor: 'transparent',
                                    borderRadius: '50%',
                                    animation: 'spin 1s linear infinite',
                                    margin: '0 auto 1rem'
                                }}></div>
                                <p style={{ color: '#E8D4B8' }}>Loading categories...</p>
                            </div>
                        ) : filteredCategories.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: '#E8D4B8' }}>
                                {searchTerm ? 'No categories found matching your search' : 'No categories added yet'}
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {filteredCategories.map((category) => (
                                    <div key={category.id} style={{
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        borderRadius: '10px',
                                        padding: '1.5rem',
                                        marginBottom: '1rem',
                                        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
                                        border: '2px solid rgba(255, 255, 255, 0.1)',
                                        transition: 'all 0.3s ease'
                                    }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                                        }}
                                    >
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'flex-start'
                                        }}>
                                            <div>
                                                <h3 style={{
                                                    margin: '0 0 0.5rem 0',
                                                    color: '#FFF8E7',
                                                    fontSize: '1.2rem',
                                                    fontWeight: '700'
                                                }}>
                                                    {category.mainCategory}
                                                </h3>
                                                <div style={{ color: '#E8D4B8' }}>
                                                    <p style={{ margin: '0.25rem 0' }}>
                                                        <strong>Subcategory 1:</strong> {category.subcategory1}
                                                    </p>
                                                    {category.subcategory2 && (
                                                        <p style={{ margin: '0.25rem 0' }}>
                                                            <strong>Subcategory 2:</strong> {category.subcategory2}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <div style={{
                                                display: 'flex',
                                                gap: '0.5rem',
                                                marginTop: '1rem'
                                            }}>
                                                <button
                                                    onClick={() => handleEdit(category)}
                                                    style={{
                                                        background: 'linear-gradient(135deg, #E8D4B8 0%, #D4C4B0 100%)',
                                                        border: '2px solid #D4A574',
                                                        padding: '8px 16px',
                                                        color: '#5D4A37',
                                                        borderRadius: '6px',
                                                        cursor: 'pointer',
                                                        fontSize: '0.9rem',
                                                        fontWeight: '600',
                                                        transition: 'all 0.2s ease'
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.transform = 'scale(1.05)';
                                                        e.currentTarget.style.background = 'linear-gradient(135deg, #F0E6D2 0%, #E8D4B8 100%)';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.transform = 'scale(1)';
                                                        e.currentTarget.style.background = 'linear-gradient(135deg, #E8D4B8 0%, #D4C4B0 100%)';
                                                    }}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(category.id)}
                                                    style={{
                                                        background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)',
                                                        border: 'none',
                                                        padding: '8px 16px',
                                                        color: 'white',
                                                        borderRadius: '6px',
                                                        cursor: 'pointer',
                                                        fontSize: '0.9rem',
                                                        fontWeight: '600',
                                                        transition: 'all 0.2s ease'
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.transform = 'scale(1.05)';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.transform = 'scale(1)';
                                                    }}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Animation for spinner and alert */}
            <style>
                {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          
          @keyframes fadeOut {
            from {
              opacity: 1;
            }
            to {
              opacity: 0;
            }
          }
        `}
            </style>
        </div>
    );
};

export default AddCategory;                                                                              