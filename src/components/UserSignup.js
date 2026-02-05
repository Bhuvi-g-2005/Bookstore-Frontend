import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Book, User, Phone, Lock, Eye, EyeClosed, Mail, AlertCircle, Check, X, HelpCircle, ChevronDown, Shield, EyeClosedIcon } from 'lucide-react';

const UserSignup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        password: '',
        confirmPassword: '',
        termsAccepted: false,
        securityQuestion1: '',
        securityAnswer1: '',
        securityQuestion2: '',
        securityAnswer2: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showAlert, setShowAlert] = useState(false);
    const [alertType, setAlertType] = useState(''); // 'error' or 'success'
    const [alertMessage, setAlertMessage] = useState('');
    const [passwordValidation, setPasswordValidation] = useState({
        length: false,
        letter: false,
        number: false,
        special: false
    });

    // Security questions options
    const securityQuestions = [
        "What is the name of your favorite teacher?",
        "What street did you grow up on?",
        "What city were you born in?"
    ];

    const showAlertMessage = (type, message) => {
        setAlertType(type);
        setAlertMessage(message);
        setShowAlert(true);

        // Auto-hide alert after 5 seconds
        setTimeout(() => {
            setShowAlert(false);
        }, 5000);
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        // Validate password requirements
        if (name === 'password') {
            validatePassword(value);
        }
    };

    const validatePassword = (password) => {
        setPasswordValidation({
            length: password.length >= 6,
            letter: /[a-zA-Z]/.test(password),
            number: /\d/.test(password),
            special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');
        setSuccess('');
        setShowAlert(false);

        // Validation
        if (!formData.fullName || !formData.phone || !formData.email || !formData.password || !formData.confirmPassword) {
            showAlertMessage('error', 'Please fill in all fields');
            setIsSubmitting(false);
            return;
        }

        if (!formData.termsAccepted) {
            showAlertMessage('error', 'Please accept the terms and conditions');
            setIsSubmitting(false);
            return;
        }

        // Phone validation
        const phoneRegex = /^[0-9]{10}$/;
        const cleanPhone = formData.phone.replace(/\D/g, '');
        if (!phoneRegex.test(cleanPhone)) {
            showAlertMessage('error', 'Please enter a valid 10-digit phone number');
            setIsSubmitting(false);
            return;
        }

        // Email validation
        const emailRegex = /\S+@\S+\.\S+/;
        if (!emailRegex.test(formData.email)) {
            showAlertMessage('error', 'Please enter a valid email address');
            setIsSubmitting(false);
            return;
        }

        // Password validation with all requirements
        if (!passwordValidation.length || !passwordValidation.letter || !passwordValidation.number || !passwordValidation.special) {
            showAlertMessage('error', 'Password does not meet all requirements');
            setIsSubmitting(false);
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            showAlertMessage('error', 'Passwords do not match');
            setIsSubmitting(false);
            return;
        }

        // Security questions validation
        if (!formData.securityQuestion1 || !formData.securityAnswer1 || !formData.securityQuestion2 || !formData.securityAnswer2) {
            showAlertMessage('error', 'Please answer both security questions');
            setIsSubmitting(false);
            return;
        }

        if (formData.securityQuestion1 === formData.securityQuestion2) {
            showAlertMessage('error', 'Please select different security questions');
            setIsSubmitting(false);
            return;
        }

        try {
            // Create complete user data object
            const userData = {
                fullName: formData.fullName.trim(),
                phone: cleanPhone,
                email: formData.email.toLowerCase().trim(),
                password: formData.password,
                confirmPassword: formData.confirmPassword,
                termsAccepted: formData.termsAccepted,
                securityQuestion1: formData.securityQuestion1,
                securityAnswer1: formData.securityAnswer1.toLowerCase().trim(),
                securityQuestion2: formData.securityQuestion2,
                securityAnswer2: formData.securityAnswer2.toLowerCase().trim(),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                accountStatus: 'active',
                lastLogin: null,
                loginAttempts: 0,
                profileCompleted: false,
                emailVerified: false,
                phoneVerified: false
            };

            console.log('Sending signup data:', userData);

            // Call API to save user data - CORRECTED ENDPOINT
            const response = await fetch('http://localhost:2026/api/users/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Failed to create account');
            }

            // Show success alert
            showAlertMessage('success', 'Account created successfully! Redirecting to login...');

            // Redirect to login after 2 seconds
            setTimeout(() => {
                navigate('/userlogin');
            }, 2000);

        } catch (err) {
            console.error('Signup error:', err);
            showAlertMessage('error', err.message || 'Failed to create account. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleLoginRedirect = () => {
        navigate('/login');
    };

    const handleBackToHome = () => {
        navigate('/');
    };

    // Password requirement component
    const PasswordRequirement = ({ met, text }) => (
        <div className="password-requirement">
            <div className={`requirement-icon ${met ? 'met' : 'not-met'}`}>
                {met ? <Check size={12} /> : <X size={12} />}
            </div>
            <span className={`requirement-text ${met ? 'met' : ''}`}>{text}</span>
        </div>
    );

    return (
        <>
            <style jsx>{`
                .signup-container {
                    min-height: 100vh;
                    background: linear-gradient(135deg, #F5E6D3 0%, #E8D5C4 50%, #F5E6D3 100%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem 1rem;
                }

                .signup-card {
                    background: #FFFFFF;
                    border-radius: 1rem;
                    box-shadow: 0 20px 40px rgba(101, 67, 33, 0.15);
                    overflow: hidden;
                    width: 100%;
                    max-width: 500px;
                    position: relative;
                    border: 2px solid #C19A6B;
                }

                .signup-header {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
                    padding: 1.5rem;
                    text-align: center;
                    color: #FFF8DC;
                }

                .logo-section {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.75rem;
                    margin-bottom: 0.75rem;
                }

                .logo-icon {
                    height: 2.5rem;
                    width: 2.5rem;
                    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
                    color: #F4A460;
                }

                .brand-name {
                    font-size: 1.5rem;
                    font-weight: 700;
                    background: linear-gradient(45deg, #FFF8DC, #F4A460);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .signup-title {
                    font-size: 1.25rem;
                    font-weight: 600;
                    margin: 0.25rem 0;
                    color: #FFF8DC;
                }

                .signup-subtitle {
                    font-size: 0.75rem;
                    opacity: 0.9;
                    margin: 0;
                    color: #F4A460;
                }

                .signup-form {
                    padding: 1.5rem;
                    background: #FFFFFF;
                    max-height: 80vh;
                    overflow-y: auto;
                }

                .form-group {
                    margin-bottom: 1.25rem;
                }

                .input-label {
                    display: block;
                    color: #5D4037;
                    font-size: 0.875rem;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                }

                .label-icon {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: #5D4037;
                }

                .input-wrapper {
                    position: relative;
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

                .input-with-icon {
                    padding-left: 2.5rem;
                }

                .input-icon {
                    position: absolute;
                    left: 1rem;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #8B4513;
                    height: 1rem;
                    width: 1rem;
                }

                .password-toggle {
                    position: absolute;
                    right: 0.75rem;
                    top: 50%;
                    transform: translateY(-50%);
                    background: none;
                    border: none;
                    color: #8B6914;
                    cursor: pointer;
                    padding: 0.25rem;
                }

                .password-toggle:hover {
                    color: #8B4513;
                }

                .terms-section {
                    display: flex;
                    align-items: flex-start;
                    gap: 0.5rem;
                    margin-bottom: 1.5rem;
                    padding: 1rem;
                    background-color: #FFF8F0;
                    border-radius: 0.5rem;
                    border: 1px solid #D2B48C;
                }

                .terms-checkbox {
                    margin-top: 0.25rem;
                    width: 1rem;
                    height: 1rem;
                    border-radius: 0.25rem;
                    border: 2px solid #D2B48C;
                    cursor: pointer;
                    accent-color: #8B4513;
                }

                .terms-label {
                    color: #5D4037;
                    font-size: 0.875rem;
                    line-height: 1.4;
                }

                .terms-link {
                    color: #A0522D;
                    text-decoration: none;
                    font-weight: 500;
                }

                .terms-link:hover {
                    text-decoration: underline;
                    color: #8B4513;
                }

                .signup-button {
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
                    margin-bottom: 1rem;
                    box-shadow: 0 2px 8px rgba(139, 69, 19, 0.3);
                }

                .signup-button:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.5);
                    background: linear-gradient(135deg, #A0522D 0%, #8B4513 50%, #5D3A1A 100%);
                }

                .signup-button:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }

                .login-section {
                    text-align: center;
                    color: #6B4423;
                    font-size: 0.875rem;
                    margin-top: 1rem;
                }

                .login-link {
                    color: #A0522D;
                    font-weight: 600;
                    cursor: pointer;
                    text-decoration: none;
                    margin-left: 0.25rem;
                }

                .login-link:hover {
                    text-decoration: underline;
                    color: #8B4513;
                }

                .back-link {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    color: #A0522D;
                    font-size: 0.875rem;
                    font-weight: 500;
                    cursor: pointer;
                    text-decoration: none;
                    margin-top: 1rem;
                }

                .back-link:hover {
                    text-decoration: underline;
                    color: #8B4513;
                }

                @media (max-width: 480px) {
                    .signup-card {
                        max-width: 100%;
                    }
                    
                    .signup-header {
                        padding: 1.25rem;
                    }
                    
                    .signup-form {
                        padding: 1.25rem;
                    }
                }

                /* Alert Popup Styles */
                .alert-container {
                    position: fixed;
                    top: 1rem;
                    right: 1rem;
                    z-index: 1000;
                    max-width: 400px;
                    width: 100%;
                }

                .alert-popup {
                    padding: 1rem;
                    border-radius: 0.5rem;
                    margin-bottom: 1rem;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    animation: slideInRight 0.3s ease;
                    box-shadow: 0 4px 12px rgba(101, 67, 33, 0.2);
                }

                .alert-error {
                    background-color: #FFE4E1;
                    color: #8B0000;
                    border: 1px solid #CD5C5C;
                }

                .alert-success {
                    background-color: #E8F5E9;
                    color: #2E7D32;
                    border: 1px solid #81C784;
                }

                .alert-close {
                    background: none;
                    border: none;
                    color: inherit;
                    cursor: pointer;
                    padding: 0.25rem;
                    margin-left: auto;
                    opacity: 0.7;
                }

                .alert-close:hover {
                    opacity: 1;
                }

                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }

                .spinner {
                    width: 1rem;
                    height: 1rem;
                    border: 2px solid rgba(255, 248, 220, 0.3);
                    border-top-color: #FFF8DC;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    display: inline-block;
                    margin-right: 0.5rem;
                }

                @keyframes spin {
                    to {
                        transform: rotate(360deg);
                    }
                }

                .password-strength {
                    margin-top: 0.25rem;
                    font-size: 0.75rem;
                    color: #8B6914;
                }

                .password-strength.weak {
                    color: #8B0000;
                }

                .password-strength.medium {
                    color: #B8860B;
                }

                .password-strength.strong {
                    color: #2E7D32;
                }

                /* Password Requirements Styles */
                .password-requirements {
                    margin-top: 0.5rem;
                    padding: 0.75rem;
                    background-color: #FFF8F0;
                    border-radius: 0.5rem;
                    border: 1px solid #D2B48C;
                }

                .requirements-title {
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: #5D4037;
                    margin-bottom: 0.5rem;
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                }

                .password-requirement {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    margin-bottom: 0.25rem;
                }

                .requirement-icon {
                    width: 1rem;
                    height: 1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                }

                .requirement-icon.met {
                    background-color: #2E7D32;
                    color: white;
                }

                .requirement-icon.not-met {
                    background-color: #D2B48C;
                    color: #8B6914;
                }

                .requirement-text {
                    font-size: 0.75rem;
                    color: #8B6914;
                }

                .requirement-text.met {
                    color: #2E7D32;
                    font-weight: 500;
                }

                /* Security Questions Section */
                .security-section {
                    margin: 2rem 0;
                    padding: 1.5rem;
                    background: linear-gradient(135deg, #FFF8F0 0%, #FFFAF0 100%);
                    border-radius: 0.75rem;
                    border: 2px solid #C19A6B;
                }

                .security-header {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    margin-bottom: 1rem;
                    color: #8B4513;
                }

                .security-title {
                    font-size: 1rem;
                    font-weight: 600;
                    color: #5D4037;
                }

                .security-description {
                    font-size: 0.875rem;
                    color: #6B4423;
                    margin-bottom: 1.5rem;
                    line-height: 1.5;
                }

                .select-wrapper {
                    position: relative;
                    margin-bottom: 1rem;
                }

                .select-arrow {
                    position: absolute;
                    right: 0.75rem;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #8B6914;
                    pointer-events: none;
                }

                .select-input {
                    appearance: none;
                    background-color: #FFFFFF;
                    width: 100%;
                    padding: 0.75rem 1rem;
                    padding-right: 2.5rem;
                    border: 2px solid #D2B48C;
                    border-radius: 0.5rem;
                    font-size: 0.875rem;
                    transition: all 0.3s ease;
                    color: #5D4037;
                    cursor: pointer;
                }

                .select-input:focus {
                    outline: none;
                    border-color: #8B4513;
                    box-shadow: 0 0 0 3px rgba(139, 69, 19, 0.1);
                    background: #FFFFFF;
                }

                .security-answer {
                    width: 100%;
                    padding: 0.75rem 1rem;
                    border: 2px solid #D2B48C;
                    border-radius: 0.5rem;
                    font-size: 0.875rem;
                    transition: all 0.3s ease;
                    background: #FFFFFF;
                    color: #5D4037;
                    box-sizing: border-box;
                }

                .security-answer:focus {
                    outline: none;
                    border-color: #8B4513;
                    box-shadow: 0 0 0 3px rgba(139, 69, 19, 0.1);
                    background: #FFFFFF;
                }

                .question-group {
                    margin-bottom: 1.5rem;
                }

                .question-label {
                    display: block;
                    color: #5D4037;
                    font-size: 0.875rem;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
            `}</style>

            {/* Alert Popup Container */}
            {showAlert && (
                <div className="alert-container">
                    <div className={`alert-popup alert-${alertType}`}>
                        <AlertCircle size={20} />
                        <span>{alertMessage}</span>
                        <button
                            className="alert-close"
                            onClick={() => setShowAlert(false)}
                        >
                            <X size={18} />
                        </button>
                    </div>
                </div>
            )}

            <div className="signup-container">
                <div className="signup-card">
                    {/* Header */}
                    <div className="signup-header">
                        <div className="logo-section">
                            <Book className="logo-icon" />
                            <span className="brand-name">Venkateswara Bookstore</span>
                        </div>
                        <h1 className="signup-title">Create Account</h1>
                        <p className="signup-subtitle">Join our community of readers</p>
                    </div>

                    {/* Form */}
                    <form className="signup-form" onSubmit={handleSubmit}>
                        {/* Full Name Field */}
                        <div className="form-group">
                            <label className="input-label">
                                <span className="label-icon">
                                    <User size={16} />
                                    Full Name
                                </span>
                            </label>
                            <div className="input-wrapper">
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>
                        </div>

                        {/* Phone Number Field */}
                        <div className="form-group">
                            <label className="input-label">
                                <span className="label-icon">
                                    <Phone size={16} />
                                    Phone Number
                                </span>
                            </label>
                            <div className="input-wrapper">
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="Enter your 10-digit phone number"
                                    maxLength="10"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email Field */}
                        <div className="form-group">
                            <label className="input-label">
                                <span className="label-icon">
                                    <Mail size={16} />
                                    Email Address
                                </span>
                            </label>
                            <div className="input-wrapper">
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="Enter your email address"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Field with Requirements */}
                        <div className="form-group">
                            <label className="input-label">
                                <span className="label-icon">
                                    <Lock size={16} />
                                    Password
                                </span>
                            </label>
                            <div className="input-wrapper">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="Create a password"
                                    required
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <Eye size={18} /> : <EyeClosedIcon size={18} />}
                                </button>
                            </div>

                            {/* Password Requirements */}
                            <div className="password-requirements">
                                <div className="requirements-title">
                                    <HelpCircle size={12} />
                                    Password must contain:
                                </div>
                                <PasswordRequirement
                                    met={passwordValidation.length}
                                    text="At least 6 characters"
                                />
                                <PasswordRequirement
                                    met={passwordValidation.letter}
                                    text="At least 1 letter"
                                />
                                <PasswordRequirement
                                    met={passwordValidation.number}
                                    text="At least 1 number"
                                />
                                <PasswordRequirement
                                    met={passwordValidation.special}
                                    text="At least 1 special character"
                                />
                            </div>
                        </div>

                        {/* Confirm Password Field */}
                        <div className="form-group">
                            <label className="input-label">
                                <span className="label-icon">
                                    <Lock size={16} />
                                    Confirm Password
                                </span>
                            </label>
                            <div className="input-wrapper">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="Confirm your password"
                                    required
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    {showConfirmPassword ? <Eye size={18} /> : <EyeClosedIcon size={18} />}
                                </button>
                            </div>
                            {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                                <div className="password-strength weak">
                                    Passwords do not match
                                </div>
                            )}
                        </div>

                        {/* Security Questions Section */}
                        <div className="security-section">
                            <div className="security-header">
                                <Shield size={20} />
                                <h3 className="security-title">Security Questions</h3>
                            </div>
                            <p className="security-description">
                                Set up security questions to protect your account.
                                These will be used to verify your identity if you forget your password.
                            </p>

                            {/* First Security Question */}
                            <div className="question-group">
                                <label className="question-label">
                                    <HelpCircle size={16} />
                                    Security Question 1
                                </label>
                                <div className="select-wrapper">
                                    <select
                                        name="securityQuestion1"
                                        value={formData.securityQuestion1}
                                        onChange={handleChange}
                                        className="select-input"
                                        required
                                    >
                                        <option value="">Select a security question</option>
                                        {securityQuestions.map((question, index) => (
                                            <option key={`q1-${index}`} value={question}>
                                                {question}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="select-arrow" size={16} />
                                </div>
                                <input
                                    type="text"
                                    name="securityAnswer1"
                                    value={formData.securityAnswer1}
                                    onChange={handleChange}
                                    className="security-answer"
                                    placeholder="Enter your answer"
                                    required
                                />
                            </div>

                            {/* Second Security Question */}
                            <div className="question-group">
                                <label className="question-label">
                                    <HelpCircle size={16} />
                                    Security Question 2
                                </label>
                                <div className="select-wrapper">
                                    <select
                                        name="securityQuestion2"
                                        value={formData.securityQuestion2}
                                        onChange={handleChange}
                                        className="select-input"
                                        required
                                    >
                                        <option value="">Select a security question</option>
                                        {securityQuestions
                                            .filter(q => q !== formData.securityQuestion1)
                                            .map((question, index) => (
                                                <option key={`q2-${index}`} value={question}>
                                                    {question}
                                                </option>
                                            ))
                                        }
                                    </select>
                                    <ChevronDown className="select-arrow" size={16} />
                                </div>
                                <input
                                    type="text"
                                    name="securityAnswer2"
                                    value={formData.securityAnswer2}
                                    onChange={handleChange}
                                    className="security-answer"
                                    placeholder="Enter your answer"
                                    required
                                />
                            </div>
                        </div>

                        {/* Terms and Conditions */}
                        <div className="terms-section">
                            <input
                                type="checkbox"
                                name="termsAccepted"
                                checked={formData.termsAccepted}
                                onChange={handleChange}
                                className="terms-checkbox"
                                required
                            />
                            <label className="terms-label">
                                I agree to the{' '}
                                <a href="#terms" className="terms-link">Terms of Service</a>
                                {' '}and{' '}
                                <a href="#privacy" className="terms-link">Privacy Policy</a>
                            </label>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="signup-button"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="spinner"></span>
                                    Creating Account...
                                </>
                            ) : (
                                'Create Account'
                            )}
                        </button>

                        {/* Login Link */}
                        <div className="login-section">
                            Already have an account?
                            <span className="login-link" onClick={handleLoginRedirect}>
                                Login
                            </span>
                        </div>

                        {/* Back to Home */}
                        <div className="back-link" onClick={handleBackToHome}>
                            ← Back to Home
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default UserSignup;