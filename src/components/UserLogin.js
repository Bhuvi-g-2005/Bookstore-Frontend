import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Book, Phone, Lock, Eye, EyeOff, AlertCircle, EyeClosedIcon } from 'lucide-react';

const UserLogin = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        phone: '',
        password: '',
        rememberMe: false
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [alertType, setAlertType] = useState('');
    const [alertMessage, setAlertMessage] = useState('');

    // Load remembered phone on component mount
    useEffect(() => {
        const rememberedPhone = localStorage.getItem('rememberedPhone');
        if (rememberedPhone) {
            setFormData(prev => ({
                ...prev,
                phone: rememberedPhone,
                rememberMe: true
            }));
        }
    }, []);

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
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setShowAlert(false);

        // Phone number validation
        const phoneRegex = /^[0-9]{10}$/;
        const cleanPhone = formData.phone.replace(/\D/g, '');

        if (!formData.phone || !formData.password) {
            showAlertMessage('error', 'Please fill in all fields');
            setIsSubmitting(false);
            return;
        }

        if (!phoneRegex.test(cleanPhone)) {
            showAlertMessage('error', 'Please enter a valid 10-digit phone number');
            setIsSubmitting(false);
            return;
        }

        try {
            // Call login API
            const response = await fetch('http://localhost:2026/api/users/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    phone: cleanPhone,
                    password: formData.password
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Login failed');
            }

            // Login successful
            showAlertMessage('success', 'Login successful! Redirecting...');

            // Store user data in localStorage with key 'bookstoreuser'
            const userData = {
                isLoggedIn: true,
                phone: result.data.phone,
                email: result.data.email,
                fullName: result.data.fullName,
                accountStatus: result.data.accountStatus,
                lastLogin: new Date().toISOString(),
                userId: result.data.id || cleanPhone
            };

            localStorage.setItem('bookstoreuser', userData.phone);

            // If remember me is checked, store phone for auto-fill next time
            if (formData.rememberMe) {
                localStorage.setItem('rememberedPhone', cleanPhone);
            } else {
                localStorage.removeItem('rememberedPhone');
            }

            // Redirect to dashboard after 2 seconds
            setTimeout(() => {
                navigate('/');
            }, 2000);

        } catch (err) {
            console.error('Login error:', err);
            showAlertMessage('error', err.message || 'Login failed. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleForgotPassword = () => {
        navigate('/forgot-password');
    };

    const handleSignupRedirect = () => {
        navigate('/usersignup');
    };

    const handleBackToHome = () => {
        navigate('/');
    };

    return (
        <>
            <style jsx>{`
                .login-container {
                    min-height: 100vh;
                    background: linear-gradient(135deg, #E8D5C4 0%, #F5E6D3 100%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem 1rem;
                }

                .login-card {
                    background: #FFFFFF;
                    border-radius: 1rem;
                    box-shadow: 0 20px 40px rgba(101, 67, 33, 0.15);
                    overflow: hidden;
                    width: 100%;
                    max-width: 28rem;
                    position: relative;
                    border: 2px solid #C19A6B;
                }

                .login-header {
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

                .login-title {
                    font-size: 1.5rem;
                    font-weight: 600;
                    margin: 0.5rem 0;
                    color: #FFF8DC;
                }

                .login-subtitle {
                    font-size: 0.875rem;
                    opacity: 0.9;
                    margin: 0;
                    color: #F4A460;
                }

                .login-form {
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

                .input-wrapper {
                    position: relative;
                    width: 100%;
                    box-sizing: border-box;
                }

                .form-input {
                    width: 100%;
                    padding: 0.75rem 1rem;
                    padding-left: 2.5rem;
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

                .remember-forgot {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1.5rem;
                    width: 100%;
                    box-sizing: border-box;
                }

                .checkbox-label {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: #5D4037;
                    font-size: 0.875rem;
                    cursor: pointer;
                    flex-shrink: 0;
                }

                .checkbox-input {
                    width: 1rem;
                    height: 1rem;
                    border-radius: 0.25rem;
                    border: 2px solid #D2B48C;
                    cursor: pointer;
                    accent-color: #8B4513;
                }

                .forgot-link {
                    color: #A0522D;
                    font-size: 0.875rem;
                    font-weight: 500;
                    cursor: pointer;
                    text-decoration: none;
                    transition: color 0.2s ease;
                    flex-shrink: 0;
                }

                .forgot-link:hover {
                    color: #8B4513;
                    text-decoration: underline;
                }

                .login-button {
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
                    box-sizing: border-box;
                    box-shadow: 0 2px 8px rgba(139, 69, 19, 0.3);
                }

                .login-button:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.5);
                    background: linear-gradient(135deg, #A0522D 0%, #8B4513 50%, #5D3A1A 100%);
                }

                .login-button:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }

                .signup-section {
                    text-align: center;
                    color: #6B4423;
                    font-size: 0.875rem;
                    margin-top: 1rem;
                    width: 100%;
                    box-sizing: border-box;
                }

                .signup-link {
                    color: #A0522D;
                    font-weight: 600;
                    cursor: pointer;
                    text-decoration: none;
                    margin-left: 0.25rem;
                }

                .signup-link:hover {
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
                    width: 100%;
                    box-sizing: border-box;
                }

                .back-link:hover {
                    text-decoration: underline;
                    color: #8B4513;
                }

                @media (max-width: 640px) {
                    .login-card {
                        max-width: 100%;
                    }
                    
                    .login-header {
                        padding: 1.5rem;
                    }
                    
                    .login-form {
                        padding: 1.5rem;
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
            `}</style>

            {/* Alert Popup Container */}
            {showAlert && (
                <div className="alert-container">
                    <div className={`alert-popup alert-${alertType}`}>
                        <AlertCircle size={20} />
                        <span>{alertMessage}</span>
                    </div>
                </div>
            )}

            <div className="login-container">
                <div className="login-card">
                    {/* Header */}
                    <div className="login-header">
                        <div className="logo-section">
                            <Book className="logo-icon" />
                            <span className="brand-name">Venkateswara Bookstore</span>
                        </div>
                        <h1 className="login-title">Welcome Back</h1>
                        <p className="login-subtitle">Login to your account</p>
                    </div>

                    {/* Form */}
                    <form className="login-form" onSubmit={handleSubmit}>
                        {/* Phone Number Field */}
                        <div className="form-group">
                            <label className="input-label">
                                <Phone className="input-icon" />
                                Phone Number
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

                        {/* Password Field */}
                        <div className="form-group">
                            <label className="input-label">
                                <Lock className="input-icon" />
                                Password
                            </label>
                            <div className="input-wrapper">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="Enter your password"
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
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="remember-forgot">
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    name="rememberMe"
                                    checked={formData.rememberMe}
                                    onChange={handleChange}
                                    className="checkbox-input"
                                />
                                Remember me
                            </label>
                            <div className="forgot-link" onClick={handleForgotPassword}>
                                Forgot Password?
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="login-button"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="spinner"></span>
                                    Signing in...
                                </>
                            ) : (
                                'Login'
                            )}
                        </button>

                        {/* Sign Up Link */}
                        <div className="signup-section">
                            Don't have an account?
                            <span className="signup-link" onClick={handleSignupRedirect}>
                                Sign up now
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

export default UserLogin;