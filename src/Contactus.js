import React, { useState } from 'react';
import {
  Phone, Mail, MapPin, Clock, MessageSquare,
  Send, CheckCircle, AlertCircle, BookOpen,
  Facebook, Twitter, Instagram, Youtube, Home
} from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Success state
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setErrors({});

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);

    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Function to handle email clicks
  const handleEmailClick = (email) => {
    window.location.href = `mailto:${email}`;
  };

  // Function to handle phone calls
  const handlePhoneClick = (phoneNumber) => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <>
      <style jsx>{`
        /* Main Container */
        .contact-container {
          background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
          min-height: 100vh;
          padding: 4rem 1rem;
          position: relative;
          overflow: hidden;
        }

        .contact-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #F4A460, transparent);
        }

        /* Content Wrapper */
        .contact-content {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        /* Back to Home Button */
        .back-to-home {
          position: fixed;
          top: 1.5rem;
          left: 1.5rem;
          z-index: 100;
        }

        .home-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: white;
          color: #8B4513;
          border: 2px solid #8B4513;
          border-radius: 50px;
          padding: 0.75rem 1.5rem;
          font-weight: 600;
          font-size: 0.875rem;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(139, 69, 19, 0.15);
        }

        .home-button:hover {
          background: #8B4513;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(139, 69, 19, 0.25);
        }

        .home-button-icon {
          height: 1.25rem;
          width: 1.25rem;
        }

        /* Responsive adjustment for back button */
        @media (max-width: 768px) {
          .back-to-home {
            position: relative;
            top: 0;
            left: 0;
            margin-bottom: 1.5rem;
            text-align: center;
          }
          
          .home-button {
            width: fit-content;
            margin: 0 auto;
          }
        }

        /* Header */
        .contact-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .contact-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .logo-icon {
          height: 2.5rem;
          width: 2.5rem;
          color: #F4A460;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
        }

        .contact-title {
          font-size: 2.5rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          background: linear-gradient(45deg, #FFF8DC, #F4A460);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .contact-subtitle {
          color: #FFF8DC;
          font-size: 1.125rem;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto;
        }

        /* Grid Layout */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
        }

        @media (min-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
          }
        }

        /* Contact Info Section */
        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .info-section {
          background: rgba(255, 248, 220, 0.05);
          border-radius: 1rem;
          padding: 2rem;
          border: 1px solid rgba(244, 164, 96, 0.1);
          transition: all 0.3s ease;
        }

        .info-section:hover {
          border-color: rgba(244, 164, 96, 0.3);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(101, 67, 33, 0.3);
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .section-icon {
          height: 1.5rem;
          width: 1.5rem;
          color: #F4A460;
        }

        .section-title {
          color: #FFF8DC;
          font-size: 1.25rem;
          font-weight: 700;
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1rem;
          border-radius: 0.75rem;
          background: rgba(255, 248, 220, 0.03);
          transition: all 0.3s ease;
          cursor: pointer;
          margin-bottom: 0.75rem;
        }

        .contact-item:hover {
          background: rgba(255, 248, 220, 0.08);
          transform: translateX(4px);
        }

        .item-icon {
          color: #F4A460;
          height: 1.25rem;
          width: 1.25rem;
          margin-top: 0.25rem;
          flex-shrink: 0;
        }

        .item-content {
          flex: 1;
        }

        .item-label {
          color: #FFF8DC;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .item-value {
          color: #FFF8DC;
          font-size: 1rem;
          transition: color 0.3s ease;
        }

        .contact-item:hover .item-value {
          color: #F4A460;
        }

        /* Social Links */
        .social-section {
          text-align: center;
        }

        .social-title {
          color: #FFF8DC;
          font-size: 1.125rem;
          margin-bottom: 1.5rem;
          font-weight: 600;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          background: rgba(255, 248, 220, 0.1);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .social-link:hover {
          background: rgba(255, 248, 220, 0.2);
          transform: translateY(-2px);
        }

        .social-icon {
          color: #FFF8DC;
          height: 1.5rem;
          width: 1.5rem;
          transition: all 0.3s ease;
        }

        .social-link:hover .social-icon {
          color: #F4A460;
        }

        /* Form Section */
        .form-section {
          background: rgba(255, 248, 220, 0.05);
          border-radius: 1rem;
          padding: 2rem;
          border: 1px solid rgba(244, 164, 96, 0.1);
        }

        .form-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        .form-icon {
          height: 1.5rem;
          width: 1.5rem;
          color: #F4A460;
        }

        .form-title {
          color: #FFF8DC;
          font-size: 1.5rem;
          font-weight: 700;
        }

        /* Form Styles */
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-label {
          color: #FFF8DC;
          font-size: 0.875rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .required {
          color: #F4A460;
        }

        .form-input {
          background: rgba(255, 248, 220, 0.1);
          border: 1px solid rgba(244, 164, 96, 0.2);
          border-radius: 0.5rem;
          padding: 0.875rem 1rem;
          color: #FFF8DC;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-input:focus {
          outline: none;
          border-color: #F4A460;
          box-shadow: 0 0 0 2px rgba(244, 164, 96, 0.2);
        }

        .form-input::placeholder {
          color: rgba(255, 248, 220, 0.5);
        }

        .form-input.error {
          border-color: #ff6b6b;
          box-shadow: 0 0 0 2px rgba(255, 107, 107, 0.2);
        }

        .error-message {
          color: #ff6b6b;
          font-size: 0.875rem;
          min-height: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .error-icon {
          height: 1rem;
          width: 1rem;
        }

        textarea.form-input {
          min-height: 150px;
          resize: vertical;
        }

        /* Submit Button */
        .submit-button {
          background: linear-gradient(45deg, #F4A460, #D2691E);
          color: #FFF8DC;
          border: none;
          border-radius: 0.5rem;
          padding: 1rem 2rem;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .submit-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(101, 67, 33, 0.3);
        }

        .submit-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .button-icon {
          height: 1.25rem;
          width: 1.25rem;
        }

        /* Status Messages */
        .status-message {
          padding: 1rem;
          border-radius: 0.5rem;
          margin-top: 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .status-success {
          background: rgba(46, 204, 113, 0.1);
          border: 1px solid rgba(46, 204, 113, 0.2);
          color: #27ae60;
        }

        .status-error {
          background: rgba(255, 107, 107, 0.1);
          border: 1px solid rgba(255, 107, 107, 0.2);
          color: #ff6b6b;
        }

        .status-icon {
          height: 1.25rem;
          width: 1.25rem;
        }

        /* Map Section */
        .map-section {
          grid-column: 1 / -1;
          margin-top: 2rem;
        }

        .map-container {
          background: rgba(255, 248, 220, 0.05);
          border-radius: 1rem;
          padding: 2rem;
          border: 1px solid rgba(244, 164, 96, 0.1);
        }

        .map-placeholder {
          background: rgba(255, 248, 220, 0.1);
          border-radius: 0.5rem;
          height: 300px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          color: #FFF8DC;
          font-size: 1rem;
        }

        .map-icon {
          height: 3rem;
          width: 3rem;
          color: #F4A460;
          opacity: 0.7;
        }

        /* Responsive Adjustments */
        @media (max-width: 768px) {
          .contact-container {
            padding: 2rem 1rem;
          }
          
          .contact-title {
            font-size: 2rem;
          }
          
          .info-section, .form-section, .map-container {
            padding: 1.5rem;
          }
          
          .contact-item {
            padding: 0.75rem;
          }
        }
      `}</style>

      <div className="contact-container">
        {/* Back to Home Button */}
        <div className="back-to-home">
          <a href="/" className="home-button">
            <Home className="home-button-icon" />
            <span>Back to Home</span>
          </a>
        </div>

        <div className="contact-content">

          {/* Header */}
          <div className="contact-header">
            <div className="contact-logo">
              <BookOpen className="logo-icon" />
            </div>
            <h1 className="contact-title">Get in Touch</h1>
            <p className="contact-subtitle">
              Have questions, suggestions, or need assistance? We're here to help!
              Reach out to us through any of the channels below or send us a message.
            </p>
          </div>

          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info">
              {/* Store Information */}
              <div className="info-section">
                <div className="section-header">
                  <MapPin className="section-icon" />
                  <h2 className="section-title">Store Location</h2>
                </div>
                <div className="contact-item">
                  <MapPin className="item-icon" />
                  <div className="item-content">
                    <div className="item-label">Main Store Address</div>
                    <div className="item-value">
                      123 Book Street, Knowledge Lane<br />
                      Hyderabad, Telangana 500001
                    </div>
                  </div>
                </div>
                <div className="contact-item">
                  <Clock className="item-icon" />
                  <div className="item-content">
                    <div className="item-label">Business Hours</div>
                    <div className="item-value">
                      <strong>Mon - Sat:</strong> 9:00 AM - 8:00 PM<br />
                      <strong>Sunday:</strong> 10:00 AM - 6:00 PM
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Methods */}
              <div className="info-section">
                <div className="section-header">
                  <MessageSquare className="section-icon" />
                  <h2 className="section-title">Contact Methods</h2>
                </div>
                <div
                  className="contact-item clickable-item"
                  onClick={() => handlePhoneClick('+918012345678')}
                >
                  <Phone className="item-icon" />
                  <div className="item-content">
                    <div className="item-label">Call Us</div>
                    <div className="item-value">+91 801 234 5678</div>
                  </div>
                </div>
                <div
                  className="contact-item clickable-item"
                  onClick={() => handleEmailClick('support@venkateswarabooks.com')}
                >
                  <Mail className="item-icon" />
                  <div className="item-content">
                    <div className="item-label">Email Us</div>
                    <div className="item-value">support@venkateswarabooks.com</div>
                  </div>
                </div>
                <div
                  className="contact-item clickable-item"
                  onClick={() => handleEmailClick('bulk@venkateswarabooks.com')}
                >
                  <BookOpen className="item-icon" />
                  <div className="item-content">
                    <div className="item-label">Bulk Orders</div>
                    <div className="item-value">bulk@venkateswarabooks.com</div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="social-section">
                <h3 className="social-title">Follow Us on Social Media</h3>
                <div className="social-links">
                  <a
                    href="https://facebook.com/venkateswarabookstore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="Follow us on Facebook"
                  >
                    <Facebook className="social-icon" />
                  </a>
                  <a
                    href="https://twitter.com/venkateswarabooks"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="Follow us on Twitter"
                  >
                    <Twitter className="social-icon" />
                  </a>
                  <a
                    href="https://instagram.com/venkateswarabookstore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="Follow us on Instagram"
                  >
                    <Instagram className="social-icon" />
                  </a>
                  <a
                    href="https://youtube.com/venkateswarabookstore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="Subscribe to our YouTube channel"
                  >
                    <Youtube className="social-icon" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="form-section">
              <div className="form-header">
                <MessageSquare className="form-icon" />
                <h2 className="form-title">Send us a Message</h2>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">
                    Full Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <div className="error-message">
                      <AlertCircle className="error-icon" />
                      {errors.name}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Email Address <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <div className="error-message">
                      <AlertCircle className="error-icon" />
                      {errors.email}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Message <span className="required">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-input ${errors.message ? 'error' : ''}`}
                    placeholder="How can we help you?"
                  />
                  {errors.message && (
                    <div className="error-message">
                      <AlertCircle className="error-icon" />
                      {errors.message}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="button-icon" />
                      Send Message
                    </>
                  )}
                </button>

                {submitStatus === 'success' && (
                  <div className="status-message status-success">
                    <CheckCircle className="status-icon" />
                    Thank you for your message! We'll get back to you soon.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="status-message status-error">
                    <AlertCircle className="status-icon" />
                    Something went wrong. Please try again.
                  </div>
                )}
              </form>
            </div>

            {/* Map Section */}
            <div className="map-section">
              <div className="map-container">
                <div className="section-header">
                  <MapPin className="section-icon" />
                  <h2 className="section-title">Find Us on Map</h2>
                </div>
                <div className="map-placeholder">
                  <MapPin className="map-icon" />
                  <p>Interactive Map Here</p>
                  <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>
                    (Google Maps integration can be added here)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}