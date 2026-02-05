// UserHelp.js - User Help Desk Component with API Integration
import React, { useState, useRef } from 'react';
import { Book, User, Mail, Phone, MessageSquare, Upload, AlertCircle, CheckCircle } from 'lucide-react';

const UserHelp = () => {
    const [formData, setFormData] = useState({
        userName: '',
        email: '',
        phone: '',
        concern: '',
        screenshot: null
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [ticketId, setTicketId] = useState('');
    const [imagePreview, setImagePreview] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertType, setAlertType] = useState('');
    const [currentFieldError, setCurrentFieldError] = useState('');

    const fileInputRef = useRef(null);

    // API Base URL - Update this to match your backend server
    const API_BASE_URL = 'http://localhost:2026';

    const showFieldError = (fieldName, message) => {
        const fieldLabels = {
            userName: 'Name',
            email: 'Email',
            phone: 'Phone Number',
            concern: 'Concern Description',
            screenshot: 'Screenshot'
        };

        setCurrentFieldError(fieldLabels[fieldName] || fieldName);
        setAlertMessage(message);
        setAlertType('error');
        setShowAlert(true);

        setTimeout(() => {
            setShowAlert(false);
        }, 5000);
    };

    const showPopupAlert = (message, type = 'info') => {
        setCurrentFieldError('');
        setAlertMessage(message);
        setAlertType(type);
        setShowAlert(true);

        const hideTime = type === 'error' ? 8000 : 5000;
        setTimeout(() => {
            setShowAlert(false);
        }, hideTime);
    };

    const hideAlert = () => {
        setShowAlert(false);
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;

        if (name === 'userName' && !value.trim()) {
            showFieldError('userName', 'Name is required');
        }

        if (name === 'email' && value && !isValidEmail(value)) {
            showFieldError('email', 'Please enter a valid email address');
        }

        if (name === 'phone' && !value.trim()) {
            showFieldError('phone', 'Phone number is required');
        } else if (name === 'phone' && value && !isValidPhone(value)) {
            showFieldError('phone', 'Please enter a valid phone number');
        }

        if (name === 'concern' && !value.trim()) {
            showFieldError('concern', 'Please describe your concern');
        } else if (name === 'concern' && value.trim().length < 10) {
            showFieldError('concern', 'Please provide more details (minimum 10 characters)');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'concern' && value.length > 500) {
            showFieldError('concern', 'Maximum 500 characters allowed for concern description');
            return;
        }

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }

        if (currentFieldError && showAlert) {
            const fieldLabels = {
                userName: 'Name',
                email: 'Email',
                phone: 'Phone Number',
                concern: 'Concern Description'
            };

            if (currentFieldError === fieldLabels[name]) {
                setShowAlert(false);
            }
        }
    };

    const handleFileButtonClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            processFile(file);
        }
    };

    const processFile = (file) => {
        if (file.size > 5 * 1024 * 1024) {
            showFieldError('screenshot', 'File size must be less than 5MB');
            setFormData(prev => ({
                ...prev,
                screenshot: null
            }));
            setImagePreview(null);
            return;
        }

        if (!file.type.startsWith('image/')) {
            showFieldError('screenshot', 'Please select an image file (JPG, PNG, GIF, etc.)');
            setFormData(prev => ({
                ...prev,
                screenshot: null
            }));
            setImagePreview(null);
            return;
        }

        setFormData(prev => ({
            ...prev,
            screenshot: file
        }));

        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);

        showPopupAlert('Image uploaded successfully!', 'success');

        if (errors.screenshot) {
            setErrors(prev => ({
                ...prev,
                screenshot: ''
            }));
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files.length > 0) {
            const file = e.dataTransfer.files[0];
            processFile(file);
        }
    };

    const handleRemoveImage = () => {
        setFormData(prev => ({
            ...prev,
            screenshot: null
        }));
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        showPopupAlert('Image removed', 'info');
    };

    const validateForm = () => {
        const newErrors = {};
        let hasError = false;

        if (!formData.userName.trim()) {
            newErrors.userName = 'Name is required';
            hasError = true;
            showFieldError('userName', 'Name is required');
        }

        if (formData.email && !isValidEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
            hasError = true;
            showFieldError('email', 'Please enter a valid email address');
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
            hasError = true;
            showFieldError('phone', 'Phone number is required');
        } else if (!isValidPhone(formData.phone)) {
            newErrors.phone = 'Please enter a valid phone number';
            hasError = true;
            showFieldError('phone', 'Please enter a valid phone number');
        }

        if (!formData.concern.trim()) {
            newErrors.concern = 'Please describe your concern';
            hasError = true;
            showFieldError('concern', 'Please describe your concern');
        } else if (formData.concern.trim().length < 10) {
            newErrors.concern = 'Please provide more details (minimum 10 characters)';
            hasError = true;
            showFieldError('concern', 'Please provide more details (minimum 10 characters)');
        }

        setErrors(newErrors);
        return !hasError;
    };

    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const isValidPhone = (phone) => {
        const phoneRegex = /^[\+]?[1-9][\d\s\-\(\)]{7,}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            // Create FormData object for multipart/form-data
            const formDataToSend = new FormData();
            formDataToSend.append('userName', formData.userName.trim());
            formDataToSend.append('email', formData.email.trim());
            formDataToSend.append('phone', formData.phone.trim());
            formDataToSend.append('concern', formData.concern.trim());

            // Append screenshot if exists
            if (formData.screenshot) {
                formDataToSend.append('screenshot', formData.screenshot);
            }

            // Send to backend API
            const response = await fetch(`${API_BASE_URL}/api/helpdesk`, {
                method: 'POST',
                body: formDataToSend
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to submit request');
            }

            // Success
            setTicketId(result.ticketId);
            setIsSubmitted(true);
            showPopupAlert(`Request submitted successfully! Your Ticket ID: ${result.ticketId}`, 'success');

            console.log('Help Desk Form submitted:', {
                ticketId: result.ticketId,
                requestId: result.requestId,
                timestamp: new Date().toISOString()
            });

        } catch (error) {
            console.error('Error submitting form:', error);
            showPopupAlert(error.message || 'Failed to submit request. Please try again.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleReset = () => {
        setFormData({
            userName: '',
            email: '',
            phone: '',
            concern: '',
            screenshot: null
        });
        setErrors({});
        setIsSubmitted(false);
        setImagePreview(null);
        setIsDragging(false);
        setCurrentFieldError('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        showPopupAlert('Form reset successfully', 'info');
    };

    const handleCopyTicketId = () => {
        navigator.clipboard.writeText(ticketId);
        showPopupAlert('Ticket ID copied to clipboard!', 'success');
    };

    return (
        <>
            <style jsx>{`
                .help-container {
                    min-height: 100vh;
                    background: linear-gradient(135deg, #E8D5C4 0%, #F5E6D3 100%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem 1rem;
                }

                .help-card {
                    background: #FFFFFF;
                    border-radius: 1rem;
                    box-shadow: 0 20px 40px rgba(101, 67, 33, 0.15);
                    overflow: hidden;
                    width: 100%;
                    max-width: 42rem;
                    position: relative;
                    border: 2px solid #C19A6B;
                }

                .help-header {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
                    padding: 2rem;
                    text-align: center;
                    color: #FFF8DC;
                }

                .logo-section {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.75rem;
                    margin-bottom: 1rem;
                }

                .logo-icon {
                    height: 2.5rem;
                    width: 2.5rem;
                    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
                    color: #F4A460;
                }

                .brand-name {
                    font-size: 1.75rem;
                    font-weight: 700;
                    background: linear-gradient(45deg, #FFF8DC, #F4A460);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .help-title {
                    font-size: 1.5rem;
                    font-weight: 600;
                    margin: 0.5rem 0;
                    color: #FFF8DC;
                }

                .help-subtitle {
                    font-size: 0.875rem;
                    opacity: 0.9;
                    margin: 0;
                    color: #F4A460;
                }

                .help-form {
                    padding: 2rem;
                    box-sizing: border-box;
                    background: #FFFFFF;
                }

                .form-group {
                    margin-bottom: 1.5rem;
                    width: 100%;
                    box-sizing: border-box;
                }

                .input-label {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: #5D4037;
                    font-size: 0.875rem;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                    width: 100%;
                }

                .input-icon {
                    color: #8B4513;
                    height: 1rem;
                    width: 1rem;
                }

                .required {
                    color: #dc3545;
                }

                .optional {
                    color: #8B6914;
                    font-weight: normal;
                    font-size: 0.85em;
                }

                .input-wrapper {
                    position: relative;
                    width: 100%;
                    box-sizing: border-box;
                }

                .form-input {
                    width: 100%;
                    padding: 0.75rem 1rem;
                    border: 2px solid #D2B48C;
                    border-radius: 0.5rem;
                    font-size: 0.875rem;
                    transition: all 0.3s ease;
                    box-sizing: border-box;
                    background: #FFFAF0;
                    color: #5D4037;
                }

                .form-input:focus {
                    outline: none;
                    border-color: #8B4513;
                    box-shadow: 0 0 0 3px rgba(139, 69, 19, 0.1);
                    background: #FFFFFF;
                }

                .form-input.error {
                    border-color: #dc3545;
                }

                .form-textarea {
                    resize: vertical;
                    min-height: 120px;
                    font-family: inherit;
                }

                .char-count {
                    text-align: right;
                    font-size: 0.75rem;
                    color: #8B6914;
                    margin-top: 0.25rem;
                }

                .char-count.warning {
                    color: #ff9800;
                }

                .error-message {
                    color: #dc3545;
                    font-size: 0.75rem;
                    margin-top: 0.25rem;
                }

                .file-upload-area {
                    border: 2px dashed #D2B48C;
                    border-radius: 0.5rem;
                    padding: 2rem 1.5rem;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    background: #FFFAF0;
                }

                .file-upload-area.dragging {
                    border-color: #8B4513;
                    background: #F5E6D3;
                }

                .file-upload-area:hover {
                    border-color: #A0522D;
                    background: #FFF8DC;
                }

                .upload-content {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1rem;
                }

                .upload-icon {
                    font-size: 2.0rem;
                    color: #8B6914;
                }

                .upload-text {
                    display: flex;
                    flex-direction: column;
                    gap: 0.25rem;
                    color: #5D4037;
                }

                .upload-text-strong {
                    font-weight: 600;
                    font-size: 1rem;
                    color: #5D4037;
                }

                .upload-text-span {
                    font-size: 0.875rem;
                    color: #8B6914;
                }

                .browse-button {
                    padding: 0.5rem 1.5rem;
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
                    color: #FFF8DC;
                    border: none;
                    border-radius: 0.5rem;
                    font-size: 0.875rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 2px 8px rgba(139, 69, 19, 0.3);
                }

                .browse-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.5);
                }

                .file-info {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    background: #FFFAF0;
                    padding: 0.75rem 1rem;
                    border-radius: 0.5rem;
                    margin-top: 0.75rem;
                    border: 1px solid #D2B48C;
                }

                .file-name {
                    font-size: 0.875rem;
                    color: #5D4037;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    flex: 1;
                }

                .file-remove {
                    background: #dc3545;
                    color: white;
                    border: none;
                    border-radius: 0.25rem;
                    padding: 0.25rem 0.75rem;
                    font-size: 0.75rem;
                    cursor: pointer;
                    transition: background 0.3s;
                    margin-left: 0.5rem;
                }

                .file-remove:hover {
                    background: #c82333;
                }

                .image-preview {
                    margin-top: 1rem;
                    text-align: center;
                }

                .preview-image {
                    max-width: 100%;
                    max-height: 200px;
                    border-radius: 0.5rem;
                    border: 2px solid #D2B48C;
                }

                .remove-image-btn {
                    margin-top: 0.5rem;
                    padding: 0.5rem 1rem;
                    background: #dc3545;
                    color: white;
                    border: none;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    font-size: 0.875rem;
                    transition: background 0.3s;
                }

                .remove-image-btn:hover {
                    background: #c82333;
                }

                .submit-button {
                    width: 100%;
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
                    color: #FFF8DC;
                    border: none;
                    padding: 0.75rem;
                    font-size: 1rem;
                    font-weight: 600;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-top: 1rem;
                    box-sizing: border-box;
                    box-shadow: 0 2px 8px rgba(139, 69, 19, 0.3);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                }

                .submit-button:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.5);
                    background: linear-gradient(135deg, #A0522D 0%, #8B4513 50%, #5D3A1A 100%);
                }

                .submit-button:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }

                .spinner {
                    width: 1rem;
                    height: 1rem;
                    border: 2px solid rgba(255, 248, 220, 0.3);
                    border-top-color: #FFF8DC;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    display: inline-block;
                }

                @keyframes spin {
                    to {
                        transform: rotate(360deg);
                    }
                }

                .alert-popup {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 1rem 1.25rem;
                    border-radius: 0.5rem;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    z-index: 10000;
                    min-width: 300px;
                    max-width: 400px;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    animation: slideInRight 0.3s ease-out;
                    cursor: pointer;
                }

                .alert-popup.success {
                    background: #E8F5E9;
                    border: 1px solid #81C784;
                    color: #2E7D32;
                }

                .alert-popup.error {
                    background: #FFE4E1;
                    border: 1px solid #CD5C5C;
                    color: #8B0000;
                }

                .alert-popup.info {
                    background: #E3F2FD;
                    border: 1px solid #90CAF9;
                    color: #1565C0;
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

                .alert-icon {
                    font-size: 1.25rem;
                }

                .alert-content {
                
                    flex: 1;
                }

                .alert-title {
                    font-weight: 600;
                    margin-bottom: 0.25rem;
                }

                .alert-message {
                    font-size: 0.875rem;
                }

                .alert-close {
                    background: transparent;
                    border: none;
                    color: inherit;
                    font-size: 1.25rem;
                    cursor: pointer;
                    padding: 0;
                    margin-left: 0.5rem;
                }

                .success-container {
                    text-align: center;
                    padding: 2rem 0;
                }

                .success-icon-large {
                    font-size: 3rem;
                    margin-bottom: 1.5rem;
                    animation: scaleIn 0.5s ease-out;
                }

                @keyframes scaleIn {
                    from {
                        opacity: 0;
                        transform: scale(0.5);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }

                .success-title {
                    color: #2E7D32;
                    margin-bottom: 1.5rem;
                    font-size: 1.5rem;
                }

                .ticket-info {
                    background: #FFFAF0;
                    padding: 1.5rem;
                    border-radius: 0.5rem;
                    margin: 1.5rem 0;
                    border: 2px solid #D2B48C;
                }

                .ticket-label {
                    color: #5D4037;
                    font-size: 0.875rem;
                    margin-bottom: 0.5rem;
                }

                .ticket-id {
                    font-family: 'Courier New', monospace;
                    font-size: 1.25rem;
                    font-weight: bold;
                    color: #8B4513;
                    background: white;
                    padding: 0.75rem;
                    border-radius: 0.5rem;
                    margin-top: 0.5rem;
                    letter-spacing: 1px;
                    border: 1px dashed #C19A6B;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.75rem;
                }

                .copy-ticket-btn {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
                    border: none;
                    color: white;
                    font-size: 1.2rem;
                    padding: 0.5rem 0.75rem;
                    border-radius: 0.375rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 2px 6px rgba(139, 69, 19, 0.3);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .copy-ticket-btn:hover {
                    transform: scale(1.1);
                    box-shadow: 0 4px 10px rgba(139, 69, 19, 0.5);
                    background: linear-gradient(135deg, #A0522D 0%, #8B4513 100%);
                }

                .copy-ticket-btn:active {
                    transform: scale(0.95);
                }

                .success-note {
                    color: #6B4423;
                    margin-bottom: 1.5rem;
                    line-height: 1.6;
                }

                .new-request-btn {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
                    color: #FFF8DC;
                    border: none;
                    border-radius: 0.5rem;
                    padding: 0.75rem 2rem;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s;
                    box-shadow: 0 2px 8px rgba(139, 69, 19, 0.3);
                }

                .new-request-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.5);
                }

                .form-footer {
                    text-align: center;
                    color: #6B4423;
                    font-size: 0.875rem;
                    margin-top: 1.5rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid #D2B48C;
                }

                @media (max-width: 640px) {
                    .help-card {
                        max-width: 100%;
                    }
                    
                    .help-header {
                        padding: 1.5rem;
                    }
                    
                    .help-form {
                        padding: 1.5rem;
                    }

                    .alert-popup {
                        min-width: 250px;
                        right: 10px;
                        top: 10px;
                    }
                }
            `}</style>

            <div className="help-container">
                {/* Alert Popup */}
                {showAlert && (
                    <div
                        className={`alert-popup ${alertType}`}
                        onClick={hideAlert}
                    >
                        <span className="alert-icon">
                            {alertType === 'success' ? '✅' : alertType === 'error' ? '❌' : 'ℹ️'}
                        </span>
                        <div className="alert-content">
                            <div className="alert-title">
                                {currentFieldError ? `${currentFieldError} Error` :
                                    alertType === 'success' ? 'Success!' : 'Info'}
                            </div>
                            <div className="alert-message">{alertMessage}</div>
                        </div>
                        <button className="alert-close" onClick={hideAlert}>×</button>
                    </div>
                )}

                <div className="help-card">
                    {/* Header */}
                    <div className="help-header">
                        <div className="logo-section">
                            <Book className="logo-icon" />
                            <span className="brand-name">Venkateshwara Bookstore</span>
                        </div>
                        <h1 className="help-title">Help Desk Support</h1>
                        <p className="help-subtitle">We're here to help you with any concerns</p>
                    </div>

                    {/* Form */}
                    <div className="help-form">
                        {!isSubmitted ? (
                            <form onSubmit={handleSubmit} noValidate>
                                {/* Name Field */}
                                <div className="form-group">
                                    <label className="input-label" htmlFor="userName">
                                        <User className="input-icon" />
                                        Name <span className="required"></span>
                                    </label>
                                    <div className="input-wrapper">
                                        <input
                                            type="text"
                                            id="userName"
                                            name="userName"
                                            value={formData.userName}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            placeholder="Enter your full name"
                                            className={`form-input ${errors.userName ? 'error' : ''}`}
                                        />
                                    </div>
                                    {errors.userName && (
                                        <div className="error-message">{errors.userName}</div>
                                    )}
                                </div>

                                {/* Email Field */}
                                <div>
                                    <label className="input-label" htmlFor="email">
                                        <Mail className="input-icon" />
                                        Email <span className="optional">(Optional)</span>
                                    </label>
                                    <div className="input-wrapper">
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            placeholder="Enter your email for updates"
                                            className={`form-input ${errors.email ? 'error' : ''}`}
                                        />
                                    </div>
                                    {errors.email && (
                                        <div className="error-message">{errors.email}</div>
                                    )}
                                </div>

                                {/* Phone Field */}
                                <div className="form-group">
                                    <label className="input-label" htmlFor="phone">
                                        <Phone className="input-icon" />
                                        Phone Number <span className="required"></span>
                                    </label>
                                    <div className="input-wrapper">
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            placeholder="Enter your phone number"
                                            className={`form-input ${errors.phone ? 'error' : ''}`}
                                        />
                                    </div>
                                    {errors.phone && (
                                        <div className="error-message">{errors.phone}</div>
                                    )}
                                </div>

                                {/* Concern Field */}
                                <div className="form-group">
                                    <label className="input-label" htmlFor="concern">
                                        <MessageSquare className="input-icon" />
                                        Concern Description <span className="required"></span>
                                    </label>
                                    <div className="input-wrapper">
                                        <textarea
                                            id="concern"
                                            name="concern"
                                            value={formData.concern}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            placeholder="Please describe your issue in detail..."
                                            className={`form-input form-textarea ${errors.concern ? 'error' : ''}`}
                                            rows="4"
                                        />
                                    </div>
                                    <div className={`char-count ${formData.concern.length > 450 ? 'warning' : ''}`}>
                                        {formData.concern.length}/500 characters
                                    </div>
                                    {errors.concern && (
                                        <div className="error-message">{errors.concern}</div>
                                    )}
                                </div>

                                {/* Screenshot Field */}
                                <div>
                                    <label className="input-label">
                                        <Upload className="input-icon" />
                                        Screenshot/Image <span className="optional">(Optional)</span>
                                    </label>

                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileChange}
                                        accept="image/*"
                                        style={{ display: 'none' }}
                                    />

                                    <div
                                        className={`file-upload-area ${isDragging ? 'dragging' : ''}`}
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                        onClick={handleFileButtonClick}
                                    >
                                        <div className="upload-content">
                                            <div className="upload-icon">📷</div>
                                            <div className="upload-text">
                                                <strong className="upload-text-strong">Click to upload image</strong>
                                                <span className="upload-text-span">or drag and drop here</span>
                                                <span className="upload-text-span">Supports: JPG, PNG, GIF (Max 5MB)</span>
                                            </div>
                                            <button
                                                type="button"
                                                className="browse-button"
                                                onClick={handleFileButtonClick}
                                            >
                                                Browse Files
                                            </button>
                                        </div>
                                    </div>

                                    {formData.screenshot && (
                                        <div className="file-info">
                                            <span className="file-name">{formData.screenshot.name}</span>
                                            <button
                                                type="button"
                                                className="file-remove"
                                                onClick={handleRemoveImage}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    )}

                                    {errors.screenshot && (
                                        <div className="error-message">{errors.screenshot}</div>
                                    )}

                                    {imagePreview && (
                                        <div className="image-preview">
                                            <img src={imagePreview} alt="Preview" className="preview-image" />
                                            <button
                                                type="button"
                                                onClick={handleRemoveImage}
                                                className="remove-image-btn"
                                            >
                                                Remove Image
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="submit-button"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="spinner"></span>
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            Submit Request
                                            <span>📤</span>
                                        </>
                                    )}
                                </button>

                                <div className="form-footer">
                                    <p><span className="required"></span> </p>
                                </div>
                            </form>
                        ) : (
                            <div className="success-container">
                                <div className="success-icon-large">✅</div>
                                <h3 className="success-title">
                                    Request Submitted Successfully!
                                </h3>
                                <div className="ticket-info">
                                    <p className="ticket-label">Your Ticket ID:</p>
                                    <div className="ticket-id">
                                        {ticketId}
                                        <button
                                            type="button"
                                            className="copy-ticket-btn"
                                            onClick={handleCopyTicketId}
                                            title="Copy Ticket ID"
                                        >
                                            ⎘
                                        </button>
                                    </div>
                                </div>
                                <p className="success-note">
                                    We'll contact you shortly using the provided contact information.
                                </p>
                                <button
                                    onClick={handleReset}
                                    className="new-request-btn"
                                >
                                    Submit Another Request
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default UserHelp;