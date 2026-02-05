import React from 'react';
import { BookOpen, Users, Award, Clock, MapPin, Globe, Home } from 'lucide-react';

export default function AboutUs() {
    return (
        <>
            <style jsx>{`
                .about-container {
                    min-height: 100vh;
                    background: linear-gradient(135deg, #F8F4E9 0%, #FFF8DC 100%);
                    padding: 2rem 1rem;
                    position: relative;
                }

                .about-content {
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
                    }
                    
                    .home-button {
                        width: fit-content;
                    }
                }

                /* Existing styles remain the same below */
                .hero-section {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
                    border-radius: 1rem;
                    padding: 3rem 2rem;
                    margin-bottom: 3rem;
                    position: relative;
                    overflow: hidden;
                    box-shadow: 0 8px 32px rgba(139, 69, 19, 0.15);
                }

                .hero-section::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23d2691e' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E");
                }

                .hero-content {
                    position: relative;
                    z-index: 1;
                    text-align: center;
                    color: white;
                }

                .hero-icon {
                    height: 3rem;
                    width: 3rem;
                    margin: 0 auto 1rem;
                    color: #F4A460;
                }

                .hero-title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 1rem;
                    background: linear-gradient(45deg, #FFF8DC, #F4A460);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .hero-subtitle {
                    font-size: 1.125rem;
                    color: #FFF8DC;
                    max-width: 600px;
                    margin: 0 auto;
                    line-height: 1.6;
                }

                .mission-vision {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 2rem;
                    margin-bottom: 3rem;
                }

                @media (min-width: 768px) {
                    .mission-vision {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                .card {
                    background: white;
                    border-radius: 1rem;
                    padding: 2rem;
                    box-shadow: 0 4px 20px rgba(139, 69, 19, 0.1);
                    border: 1px solid #E8DCC8;
                    transition: transform 0.3s ease;
                }

                .card:hover {
                    transform: translateY(-4px);
                }

                .card-icon {
                    height: 2rem;
                    width: 2rem;
                    color: #8B4513;
                    margin-bottom: 1rem;
                }

                .card-title {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #8B4513;
                    margin-bottom: 1rem;
                }

                .card-text {
                    color: #5C4033;
                    line-height: 1.6;
                }

                .stats-section {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 1.5rem;
                    margin-bottom: 3rem;
                }

                @media (min-width: 640px) {
                    .stats-section {
                        grid-template-columns: repeat(4, 1fr);
                    }
                }

                .stat-card {
                    background: white;
                    border-radius: 1rem;
                    padding: 1.5rem;
                    text-align: center;
                    box-shadow: 0 2px 12px rgba(139, 69, 19, 0.08);
                    border: 1px solid #E8DCC8;
                }

                .stat-number {
                    font-size: 2rem;
                    font-weight: 700;
                    color: #8B4513;
                    margin-bottom: 0.5rem;
                }

                .stat-label {
                    color: #A0522D;
                    font-size: 0.875rem;
                    font-weight: 600;
                }

                .story-section {
                    background: white;
                    border-radius: 1rem;
                    padding: 3rem 2rem;
                    margin-bottom: 3rem;
                    box-shadow: 0 4px 20px rgba(139, 69, 19, 0.1);
                }

                .story-title {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #8B4513;
                    margin-bottom: 1.5rem;
                    text-align: center;
                }

                .story-content {
                    max-width: 800px;
                    margin: 0 auto;
                }

                .story-paragraph {
                    color: #5C4033;
                    line-height: 1.8;
                    margin-bottom: 1.5rem;
                    font-size: 1.125rem;
                }

                .values-section {
                    margin-bottom: 3rem;
                }

                .values-title {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #8B4513;
                    text-align: center;
                    margin-bottom: 2rem;
                }

                .values-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }

                @media (min-width: 768px) {
                    .values-grid {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }

                .value-card {
                    background: white;
                    border-radius: 1rem;
                    padding: 2rem;
                    text-align: center;
                    box-shadow: 0 2px 12px rgba(139, 69, 19, 0.08);
                    border: 1px solid #E8DCC8;
                }

                .value-icon {
                    height: 2.5rem;
                    width: 2.5rem;
                    color: #8B4513;
                    margin: 0 auto 1rem;
                }

                .value-title {
                    font-size: 1.125rem;
                    font-weight: 700;
                    color: #8B4513;
                    margin-bottom: 0.75rem;
                }

                .value-description {
                    color: #5C4033;
                    font-size: 0.875rem;
                    line-height: 1.6;
                }

                .contact-info {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
                    border-radius: 1rem;
                    padding: 2rem;
                    color: white;
                }

                .contact-title {
                    font-size: 1.5rem;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                    text-align: center;
                    color: #FFF8DC;
                }

                .contact-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1rem;
                }

                @media (min-width: 640px) {
                    .contact-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                .contact-item {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem;
                    background: rgba(255, 248, 220, 0.1);
                    border-radius: 0.5rem;
                    transition: background 0.3s ease;
                }

                .contact-item:hover {
                    background: rgba(255, 248, 220, 0.2);
                }

                .contact-icon {
                    height: 1.5rem;
                    width: 1.5rem;
                    color: #F4A460;
                    flex-shrink: 0;
                }

                .contact-details p {
                    margin: 0;
                    color: #FFF8DC;
                }

                .contact-label {
                    font-size: 0.875rem;
                    opacity: 0.9;
                }

                .contact-value {
                    font-size: 1rem;
                    font-weight: 600;
                }

                @media (max-width: 640px) {
                    .hero-title {
                        font-size: 2rem;
                    }
                    
                    .hero-section {
                        padding: 2rem 1rem;
                    }
                    
                    .card, .story-section {
                        padding: 1.5rem;
                    }
                }
            `}</style>

            <div className="about-container">
                {/* Back to Home Button - Using plain anchor tag */}
                <div className="back-to-home">
                    <a href="/" className="home-button">
                        <Home className="home-button-icon" />
                        <span>Back to Home</span>
                    </a>
                </div>

                <div className="about-content">
                    {/* Hero Section */}
                    <section className="hero-section">
                        <div className="hero-content">
                            <BookOpen className="hero-icon" />
                            <h1 className="hero-title">Our Story</h1>
                            <p className="hero-subtitle">
                                Since 1995, Venkateswara Bookstore has been more than just a bookstore —
                                we're a community hub for knowledge seekers, students, and book lovers.
                            </p>
                        </div>
                    </section>

                    {/* Mission & Vision */}
                    <div className="mission-vision">
                        <div className="card">
                            <BookOpen className="card-icon" />
                            <h2 className="card-title">Our Mission</h2>
                            <p className="card-text">
                                To make quality education accessible to everyone by providing a wide range
                                of affordable books and learning materials while fostering a love for reading
                                in our community.
                            </p>
                        </div>

                        <div className="card">
                            <Globe className="card-icon" />
                            <h2 className="card-title">Our Vision</h2>
                            <p className="card-text">
                                To become the most trusted educational resource center in the region,
                                empowering individuals through knowledge and contributing to the
                                intellectual growth of our society.
                            </p>
                        </div>
                    </div>

                    {/* Statistics */}
                    <div className="stats-section">
                        <div className="stat-card">
                            <div className="stat-number">28+</div>
                            <div className="stat-label">Years of Service</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">50K+</div>
                            <div className="stat-label">Books in Stock</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">100K+</div>
                            <div className="stat-label">Happy Customers</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">15+</div>
                            <div className="stat-label">Schools Partnered</div>
                        </div>
                    </div>

                    {/* Our Story */}
                    <section className="story-section">
                        <h2 className="story-title">How It All Began</h2>
                        <div className="story-content">
                            <p className="story-paragraph">
                                Founded in 1995 by Mr. Venkateswara Rao, what started as a small 200 sq. ft.
                                shop with just 500 books has grown into one of the largest bookstores in the
                                region. Our founder's passion for education and commitment to quality laid
                                the foundation for what we are today.
                            </p>
                            <p className="story-paragraph">
                                Over the years, we've expanded our collection to include textbooks, competitive
                                exam materials, fiction, non-fiction, children's books, and rare publications.
                                We've also embraced technology while maintaining our traditional values of
                                personalized service and expert guidance.
                            </p>
                            <p className="story-paragraph">
                                Today, Venkateswara Bookstore stands as a testament to our commitment to
                                education and community development. We're proud to have helped generations
                                of students, professionals, and book enthusiasts in their educational journeys.
                            </p>
                        </div>
                    </section>

                    {/* Our Values */}
                    <section className="values-section">
                        <h2 className="values-title">Our Core Values</h2>
                        <div className="values-grid">
                            <div className="value-card">
                                <Award className="value-icon" />
                                <h3 className="value-title">Quality Assurance</h3>
                                <p className="value-description">
                                    We ensure every book meets our high standards of quality and authenticity.
                                </p>
                            </div>
                            <div className="value-card">
                                <Users className="value-icon" />
                                <h3 className="value-title">Customer First</h3>
                                <p className="value-description">
                                    Your satisfaction is our priority. We provide personalized recommendations.
                                </p>
                            </div>
                            <div className="value-card">
                                <Clock className="value-icon" />
                                <h3 className="value-title">Timely Service</h3>
                                <p className="value-description">
                                    Quick delivery and prompt customer support for all your needs.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Contact Information */}
                    <section className="contact-info">
                        <h2 className="contact-title">Visit Us Today</h2>
                        <div className="contact-grid">
                            <div className="contact-item">
                                <MapPin className="contact-icon" />
                                <div className="contact-details">
                                    <p className="contact-label">Our Location</p>
                                    <p className="contact-value">123 Book Street, Hyderabad, Telangana 500001</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <Clock className="contact-icon" />
                                <div className="contact-details">
                                    <p className="contact-label">Opening Hours</p>
                                    <p className="contact-value">Mon-Sat: 9 AM - 8 PM | Sun: 10 AM - 6 PM</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}