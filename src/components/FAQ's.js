import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ShoppingBag, CreditCard, Truck, BookOpen, Shield, HelpCircle, RefreshCw, Clock, Mail, Phone, Home } from 'lucide-react';

export default function FAQ() {
    const [openCategory, setOpenCategory] = useState('ordering');
    const [openFaqs, setOpenFaqs] = useState({});

    const faqData = {
        ordering: [
            {
                id: 1,
                question: "How do I place an order?",
                answer: "You can place an order through our website by browsing our catalog, adding items to your cart, and proceeding to checkout. You'll need to create an account or check out as a guest."
            },
            {
                id: 2,
                question: "What payment methods do you accept?",
                answer: "We accept all major credit/debit cards (Visa, MasterCard, American Express, Rupay), UPI payments (Google Pay, PhonePe, Paytm), net banking, and cash on delivery (subject to availability in your area)."
            },
            {
                id: 3,
                question: "Is it safe to use my credit card on your website?",
                answer: "Yes, absolutely. We use 256-bit SSL encryption to secure all transactions. Your payment information is processed through PCI-DSS compliant payment gateways and is never stored on our servers."
            },
            {
                id: 4,
                question: "Can I modify or cancel my order after placing it?",
                answer: "You can modify or cancel your order within 1 hour of placing it, provided it hasn't been processed for shipping. After that, please contact our customer support immediately."
            }
        ],
        shipping: [
            {
                id: 5,
                question: "What are your shipping charges?",
                answer: "Shipping charges vary based on location, order value, and weight. We offer free shipping on orders above ₹499 within India. For orders below ₹499, a nominal shipping fee of ₹49 applies."
            },
            {
                id: 6,
                question: "How long does delivery take?",
                answer: "For metro cities: 2-4 business days\nFor tier 2 cities: 4-6 business days\nFor tier 3 cities and rural areas: 6-8 business days\nExpress delivery (at extra cost): 1-2 business days"
            },
            {
                id: 7,
                question: "Do you ship internationally?",
                answer: "Yes, we ship to over 50 countries worldwide. International shipping costs and delivery times vary by destination. Please check at checkout for specific rates to your country."
            },
            {
                id: 8,
                question: "How can I track my order?",
                answer: "Once your order is shipped, you'll receive a tracking number via email and SMS. You can track your order status in your account dashboard or by clicking the tracking link provided."
            }
        ],
        returns: [
            {
                id: 9,
                question: "What is your return policy?",
                answer: "We accept returns within 15 days of delivery for books in their original condition (unopened, undamaged, with original packaging). For damaged or incorrect items, we offer replacement within 7 days."
            },
            {
                id: 10,
                question: "How do I return a book?",
                answer: "1. Log in to your account\n2. Go to 'My Orders'\n3. Select the item you want to return\n4. Choose the reason for return\n5. We'll arrange for a pickup or provide a return address\n6. Once received, we'll process your refund within 5-7 business days"
            },
            {
                id: 11,
                question: "How long does it take to process a refund?",
                answer: "Once we receive the returned item, refunds are processed within 5-7 business days. The time it takes for the refund to reflect in your account depends on your bank/payment method."
            },
            {
                id: 12,
                question: "Do you offer exchanges?",
                answer: "Yes, we offer exchanges for damaged, defective, or incorrect items. Exchanges are processed within 2-3 business days after we receive the returned item."
            }
        ],
        account: [
            {
                id: 13,
                question: "How do I create an account?",
                answer: "Click on 'Sign Up' at the top right of any page. You can register using your email address or mobile number. We recommend creating an account to track orders, save addresses, and get personalized recommendations."
            },
            {
                id: 14,
                question: "I forgot my password. How can I reset it?",
                answer: "Click on 'Forgot Password' on the login page. Enter your registered email address, and we'll send you a password reset link. The link is valid for 24 hours."
            },
            {
                id: 15,
                question: "How can I update my account information?",
                answer: "Log in to your account, go to 'My Profile', and update your personal details, shipping addresses, and contact information. All changes are saved automatically."
            },
            {
                id: 16,
                question: "Can I have multiple shipping addresses?",
                answer: "Yes, you can save multiple shipping addresses in your account. You can select your preferred address during checkout or set a default address for faster checkouts."
            }
        ],
        books: [
            {
                id: 17,
                question: "Do you have rare or out-of-print books?",
                answer: "Yes, we specialize in finding rare and out-of-print books. You can search for specific titles or contact our book sourcing team at rarebooks@venkateswara.com. We'll notify you if we find your requested book."
            },
            {
                id: 18,
                question: "How can I check if a book is in stock?",
                answer: "The availability status is displayed on each product page:\n• 'In Stock' - Available for immediate dispatch\n• 'Limited Stock' - Few copies left\n• 'Out of Stock' - Not currently available\n• 'Pre-order' - Available for advance booking"
            },
            {
                id: 19,
                question: "Are the books original or pirated?",
                answer: "We sell only 100% genuine, original books from authorized publishers and distributors. We have a strict anti-piracy policy and source books only from authorized channels."
            },
            {
                id: 20,
                question: "Do you offer gift wrapping?",
                answer: "Yes, we offer gift wrapping services for an additional charge of ₹49. You can select this option during checkout and include a personalized gift message."
            }
        ],
        discounts: [
            {
                id: 21,
                question: "Do you offer student discounts?",
                answer: "Yes, we offer a 10% student discount on textbooks and academic books. To avail the discount, students need to verify their student status through our verification process."
            },
            {
                id: 22,
                question: "How can I apply a coupon code?",
                answer: "Enter your coupon code in the 'Coupon Code' field during checkout and click 'Apply'. The discount will be automatically calculated and reflected in your order total."
            },
            {
                id: 23,
                question: "Do you have a loyalty program?",
                answer: "Yes, we have a 'Book Lover Rewards' program. Earn points on every purchase, get birthday discounts, early access to sales, and exclusive member-only offers."
            },
            {
                id: 24,
                question: "Are there any hidden charges?",
                answer: "No, there are no hidden charges. The price you see includes GST. Shipping charges (if applicable) are clearly displayed during checkout before payment."
            }
        ]
    };

    const toggleFaq = (category, faqId) => {
        setOpenFaqs(prev => ({
            ...prev,
            [faqId]: !prev[faqId]
        }));
    };

    const toggleCategory = (category) => {
        setOpenCategory(openCategory === category ? null : category);
    };

    const getCategoryIcon = (category) => {
        switch (category) {
            case 'ordering': return <ShoppingBag className="category-icon" />;
            case 'shipping': return <Truck className="category-icon" />;
            case 'returns': return <RefreshCw className="category-icon" />;
            case 'account': return <Shield className="category-icon" />;
            case 'books': return <BookOpen className="category-icon" />;
            case 'discounts': return <CreditCard className="category-icon" />;
            default: return <HelpCircle className="category-icon" />;
        }
    };

    const getCategoryTitle = (category) => {
        switch (category) {
            case 'ordering': return "Ordering & Payment";
            case 'shipping': return "Shipping & Delivery";
            case 'returns': return "Returns & Refunds";
            case 'account': return "Account & Security";
            case 'books': return "Books & Products";
            case 'discounts': return "Discounts & Offers";
            default: return category;
        }
    };

    return (
        <>
            <style jsx>{`
                .faq-container {
                    min-height: 100vh;
                    background: linear-gradient(135deg, #F8F4E9 0%, #FFF8DC 100%);
                    padding: 2rem 1rem;
                    position: relative;
                }

                .faq-content {
                    max-width: 1200px;
                    margin: 0 auto;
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
                .faq-header {
                    text-align: center;
                    margin-bottom: 3rem;
                }

                .faq-icon {
                    height: 3rem;
                    width: 3rem;
                    color: #8B4513;
                    margin: 0 auto 1rem;
                }

                .faq-title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    color: #8B4513;
                    margin-bottom: 1rem;
                }

                .faq-subtitle {
                    color: #5C4033;
                    font-size: 1.125rem;
                    max-width: 600px;
                    margin: 0 auto;
                    line-height: 1.6;
                }

                /* Categories Navigation */
                .categories-nav {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 1rem;
                    margin-bottom: 3rem;
                }

                @media (min-width: 768px) {
                    .categories-nav {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }

                @media (min-width: 1024px) {
                    .categories-nav {
                        grid-template-columns: repeat(6, 1fr);
                    }
                }

                .category-button {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 1.5rem 1rem;
                    background: white;
                    border: 2px solid #E8DCC8;
                    border-radius: 0.75rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    text-align: center;
                }

                .category-button:hover {
                    border-color: #8B4513;
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.1);
                }

                .category-button.active {
                    background: #8B4513;
                    border-color: #8B4513;
                }

                .category-icon {
                    height: 1.5rem;
                    width: 1.5rem;
                    color: #8B4513;
                    transition: all 0.3s ease;
                }

                .category-button:hover .category-icon {
                    color: #A0522D;
                }

                .category-button.active .category-icon {
                    color: white;
                }

                .category-name {
                    font-size: 0.875rem;
                    font-weight: 600;
                    color: #5C4033;
                    transition: all 0.3s ease;
                }

                .category-button:hover .category-name {
                    color: #8B4513;
                }

                .category-button.active .category-name {
                    color: white;
                }

                /* FAQ List */
                .faq-list {
                    max-width: 800px;
                    margin: 0 auto;
                }

                .faq-category-section {
                    margin-bottom: 2rem;
                    animation: fadeIn 0.3s ease;
                }

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .faq-item {
                    background: white;
                    border-radius: 0.75rem;
                    margin-bottom: 1rem;
                    overflow: hidden;
                    border: 1px solid #E8DCC8;
                    transition: all 0.3s ease;
                }

                .faq-item:hover {
                    border-color: #8B4513;
                    box-shadow: 0 2px 8px rgba(139, 69, 19, 0.1);
                }

                .faq-question {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 1.25rem 1.5rem;
                    cursor: pointer;
                    user-select: none;
                }

                .question-text {
                    font-size: 1rem;
                    font-weight: 600;
                    color: #5C4033;
                    flex: 1;
                    margin-right: 1rem;
                }

                .question-number {
                    display: inline-block;
                    background: #F8F4E9;
                    color: #8B4513;
                    font-size: 0.75rem;
                    font-weight: 700;
                    padding: 0.25rem 0.5rem;
                    border-radius: 4px;
                    margin-right: 0.75rem;
                }

                .toggle-icon {
                    height: 1.25rem;
                    width: 1.25rem;
                    color: #8B4513;
                    flex-shrink: 0;
                    transition: transform 0.3s ease;
                }

                .faq-item.open .toggle-icon {
                    transform: rotate(180deg);
                }

                .faq-answer {
                    padding: 0 1.5rem;
                    max-height: 0;
                    overflow: hidden;
                    transition: all 0.3s ease;
                }

                .faq-item.open .faq-answer {
                    padding-bottom: 1.5rem;
                    max-height: 500px;
                }

                .answer-text {
                    color: #5C4033;
                    line-height: 1.6;
                    white-space: pre-line;
                }

                /* Contact Support */
                .contact-support {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
                    border-radius: 1rem;
                    padding: 2.5rem 2rem;
                    margin-top: 3rem;
                    text-align: center;
                }

                .support-title {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: white;
                    margin-bottom: 1rem;
                }

                .support-subtitle {
                    color: #FFF8DC;
                    margin-bottom: 2rem;
                    max-width: 600px;
                    margin-left: auto;
                    margin-right: auto;
                }

                .support-options {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                    max-width: 600px;
                    margin: 0 auto;
                }

                @media (min-width: 640px) {
                    .support-options {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                .support-option {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1.5rem;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 0.75rem;
                    transition: all 0.3s ease;
                    cursor: pointer;
                }

                .support-option:hover {
                    background: rgba(255, 255, 255, 0.2);
                    transform: translateY(-2px);
                }

                .support-icon {
                    height: 2rem;
                    width: 2rem;
                    color: #F4A460;
                }

                .support-content {
                    text-align: left;
                }

                .support-label {
                    color: #FFF8DC;
                    font-size: 0.875rem;
                    margin-bottom: 0.25rem;
                }

                .support-value {
                    color: white;
                    font-size: 1rem;
                    font-weight: 600;
                }

                /* Still Need Help */
                .still-help {
                    background: white;
                    border-radius: 1rem;
                    padding: 2.5rem 2rem;
                    margin-top: 2rem;
                    text-align: center;
                    border: 1px solid #E8DCC8;
                }

                .still-help-title {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #8B4513;
                    margin-bottom: 1rem;
                }

                .still-help-text {
                    color: #5C4033;
                    margin-bottom: 1.5rem;
                    max-width: 600px;
                    margin-left: auto;
                    margin-right: auto;
                }

                .contact-button {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    background: #8B4513;
                    color: white;
                    border: none;
                    border-radius: 0.5rem;
                    padding: 0.875rem 1.75rem;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .contact-button:hover {
                    background: #A0522D;
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.2);
                }

                /* Responsive */
                @media (max-width: 640px) {
                    .faq-title {
                        font-size: 2rem;
                    }
                    
                    .faq-question {
                        padding: 1rem;
                    }
                    
                    .question-text {
                        font-size: 0.9375rem;
                    }
                    
                    .contact-support, .still-help {
                        padding: 2rem 1rem;
                    }
                }
            `}</style>

            <div className="faq-container">
                {/* Back to Home Button */}
                <div className="back-to-home">
                    <a href="/" className="home-button">
                        <Home className="home-button-icon" />
                        <span>Back to Home</span>
                    </a>
                </div>

                <div className="faq-content">
                    {/* Header */}
                    <div className="faq-header">
                        <HelpCircle className="faq-icon" />
                        <h1 className="faq-title">Frequently Asked Questions</h1>
                        <p className="faq-subtitle">
                            Find quick answers to common questions about ordering, shipping, returns, and more.
                            Can't find what you're looking for? Contact our support team.
                        </p>
                    </div>

                    {/* Categories Navigation */}
                    <div className="categories-nav">
                        {Object.keys(faqData).map(category => (
                            <button
                                key={category}
                                className={`category-button ${openCategory === category ? 'active' : ''}`}
                                onClick={() => toggleCategory(category)}
                            >
                                {getCategoryIcon(category)}
                                <span className="category-name">{getCategoryTitle(category)}</span>
                            </button>
                        ))}
                    </div>

                    {/* FAQ List */}
                    <div className="faq-list">
                        {openCategory && faqData[openCategory]?.map(faq => (
                            <div
                                key={faq.id}
                                className={`faq-item ${openFaqs[faq.id] ? 'open' : ''}`}
                                onClick={() => toggleFaq(openCategory, faq.id)}
                            >
                                <div className="faq-question">
                                    <div className="question-text">
                                        <span className="question-number">Q{faq.id}</span>
                                        {faq.question}
                                    </div>
                                    {openFaqs[faq.id] ? (
                                        <ChevronUp className="toggle-icon" />
                                    ) : (
                                        <ChevronDown className="toggle-icon" />
                                    )}
                                </div>
                                <div className="faq-answer">
                                    <p className="answer-text">{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Contact Support */}
                    <div className="contact-support">
                        <h2 className="support-title">Need Immediate Help?</h2>
                        <p className="support-subtitle">
                            Our customer support team is available to assist you with any questions or concerns.
                        </p>
                        <div className="support-options">
                            <div
                                className="support-option"
                                onClick={() => window.location.href = 'tel:+918012345678'}
                            >
                                <Phone className="support-icon" />
                                <div className="support-content">
                                    <div className="support-label">Call Us</div>
                                    <div className="support-value">+91 801 234 5678</div>
                                </div>
                            </div>
                            <div
                                className="support-option"
                                onClick={() => window.location.href = 'mailto:support@venkateswara.com'}
                            >
                                <Mail className="support-icon" />
                                <div className="support-content">
                                    <div className="support-label">Email Us</div>
                                    <div className="support-value">support@venkateswara.com</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Still Need Help */}
                    <div className="still-help">
                        <h3 className="still-help-title">Still Have Questions?</h3>
                        <p className="still-help-text">
                            Can't find the answer you're looking for? Our dedicated support team is here to help.
                            We typically respond within 24 hours.
                        </p>
                        <button
                            className="contact-button"
                            onClick={() => window.location.href = '/contact'}
                        >
                            <HelpCircle size={20} />
                            Contact Support
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}