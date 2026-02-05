import React from 'react';
import { Phone, Mail, Clock, Book, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BookstoreFooter() {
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
                /* Footer Styling - Matching Header Style */
                .footer-container {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
                    box-shadow: 0 -4px 6px rgba(101, 67, 33, 0.2);
                    position: relative;
                    overflow: hidden;
                }

                .footer-container::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 1px;
                    background: linear-gradient(90deg, transparent, #F4A460, transparent);
                }

                .footer-content {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 3rem 1rem;
                    position: relative;
                    z-index: 1;
                }

                /* Grid Layout */
                .footer-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 3rem;
                }

                @media (min-width: 768px) {
                    .footer-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                @media (min-width: 1024px) {
                    .footer-grid {
                        grid-template-columns: repeat(4, 1fr);
                        gap: 2rem;
                    }
                }

                /* About Section */
                .about-header {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 1rem;
                }

                .logo-icon {
                    height: 2rem;
                    width: 2rem;
                    color: #F4A460;
                    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
                }

                .about-title {
                    font-size: 1.25rem;
                    font-weight: 700;
                    letter-spacing: 0.5px;
                    background: linear-gradient(45deg, #FFF8DC, #F4A460);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .about-text {
                    color: #FFF8DC;
                    font-size: 0.875rem;
                    line-height: 1.6;
                    margin-bottom: 1.5rem;
                }

                .social-links {
                    display: flex;
                    gap: 1rem;
                    margin-top: 1.5rem;
                }

                .social-link {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 2.5rem;
                    height: 2.5rem;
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
                    height: 1.25rem;
                    width: 1.25rem;
                    transition: all 0.3s ease;
                }

                .social-link:hover .social-icon {
                    color: #F4A460;
                }

                /* Section Headers */
                .section-title {
                    color: #FFF8DC;
                    font-size: 1.125rem;
                    font-weight: 700;
                    margin-bottom: 1rem;
                    position: relative;
                    padding-bottom: 0.5rem;
                }

                .section-title::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: linear-gradient(to right, #F4A460, #D2691E);
                    transition: width 0.3s ease;
                    width: 2rem;
                }

                /* Links */
                .link-list {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }

                .footer-link {
                    color: #FFF8DC;
                    font-size: 0.875rem;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    padding: 0.5rem 0;
                    position: relative;
                    display: inline-block;
                    width: fit-content;
                    text-decoration: none;
                    cursor: pointer;
                }

                .footer-link:hover {
                    color: #F4A460;
                    transform: translateY(-1px);
                }

                .footer-link::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: linear-gradient(to right, #F4A460, #D2691E);
                    transition: width 0.3s ease;
                }

                .footer-link:hover::after {
                    width: 100%;
                }

                /* Contact Items */
                .contact-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 0.75rem;
                    padding: 0.75rem;
                    border-radius: 0.5rem;
                    transition: all 0.3s ease;
                }

                .contact-item:hover {
                    transform: translateY(-1px);
                }

                .contact-icon {
                    color: #F4A460;
                    height: 1rem;
                    width: 1rem;
                    margin-top: 0.25rem;
                    flex-shrink: 0;
                }

                .contact-content {
                    flex: 1;
                }

                .contact-label {
                    color: #FFF8DC;
                    font-size: 0.875rem;
                    font-weight: 600;
                    margin-bottom: 0.25rem;
                }

                .contact-value {
                    color: #FFF8DC;
                    font-size: 0.875rem;
                    transition: color 0.3s ease;
                    text-decoration: none;
                    cursor: pointer;
                    display: block;
                }

                .contact-value:hover {
                    color: #F4A460;
                }

                .clickable-item {
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .clickable-item:hover {
                    color: #F4A460;
                }

                /* Bulk Orders */
                .bulk-text {
                    color: #FFF8DC;
                    font-size: 0.875rem;
                    line-height: 1.6;
                    margin-bottom: 1.5rem;
                }

                /* Bottom Bar */
                .bottom-bar {
                    border-top: 1px solid rgba(255, 248, 220, 0.2);
                    margin-top: 3rem;
                    padding-top: 2rem;
                    text-align: center;
                }

                .copyright {
                    color: #FFF8DC;
                    font-size: 0.875rem;
                    position: relative;
                    display: inline-block;
                }

                .copyright::before,
                .copyright::after {
                    content: '✦';
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #F4A460;
                    font-size: 0.75rem;
                }

                .copyright::before {
                    left: -1.5rem;
                }

                .copyright::after {
                    right: -1.5rem;
                }

                /* External Link Icon */
                .external-link {
                    margin-left: 0.25rem;
                    font-size: 0.75rem;
                    opacity: 0.7;
                }

                /* Responsive Adjustments */
                @media (max-width: 640px) {
                    .footer-content {
                        padding: 2rem 1rem;
                    }
                    
                    .footer-grid {
                        gap: 2rem;
                    }
                    
                    .contact-item {
                        padding: 0.5rem;
                    }
                    
                    .social-link {
                        width: 2.25rem;
                        height: 2.25rem;
                    }
                }
            `}</style>

            <footer className="footer-container">
                <div className="footer-content">
                    <div className="footer-grid">
                        {/* About Section */}
                        <div>
                            <div className="about-header">
                                <Book className="logo-icon" />
                                <h3 className="about-title">Venkateswara Bookstore</h3>
                            </div>
                            <p className="about-text">
                                Your trusted destination for quality books, educational materials, and knowledge.
                                Serving readers since 1995 with passion and dedication.
                            </p>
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

                        {/* Quick Links */}
                        <div>
                            <h3 className="section-title">Quick Links</h3>
                            <ul className="link-list">
                                <li>
                                    <Link to="/aboutus" className="footer-link">
                                        About Us
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/contact" className="footer-link">
                                        Contact Us
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/faq" className="footer-link">
                                        FAQ's
                                    </Link>
                                </li>
                                <li>
                                    <a
                                        href="/terms-and-conditions.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-link"
                                    >
                                        Terms and Conditions
                                        <span className="external-link">↗</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/privacy-policy.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-link"
                                    >
                                        Privacy Policy
                                        <span className="external-link">↗</span>
                                    </a>
                                </li>
                                <li>
                                    <Link to="/return-policy" className="footer-link">
                                        Return Policy
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Bulk Orders */}
                        <div>
                            <h3 className="section-title">Bulk Orders</h3>
                            <p className="bulk-text">
                                Special discounts available for schools, colleges, and bulk purchases.
                                Contact us for customized quotes and educational institution packages.
                            </p>
                            <ul className="link-list">
                                <li className="contact-item clickable-item"
                                    onClick={() => handlePhoneClick('+918012345678')}>
                                    <Phone className="contact-icon" />
                                    <div className="contact-content">
                                        <p className="contact-label">Bulk Order Phone</p>
                                        <span className="contact-value">+91 801 234 5678</span>
                                    </div>
                                </li>
                                <li className="contact-item clickable-item"
                                    onClick={() => handleEmailClick('bulk@venkateswarabooks.com')}>
                                    <Mail className="contact-icon" />
                                    <div className="contact-content">
                                        <p className="contact-label">Bulk Order Email</p>
                                        <span className="contact-value">bulk@venkateswarabooks.com</span>
                                    </div>
                                </li>
                                <li>
                                    <Link to="/bulk-order-form" className="footer-link">
                                        Fill Bulk Order Form
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Support */}
                        <div>
                            <h3 className="section-title">Support</h3>
                            <div className="link-list">
                                <div className="contact-item clickable-item"
                                    onClick={() => handlePhoneClick('+918012345678')}>
                                    <Phone className="contact-icon" />
                                    <div className="contact-content">
                                        <p className="contact-label">Call Us</p>
                                        <span className="contact-value">+91 801 234 5678</span>
                                    </div>
                                </div>
                                <div className="contact-item clickable-item"
                                    onClick={() => handleEmailClick('support@venkateswarabooks.com')}>
                                    <Mail className="contact-icon" />
                                    <div className="contact-content">
                                        <p className="contact-label">Email Us</p>
                                        <span className="contact-value">support@venkateswarabooks.com</span>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <Clock className="contact-icon" />
                                    <div className="contact-content">
                                        <p className="contact-label">Business Hours</p>
                                        <p className="contact-value">Mon - Sat: 9:00 AM - 8:00 PM</p>
                                        <p className="contact-value">Sunday: 10:00 AM - 6:00 PM</p>
                                    </div>
                                </div>
                                <div>
                                    <Link to="/store-locator" className="footer-link">
                                        Find Our Store
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="bottom-bar">
                        <p className="copyright">
                            &copy; {new Date().getFullYear()} Venkateswara Bookstore. All rights reserved.
                        </p>
                        <p style={{ color: '#FFF8DC', fontSize: '0.75rem', marginTop: '0.5rem', opacity: 0.8 }}>
                            Registered under GST No: 36AAFCV1234M1Z5
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}