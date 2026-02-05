import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Book, Phone, Lock, ArrowLeft, AlertCircle, CheckCircle, Eye, EyeOff } from 'lucide-react';

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        phone: '',
        securityAnswers: {
            question1: '',
            question2: ''
        },
        newPassword: '',
        confirmPassword: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [userSecurityQuestions, setUserSecurityQuestions] = useState(null);
    const [userId, setUserId] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith('answer')) {
            const questionNum = name.replace('answer', '');
            setFormData(prev => ({
                ...prev,
                securityAnswers: {
                    ...prev.securityAnswers,
                    [`question${questionNum}`]: value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const formatPhoneNumber = (value) => {
        const phoneNumber = value.replace(/\D/g, '');
        if (phoneNumber.length >= 7) {
            return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
        } else if (phoneNumber.length >= 4) {
            return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3, 6)}`;
        } else if (phoneNumber.length >= 1) {
            return phoneNumber;
        }
        return '';
    };

    const handlePhoneChange = (e) => {
        const formattedPhone = formatPhoneNumber(e.target.value);
        setFormData(prev => ({
            ...prev,
            phone: formattedPhone
        }));
    };

    const handlePhoneSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        const phoneRegex = /^[0-9]{10}$/;
        const cleanPhone = formData.phone.replace(/\D/g, '');

        if (!phoneRegex.test(cleanPhone)) {
            setError('Please enter a valid 10-digit phone number');
            setIsSubmitting(false);
            return;
        }

        try {
            // Fetch users from API
            const response = await fetch('http://localhost:2026/api/users');
            const result = await response.json();

            if (!result.success || !result.data) {
                setError('Unable to verify phone number. Please try again.');
                setIsSubmitting(false);
                return;
            }

            // Find user by phone number
            const usersArray = Object.entries(result.data);
            const matchedUser = usersArray.find(([id, userData]) => userData.phone === cleanPhone);

            if (matchedUser) {
                const [foundUserId, userData] = matchedUser;

                // Check if user has security questions set up
                if (userData.securityQuestions &&
                    userData.securityQuestions.question1 &&
                    userData.securityQuestions.question2) {

                    setUserId(foundUserId);
                    setUserSecurityQuestions({
                        question1: userData.securityQuestions.question1,
                        question2: userData.securityQuestions.question2,
                        answer1: userData.securityQuestions.answer1,
                        answer2: userData.securityQuestions.answer2
                    });
                    setStep(2);
                } else {
                    setError('Security questions not set up for this account. Please contact support.');
                }
            } else {
                setError('No account found with this phone number');
            }
        } catch (err) {
            console.error('Error verifying phone:', err);
            setError('An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSecurityQuestionsSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        if (!formData.securityAnswers.question1 || !formData.securityAnswers.question2) {
            setError('Please answer all security questions');
            setIsSubmitting(false);
            return;
        }

        try {
            await new Promise(resolve => setTimeout(resolve, 500));

            // Verify answers (case-insensitive comparison)
            const answer1Match = formData.securityAnswers.question1.toLowerCase().trim() ===
                userSecurityQuestions.answer1.toLowerCase().trim();
            const answer2Match = formData.securityAnswers.question2.toLowerCase().trim() ===
                userSecurityQuestions.answer2.toLowerCase().trim();

            if (answer1Match && answer2Match) {
                setStep(3);
            } else {
                setError('Security answers do not match. Please try again.');
                setFormData(prev => ({
                    ...prev,
                    securityAnswers: { question1: '', question2: '' }
                }));
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handlePasswordReset = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        if (!formData.newPassword || !formData.confirmPassword) {
            setError('Please fill in all fields');
            setIsSubmitting(false);
            return;
        }

        if (formData.newPassword.length < 6) {
            setError('Password must be at least 6 characters long');
            setIsSubmitting(false);
            return;
        }

        if (formData.newPassword !== formData.confirmPassword) {
            setError('Passwords do not match');
            setIsSubmitting(false);
            return;
        }

        try {
            const cleanPhone = formData.phone.replace(/\D/g, '');

            // Update password via new reset password API
            const response = await fetch('http://localhost:2026/api/users/reset-password', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    phone: cleanPhone,
                    password: formData.newPassword
                })
            });

            const result = await response.json();

            if (result.success) {
                setSuccess('Password reset successful! Redirecting to login...');
                setTimeout(() => {
                    navigate('/userlogin');
                }, 2000);
            } else {
                setError(result.message || 'Failed to reset password. Please try again.');
            }

        } catch (err) {
            console.error('Error resetting password:', err);
            setError('An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleBackToLogin = () => {
        navigate('/userlogin');
    };

    return (
        <>
            <style jsx>{`
                .forgot-container {
                    min-height: 100vh;
                    background: linear-gradient(135deg, #E8D5C4 0%, #F5E6D3 100%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem 1rem;
                }

                .forgot-card {
                    background: #FFFFFF;
                    border-radius: 1rem;
                    box-shadow: 0 20px 40px rgba(101, 67, 33, 0.15);
                    overflow: hidden;
                    width: 100%;
                    max-width: 32rem;
                    position: relative;
                    border: 2px solid #C19A6B;
                }

                .forgot-header {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
                    padding: 2rem;
                    text-align: center;
                    color: #FFF8DC;
                    position: relative;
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

                .forgot-title {
                    font-size: 1.5rem;
                    font-weight: 600;
                    margin: 0.5rem 0;
                    color: #FFF8DC;
                }

                .forgot-subtitle {
                    font-size: 0.875rem;
                    opacity: 0.9;
                    margin: 0;
                    color: #F4A460;
                }

                .progress-bar {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 1.5rem;
                    position: relative;
                }

                .progress-step {
                    flex: 1;
                    text-align: center;
                    position: relative;
                }

                .progress-circle {
                    width: 2rem;
                    height: 2rem;
                    border-radius: 50%;
                    background: rgba(255, 248, 220, 0.3);
                    border: 2px solid #F4A460;
                    margin: 0 auto 0.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.875rem;
                    font-weight: 600;
                    color: #F4A460;
                    position: relative;
                    z-index: 2;
                }

                .progress-step.active .progress-circle {
                    background: #F4A460;
                    color: #8B4513;
                    box-shadow: 0 0 0 4px rgba(244, 164, 96, 0.3);
                }

                .progress-step.completed .progress-circle {
                    background: #90EE90;
                    border-color: #90EE90;
                    color: #2E7D32;
                }

                .progress-label {
                    font-size: 0.75rem;
                    color: #F4A460;
                }

                .progress-line {
                    position: absolute;
                    top: 1rem;
                    left: 0;
                    right: 0;
                    height: 2px;
                    background: rgba(244, 164, 96, 0.3);
                    z-index: 1;
                }

                .progress-line-fill {
                    height: 100%;
                    background: #F4A460;
                    transition: width 0.3s ease;
                }

                .forgot-form {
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
                    border: 2px solid #D2B48C;
                    border-radius: 0.5rem;
                    font-size: 0.875rem;
                    transition: all 0.3s ease;
                    box-sizing: border-box;
                    background: #FFFAF0;
                    color: #5D4037;
                }

                .form-input.with-icon {
                    padding-right: 2.75rem;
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
                    cursor: pointer;
                    color: #8B4513;
                    padding: 0.25rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: color 0.2s ease;
                }

                .password-toggle:hover {
                    color: #A0522D;
                }

                .security-question {
                    font-size: 0.875rem;
                    color: #6B4423;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                    padding: 0.75rem;
                    background: linear-gradient(135deg, #FFF8DC 0%, #F5E6D3 100%);
                    border-left: 3px solid #A0522D;
                    border-radius: 0.25rem;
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
                    margin-bottom: 1rem;
                    box-sizing: border-box;
                    box-shadow: 0 2px 8px rgba(139, 69, 19, 0.3);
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

                .message-container {
                    padding: 0.75rem 1rem;
                    border-radius: 0.5rem;
                    margin-bottom: 1rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    width: 100%;
                    box-sizing: border-box;
                }

                .error-message {
                    background-color: #FFE4E1;
                    color: #8B0000;
                    border: 1px solid #CD5C5C;
                }

                .success-message {
                    background-color: #E8F5E9;
                    color: #2E7D32;
                    border: 1px solid #81C784;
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

                .step-info {
                    background: linear-gradient(135deg, #FFF8DC 0%, #F5E6D3 100%);
                    padding: 1rem;
                    border-radius: 0.5rem;
                    margin-bottom: 1.5rem;
                    border-left: 4px solid #A0522D;
                }

                .step-info-text {
                    color: #6B4423;
                    font-size: 0.875rem;
                    line-height: 1.5;
                    margin: 0;
                }

                @media (max-width: 640px) {
                    .forgot-card {
                        max-width: 100%;
                    }
                    
                    .forgot-header {
                        padding: 1.5rem;
                    }
                    
                    .forgot-form {
                        padding: 1.5rem;
                    }

                    .progress-label {
                        font-size: 0.65rem;
                    }
                }
            `}</style>

            <div className="forgot-container">
                <div className="forgot-card">
                    <div className="forgot-header">
                        <div className="logo-section">
                            <Book className="logo-icon" />
                            <span className="brand-name">Venkateswara Bookstore</span>
                        </div>
                        <h1 className="forgot-title">Reset Password</h1>
                        <p className="forgot-subtitle">
                            {step === 1 && "Enter your phone number to get started"}
                            {step === 2 && "Answer your security questions"}
                            {step === 3 && "Create a new password"}
                        </p>

                        <div className="progress-bar">
                            <div className="progress-line">
                                <div
                                    className="progress-line-fill"
                                    style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
                                />
                            </div>
                            <div className={`progress-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                                <div className="progress-circle">
                                    {step > 1 ? <CheckCircle size={16} /> : '1'}
                                </div>
                                <div className="progress-label">Phone</div>
                            </div>
                            <div className={`progress-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
                                <div className="progress-circle">
                                    {step > 2 ? <CheckCircle size={16} /> : '2'}
                                </div>
                                <div className="progress-label">Verify</div>
                            </div>
                            <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
                                <div className="progress-circle">3</div>
                                <div className="progress-label">Reset</div>
                            </div>
                        </div>
                    </div>

                    <div className="forgot-form">
                        {error && (
                            <div className="message-container error-message">
                                <AlertCircle size={16} />
                                <span>{error}</span>
                            </div>
                        )}
                        {success && (
                            <div className="message-container success-message">
                                <CheckCircle size={16} />
                                <span>{success}</span>
                            </div>
                        )}

                        {step === 1 && (
                            <form onSubmit={handlePhoneSubmit}>
                                <div className="step-info">
                                    <p className="step-info-text">
                                        Enter the phone number associated with your account. We'll use it to verify your identity.
                                    </p>
                                </div>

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
                                            onChange={handlePhoneChange}
                                            className="form-input"
                                            placeholder="Enter your 10-digit phone number"
                                            maxLength="12"
                                            required
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="submit-button"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="spinner"></span>
                                            Verifying...
                                        </>
                                    ) : (
                                        'Continue'
                                    )}
                                </button>
                            </form>
                        )}

                        {step === 2 && userSecurityQuestions && (
                            <form onSubmit={handleSecurityQuestionsSubmit}>
                                <div className="step-info">
                                    <p className="step-info-text">
                                        Answer the security questions you set up during registration.
                                    </p>
                                </div>

                                <div className="form-group">
                                    <div className="security-question">
                                        {userSecurityQuestions.question1}
                                    </div>
                                    <div className="input-wrapper">
                                        <input
                                            type="text"
                                            name="answer1"
                                            value={formData.securityAnswers.question1}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Your answer"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <div className="security-question">
                                        {userSecurityQuestions.question2}
                                    </div>
                                    <div className="input-wrapper">
                                        <input
                                            type="text"
                                            name="answer2"
                                            value={formData.securityAnswers.question2}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Your answer"
                                            required
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="submit-button"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="spinner"></span>
                                            Verifying...
                                        </>
                                    ) : (
                                        'Verify Answers'
                                    )}
                                </button>
                            </form>
                        )}

                        {step === 3 && (
                            <form onSubmit={handlePasswordReset}>
                                <div className="step-info">
                                    <p className="step-info-text">
                                        Create a new password for your account. Make sure it's at least 6 characters long.
                                    </p>
                                </div>

                                <div className="form-group">
                                    <label className="input-label">
                                        <Lock className="input-icon" />
                                        New Password
                                    </label>
                                    <div className="input-wrapper">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="newPassword"
                                            value={formData.newPassword}
                                            onChange={handleChange}
                                            className="form-input with-icon"
                                            placeholder="Enter new password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="password-toggle"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="input-label">
                                        <Lock className="input-icon" />
                                        Confirm Password
                                    </label>
                                    <div className="input-wrapper">
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            className="form-input with-icon"
                                            placeholder="Confirm new password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="password-toggle"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="submit-button"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="spinner"></span>
                                            Resetting...
                                        </>
                                    ) : (
                                        'Reset Password'
                                    )}
                                </button>
                            </form>
                        )}

                        <div className="back-link" onClick={handleBackToLogin}>
                            <ArrowLeft size={16} />
                            Back to Login
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ForgotPassword;