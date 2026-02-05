import React, { useState } from 'react';
import {
  BookOpen, Scale, Shield, FileText,
  AlertTriangle, CheckCircle, ChevronDown, ChevronUp,
  ArrowUpRight, Printer, Download, Mail, Phone, Home
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TermsAndConditions() {
  const [expandedSections, setExpandedSections] = useState({});
  const [accepted, setAccepted] = useState(false);

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Create a downloadable text version
    const element = document.createElement('a');
    const file = new Blob([document.querySelector('.terms-content').innerText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'Venkateswara-Bookstore-Terms-and-Conditions.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const sections = [
    {
      id: 'acceptance',
      title: '1. Acceptance of Terms',
      icon: CheckCircle,
      content: `By accessing and using the Venkateswara Bookstore website, services, or making purchases, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our services.

These terms constitute a legal agreement between you and Venkateswara Bookstore. We reserve the right to update, change, or replace any part of these Terms at any time without prior notice. Your continued use of the website following the posting of changes constitutes acceptance of those changes.`
    },
    {
      id: 'eligibility',
      title: '2. Eligibility and Registration',
      icon: Shield,
      content: `To use certain features of our website and make purchases, you must:
- Be at least 18 years old
- Provide accurate and complete registration information
- Maintain the confidentiality of your account credentials
- Accept responsibility for all activities under your account

We reserve the right to refuse service, terminate accounts, or cancel orders at our sole discretion, including for violations of these Terms or applicable laws.`
    },
    {
      id: 'products',
      title: '3. Products and Pricing',
      icon: BookOpen,
      content: `**Product Descriptions:** We strive to accurately describe all products on our website. However, we do not warrant that product descriptions, images, or other content are accurate, complete, reliable, current, or error-free.

**Pricing:** All prices are in Indian Rupees (₹) and include applicable taxes unless stated otherwise. We reserve the right to change prices without notice. Prices are valid only at the time of order.

**Availability:** All orders are subject to product availability. If an item becomes unavailable after you place an order, we will notify you and either offer an alternative or cancel the order.`
    },
    {
      id: 'orders',
      title: '4. Orders and Payment',
      icon: FileText,
      content: `**Order Acceptance:** Your order constitutes an offer to purchase. Acceptance occurs when we send order confirmation. We may refuse any order for any reason, including suspected fraudulent activity.

**Payment Methods:** We accept various payment methods including credit/debit cards, net banking, UPI, and cash on delivery (where available). All payments are processed securely.

**Order Modifications:** You may modify or cancel your order only if it hasn't been processed for shipping. Contact our customer service immediately for assistance.

**Tax Invoice:** A tax invoice will be provided for all purchases, available in your account and emailed to you.`
    },
    {
      id: 'shipping',
      title: '5. Shipping and Delivery',
      icon: ArrowUpRight,
      content: `**Shipping Areas:** We ship to addresses within India. International shipping may be available for select products.

**Delivery Times:** Estimated delivery times are provided at checkout but are not guaranteed. Delivery may be delayed due to unforeseen circumstances.

**Shipping Costs:** Shipping costs are calculated based on weight, destination, and shipping method. Free shipping may be available for orders above a certain value.

**Risk of Loss:** All items purchased are delivered by a third-party carrier. Risk of loss passes to you upon delivery to the carrier.

**Delivery Issues:** You must inspect packages upon delivery and report any damage or discrepancies within 24 hours.`
    },
    {
      id: 'returns',
      title: '6. Returns and Refunds',
      icon: Scale,
      content: `**Return Policy:** We accept returns within 7 days of delivery for most products, provided they are:
- In original condition with all packaging
- Accompanied by original invoice
- Not damaged or used

**Non-Returnable Items:** The following items are non-returnable:
- Digital products (e-books, audiobooks)
- Opened software
- Magazines and periodicals
- Personalized items

**Refund Process:** Approved refunds will be processed within 7-10 business days to the original payment method. Shipping costs are non-refundable unless the return is due to our error.

**Defective/Damaged Items:** Contact us within 24 hours of delivery for damaged or defective items. We will arrange replacement or refund.`
    },
    {
      id: 'intellectual',
      title: '7. Intellectual Property',
      icon: Shield,
      content: `**Our Content:** All content on this website, including text, graphics, logos, images, and software, is our property or our licensors' and is protected by copyright and other intellectual property laws.

**Limited License:** You are granted a limited, non-exclusive, non-transferable license to access and use the website for personal, non-commercial purposes.

**Restrictions:** You may not:
- Copy, modify, distribute, or reproduce any content
- Use content for commercial purposes
- Remove any copyright or proprietary notices
- Reverse engineer any software

**User Content:** By submitting reviews, comments, or other content, you grant us a perpetual, royalty-free license to use, modify, and display such content.`
    },
    {
      id: 'liability',
      title: '8. Limitation of Liability',
      icon: AlertTriangle,
      content: `To the maximum extent permitted by law, Venkateswara Bookstore shall not be liable for:
- Indirect, incidental, special, or consequential damages
- Loss of profits, data, or business opportunities
- Damages resulting from delays or service interruptions
- Third-party conduct or content

Our total liability for any claim arising from these Terms or your use of the website shall not exceed the amount you paid for the product or service giving rise to the claim.

This limitation applies regardless of the theory of liability (contract, tort, or otherwise) and even if we have been advised of the possibility of such damages.`
    },
    {
      id: 'privacy',
      title: '9. Privacy and Data Protection',
      icon: Shield,
      content: `**Privacy Policy:** Your use of our website is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal information.

**Data Collection:** We collect information necessary to process your orders, improve our services, and communicate with you.

**Security:** We implement reasonable security measures to protect your information, but cannot guarantee absolute security.

**Cookies:** We use cookies to enhance your browsing experience. You can control cookie settings through your browser.`
    },
    {
      id: 'governing',
      title: '10. Governing Law and Dispute Resolution',
      icon: Scale,
      content: `**Governing Law:** These Terms shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles.

**Jurisdiction:** Any disputes shall be subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana.

**Dispute Resolution:** We encourage you to contact us first to resolve any disputes amicably. If resolution cannot be reached, you may pursue legal remedies as permitted by law.

**Arbitration:** Any controversy or claim arising out of or relating to these Terms shall be settled by arbitration in accordance with the Arbitration and Conciliation Act, 1996.`
    },
    {
      id: 'general',
      title: '11. General Provisions',
      icon: FileText,
      content: `**Severability:** If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will remain in full force and effect.

**Waiver:** Our failure to enforce any right or provision will not be considered a waiver of such right or provision.

**Entire Agreement:** These Terms constitute the entire agreement between you and Venkateswara Bookstore regarding our services.

**Force Majeure:** We shall not be liable for any failure to perform due to causes beyond our reasonable control, including natural disasters, war, terrorism, or internet outages.

**Assignment:** You may not assign your rights under these Terms without our written consent. We may assign our rights without restriction.`
    }
  ];

  return (
    <>
      <style jsx>{`
        /* Main Container */
        .terms-container {
          background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
          min-height: 100vh;
          padding: 2rem 1rem;
          position: relative;
        }

        .terms-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #F4A460, transparent);
        }

        /* Content Wrapper */
        .terms-content {
          max-width: 1200px;
          margin: 0 auto;
          background: rgba(255, 248, 220, 0.95);
          border-radius: 1.5rem;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(101, 67, 33, 0.3);
        }

        /* Header */
        .terms-header {
          background: linear-gradient(135deg, #6B3410 0%, #8B4513 100%);
          padding: 3rem 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .header-content {
          position: relative;
          z-index: 2;
          max-width: 800px;
          margin: 0 auto;
        }

        .header-icon {
          height: 4rem;
          width: 4rem;
          color: #F4A460;
          margin-bottom: 1.5rem;
          filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));
        }

        .terms-title {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(45deg, #FFF8DC, #F4A460);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          letter-spacing: -0.5px;
        }

        .terms-subtitle {
          color: #FFF8DC;
          font-size: 1.125rem;
          opacity: 0.9;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        /* Action Buttons */
        .action-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 2rem;
          flex-wrap: wrap;
        }

        .action-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border-radius: 2rem;
          font-weight: 600;
          font-size: 0.875rem;
          transition: all 0.3s ease;
          cursor: pointer;
          border: none;
        }

        .print-button {
          background: #F4A460;
          color: #6B3410;
        }

        .print-button:hover {
          background: #D2691E;
          transform: translateY(-2px);
        }

        .download-button {
          background: rgba(255, 248, 220, 0.2);
          color: #FFF8DC;
          border: 2px solid #F4A460;
        }

        .download-button:hover {
          background: rgba(244, 164, 96, 0.3);
          transform: translateY(-2px);
        }

        .button-icon {
          height: 1.25rem;
          width: 1.25rem;
        }

        /* Quick Info */
        .quick-info {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          padding: 2rem;
          background: rgba(139, 69, 19, 0.1);
          border-bottom: 2px solid rgba(139, 69, 19, 0.2);
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: white;
          border-radius: 0.75rem;
          border-left: 4px solid #F4A460;
          box-shadow: 0 4px 6px rgba(139, 69, 19, 0.1);
        }

        .info-icon {
          height: 1.5rem;
          width: 1.5rem;
          color: #8B4513;
        }

        .info-content h3 {
          color: #6B3410;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .info-content p {
          color: #8B4513;
          font-size: 0.875rem;
          font-weight: 500;
        }

        /* Main Content */
        .terms-body {
          padding: 2rem;
        }

        /* Table of Contents */
        .toc-container {
          background: rgba(244, 164, 96, 0.1);
          border-radius: 1rem;
          padding: 2rem;
          margin-bottom: 2rem;
          border: 2px solid rgba(244, 164, 96, 0.3);
        }

        .toc-title {
          color: #6B3410;
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .toc-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1rem;
          list-style: none;
          padding: 0;
        }

        .toc-item {
          padding: 0.75rem 1rem;
          background: white;
          border-radius: 0.5rem;
          border-left: 3px solid #F4A460;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .toc-item:hover {
          transform: translateX(4px);
          box-shadow: 0 4px 8px rgba(139, 69, 19, 0.15);
        }

        .toc-item.active {
          background: rgba(244, 164, 96, 0.2);
          border-left-color: #8B4513;
        }

        .toc-link {
          color: #6B3410;
          font-weight: 600;
          text-decoration: none;
          display: block;
          font-size: 0.95rem;
        }

        /* Sections */
        .terms-section {
          margin-bottom: 2rem;
          background: white;
          border-radius: 1rem;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(139, 69, 19, 0.1);
          border: 1px solid rgba(139, 69, 19, 0.1);
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem 2rem;
          background: linear-gradient(to right, rgba(244, 164, 96, 0.1), transparent);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .section-header:hover {
          background: linear-gradient(to right, rgba(244, 164, 96, 0.2), transparent);
        }

        .section-title-wrapper {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex: 1;
        }

        .section-icon {
          height: 1.5rem;
          width: 1.5rem;
          color: #8B4513;
          flex-shrink: 0;
        }

        .section-title {
          color: #6B3410;
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0;
        }

        .toggle-icon {
          height: 1.25rem;
          width: 1.25rem;
          color: #8B4513;
          transition: transform 0.3s ease;
        }

        .section-content {
          padding: 0 2rem;
          max-height: 0;
          overflow: hidden;
          transition: all 0.5s ease;
          color: #5D4037;
          line-height: 1.7;
          font-size: 1rem;
        }

        .section-content.expanded {
          padding: 2rem;
          max-height: 1000px;
          border-top: 1px solid rgba(139, 69, 19, 0.1);
        }

        .section-content p {
          margin-bottom: 1rem;
        }

        .section-content strong {
          color: #6B3410;
          font-weight: 700;
        }

        .section-content ul {
          margin-left: 1.5rem;
          margin-bottom: 1rem;
        }

        .section-content li {
          margin-bottom: 0.5rem;
          position: relative;
        }

        .section-content li::before {
          content: '•';
          color: #F4A460;
          font-weight: bold;
          position: absolute;
          left: -1rem;
        }

        /* Acceptance Section */
        .acceptance-section {
          background: rgba(244, 164, 96, 0.1);
          border-radius: 1rem;
          padding: 2rem;
          margin-top: 3rem;
          border: 2px solid rgba(244, 164, 96, 0.3);
        }

        .acceptance-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .acceptance-icon {
          height: 2rem;
          width: 2rem;
          color: #8B4513;
        }

        .acceptance-title {
          color: #6B3410;
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0;
        }

        .checkbox-container {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.5rem;
          padding: 1rem;
          background: white;
          border-radius: 0.75rem;
        }

        .checkbox {
          width: 1.25rem;
          height: 1.25rem;
          accent-color: #8B4513;
          margin-top: 0.25rem;
          flex-shrink: 0;
        }

        .checkbox-label {
          color: #5D4037;
          font-size: 1rem;
          line-height: 1.5;
          flex: 1;
        }

        .checkbox-label strong {
          color: #6B3410;
        }

        .acceptance-note {
          color: #8B4513;
          font-size: 0.875rem;
          font-style: italic;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 0.5rem;
          border-left: 3px solid #F4A460;
        }

        /* Contact Section */
        .contact-section {
          background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
          border-radius: 1rem;
          padding: 2rem;
          margin-top: 3rem;
          text-align: center;
        }

        .contact-title {
          color: #FFF8DC;
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
        }

        .contact-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .contact-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border-radius: 2rem;
          background: rgba(255, 248, 220, 0.2);
          color: #FFF8DC;
          border: 2px solid #F4A460;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .contact-button:hover {
          background: rgba(244, 164, 96, 0.3);
          transform: translateY(-2px);
        }

        .contact-icon {
          height: 1.25rem;
          width: 1.25rem;
        }

        /* Home Button */
        .home-button-container {
          text-align: center;
          padding: 2rem;
          margin-top: 3rem;
        }

        .home-button {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 2rem;
          border-radius: 2rem;
          background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
          color: #FFF8DC;
          border: 2px solid #F4A460;
          font-weight: 700;
          font-size: 1rem;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(139, 69, 19, 0.3);
        }

        .home-button:hover {
          background: linear-gradient(135deg, #A0522D 0%, #8B4513 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(139, 69, 19, 0.4);
        }

        .home-icon {
          height: 1.5rem;
          width: 1.5rem;
        }

        /* Print Styles */
        @media print {
          .terms-container {
            background: white !important;
            padding: 0;
          }
          
          .terms-content {
            box-shadow: none;
            border-radius: 0;
          }
          
          .action-buttons,
          .contact-section,
          .acceptance-section,
          .home-button-container {
            display: none;
          }
          
          .section-content {
            max-height: none !important;
            padding: 1rem 0 !important;
          }
          
          .section-header {
            cursor: default;
          }
          
          .toggle-icon {
            display: none;
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .terms-title {
            font-size: 2rem;
          }
          
          .terms-header {
            padding: 2rem 1rem;
          }
          
          .terms-body {
            padding: 1rem;
          }
          
          .section-header {
            padding: 1rem;
          }
          
          .section-content.expanded {
            padding: 1rem;
          }
          
          .toc-list {
            grid-template-columns: 1fr;
          }
          
          .action-buttons,
          .contact-buttons {
            flex-direction: column;
            align-items: stretch;
          }
          
          .action-button,
          .contact-button {
            justify-content: center;
          }
        }
      `}</style>

      <div className="terms-container">
        <div className="terms-content">

          {/* Header */}
          <div className="terms-header">
            <div className="header-content">
              <Scale className="header-icon" />
              <h1 className="terms-title">Terms and Conditions</h1>
              <p className="terms-subtitle">
                Effective Date: {new Date().toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              <p className="terms-subtitle">
                Please read these terms carefully before using our website or services.
                By accessing or using Venkateswara Bookstore, you agree to be bound by these Terms.
              </p>

              <div className="action-buttons">
                <button onClick={handlePrint} className="action-button print-button">
                  <Printer className="button-icon" />
                  Print Terms
                </button>
                <button onClick={handleDownload} className="action-button download-button">
                  <Download className="button-icon" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="quick-info">
            <div className="info-item">
              <FileText className="info-icon" />
              <div className="info-content">
                <h3>Last Updated</h3>
                <p>{new Date().toLocaleDateString('en-IN')}</p>
              </div>
            </div>
            <div className="info-item">
              <AlertTriangle className="info-icon" />
              <div className="info-content">
                <h3>Important Notice</h3>
                <p>Read before using our services</p>
              </div>
            </div>
            <div className="info-item">
              <BookOpen className="info-icon" />
              <div className="info-content">
                <h3>For Customers</h3>
                <p>Applies to all purchases</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="terms-body">

            {/* Table of Contents */}
            <div className="toc-container">
              <h2 className="toc-title">
                <BookOpen className="button-icon" />
                Table of Contents
              </h2>
              <ul className="toc-list">
                {sections.map(section => (
                  <li
                    key={section.id}
                    className={`toc-item ${expandedSections[section.id] ? 'active' : ''}`}
                    onClick={() => {
                      const element = document.getElementById(section.id);
                      element?.scrollIntoView({ behavior: 'smooth' });
                      toggleSection(section.id);
                    }}
                  >
                    <a href={`#${section.id}`} className="toc-link">
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Terms Sections */}
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <div key={section.id} id={section.id} className="terms-section">
                  <div
                    className="section-header"
                    onClick={() => toggleSection(section.id)}
                  >
                    <div className="section-title-wrapper">
                      <Icon className="section-icon" />
                      <h2 className="section-title">{section.title}</h2>
                    </div>
                    {expandedSections[section.id] ? (
                      <ChevronUp className="toggle-icon" />
                    ) : (
                      <ChevronDown className="toggle-icon" />
                    )}
                  </div>
                  <div
                    className={`section-content ${expandedSections[section.id] ? 'expanded' : ''}`}
                  >
                    <div dangerouslySetInnerHTML={{ __html: section.content.replace(/\n/g, '<br/>') }} />
                  </div>
                </div>
              );
            })}

            {/* Acceptance Section */}
            <div className="acceptance-section">
              <div className="acceptance-header">
                <CheckCircle className="acceptance-icon" />
                <h3 className="acceptance-title">Customer Acknowledgment</h3>
              </div>

              <div className="checkbox-container">
                <input
                  type="checkbox"
                  id="terms-acceptance"
                  className="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                />
                <label htmlFor="terms-acceptance" className="checkbox-label">
                  <strong>I acknowledge that I have read, understood, and agree to be bound by these Terms and Conditions.</strong> I understand that these terms govern my use of Venkateswara Bookstore's website and services, and that my continued use constitutes acceptance of any future changes to these terms.
                </label>
              </div>

              <p className="acceptance-note">
                <strong>Note:</strong> By using our website or making a purchase, you automatically agree to these Terms even if you do not check this box. This acknowledgment is for your records.
              </p>
            </div>

            {/* Contact Section */}
            <div className="contact-section">
              <h3 className="contact-title">Questions About Our Terms?</h3>
              <div className="contact-buttons">
                <Link to="/contact" className="contact-button">
                  <Mail className="contact-icon" />
                  Contact Support
                </Link>
                <a
                  href="mailto:legal@venkateswarabooks.com"
                  className="contact-button"
                >
                  <Mail className="contact-icon" />
                  Email Legal Team
                </a>
                <div
                  className="contact-button clickable-item"
                  onClick={() => window.location.href = 'tel:+918012345678'}
                >
                  <Phone className="contact-icon" />
                  Call: +91 801 234 5678
                </div>
              </div>
            </div>

            {/* Navigate to Home Button */}
            <div className="home-button-container">
              <Link to="/" className="home-button">
                <Home className="home-icon" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}