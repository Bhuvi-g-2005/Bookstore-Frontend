import React, { useState } from 'react';
import {
  Shield, Lock, Eye, EyeOff, Database, Cookie,
  Mail, Phone, MapPin, ChevronDown, ChevronUp,
  Printer, Download, AlertTriangle, CheckCircle,
  User, CreditCard, Smartphone, Globe, Users,
  Trash2, Clock, FileText, ShieldCheck, Home
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  const [expandedSections, setExpandedSections] = useState({});
  const [cookieConsent, setCookieConsent] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false
  });

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const toggleCookie = (cookieType) => {
    if (cookieType !== 'necessary') {
      setCookieConsent(prev => ({
        ...prev,
        [cookieType]: !prev[cookieType]
      }));
    }
  };

  const acceptAllCookies = () => {
    setCookieConsent({
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true
    });
  };

  const rejectAllCookies = () => {
    setCookieConsent({
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([document.querySelector('.privacy-content').innerText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'Venkateswara-Bookstore-Privacy-Policy.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const dataCollectionPoints = [
    {
      icon: User,
      title: 'Account Registration',
      data: ['Name', 'Email', 'Phone', 'Password']
    },
    {
      icon: CreditCard,
      title: 'Purchase Processing',
      data: ['Billing Address', 'Shipping Address', 'Payment Details', 'Order History']
    },
    {
      icon: Smartphone,
      title: 'Website Usage',
      data: ['IP Address', 'Browser Type', 'Device Information', 'Pages Visited']
    },
    {
      icon: Mail,
      title: 'Communication',
      data: ['Email Correspondence', 'Support Tickets', 'Feedback', 'Survey Responses']
    },
    {
      icon: Cookie,
      title: 'Cookies & Tracking',
      data: ['Session Cookies', 'Analytics Cookies', 'Preference Cookies', 'Marketing Cookies']
    },
    {
      icon: Users,
      title: 'Social Features',
      data: ['Reviews', 'Comments', 'Ratings', 'Wishlists']
    }
  ];

  const cookieTypes = [
    {
      type: 'necessary',
      name: 'Strictly Necessary Cookies',
      description: 'Essential for website functionality. Cannot be turned off.',
      examples: ['Session management', 'Security features', 'Shopping cart'],
      alwaysOn: true
    },
    {
      type: 'analytics',
      name: 'Analytics Cookies',
      description: 'Help us understand how visitors interact with our website.',
      examples: ['Page views', 'Time on site', 'Navigation paths', 'Popular products']
    },
    {
      type: 'preferences',
      name: 'Preference Cookies',
      description: 'Remember your settings and preferences for future visits.',
      examples: ['Language preferences', 'Currency settings', 'Display options', 'Wishlist items']
    },
    {
      type: 'marketing',
      name: 'Marketing Cookies',
      description: 'Used to deliver relevant advertisements and measure ad performance.',
      examples: ['Retargeting ads', 'Social media integration', 'Affiliate tracking']
    }
  ];

  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      icon: Shield,
      content: `Welcome to Venkateswara Bookstore's Privacy Policy. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice or our practices with regard to your personal information, please contact us at privacy@venkateswarabooks.com.

This Privacy Policy applies to all information collected through our website, mobile application, and any related services, sales, marketing, or events (collectively, the "Services").

**Effective Date:** ${new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })}

Please read this privacy policy carefully as it will help you understand what we do with the information that we collect.`
    },
    {
      id: 'information-we-collect',
      title: '2. Information We Collect',
      icon: Database,
      content: `We collect personal information that you voluntarily provide to us when you register on the Services, express an interest in obtaining information about us or our products and Services, when you participate in activities on the Services, or otherwise when you contact us.

The personal information we collect may include:
- **Personal Identifiers:** Name, email address, phone number, postal address
- **Account Credentials:** Passwords, security questions
- **Commercial Information:** Purchase history, wishlists, cart contents
- **Payment Information:** Credit card details, billing address (processed securely by payment processors)
- **Demographic Information:** Age, gender, preferences (optional)
- **Communications:** Correspondence with customer support, feedback, reviews
- **Technical Data:** IP address, browser type, device information, operating system
- **Usage Data:** Pages visited, time spent, clickstream data

We do not knowingly collect sensitive personal information unless required by law or with your explicit consent.`
    },
    {
      id: 'how-we-collect',
      title: '3. How We Collect Information',
      icon: Globe,
      content: `We use different methods to collect data from and about you including:

**Direct Interactions:** You may give us your information by filling in forms or by corresponding with us by post, phone, email, or otherwise. This includes personal data you provide when you:
- Create an account
- Make purchases
- Subscribe to our newsletter
- Request marketing to be sent to you
- Enter a competition, promotion, or survey
- Give us feedback or contact us

**Automated Technologies:** As you interact with our website, we automatically collect Technical Data about your equipment, browsing actions, and patterns. We collect this personal data by using cookies, server logs, and other similar technologies.

**Third Parties:** We may receive personal data about you from various third parties, including:
- Technical Data from analytics providers (like Google)
- Contact and Transaction Data from providers of technical, payment, and delivery services
- Identity and Contact Data from data brokers or aggregators

**Public Sources:** We may collect information about you from publicly available sources.`
    },
    {
      id: 'use-of-information',
      title: '4. How We Use Your Information',
      icon: Eye,
      content: `We use your personal information for various business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.

We use the information we collect or receive:
- **To facilitate account creation and logon process**
- **To process and fulfill your orders**
- **To send administrative information** (order confirmations, invoices, updates)
- **To send you marketing and promotional communications** (you can opt-out anytime)
- **To post testimonials** (with your consent)
- **To protect our Services** and prevent fraud
- **To enforce our terms, conditions, and policies**
- **To respond to legal requests** and prevent harm
- **For business transfers** (in case of merger or acquisition)
- **For other business purposes** such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns, and to evaluate and improve our Services, products, marketing, and your experience

We will only use your personal information for the purposes for which we collected it, unless we reasonably consider that we need to use it for another reason that is compatible with the original purpose.`
    },
    {
      id: 'information-sharing',
      title: '5. Sharing Your Information',
      icon: Users,
      content: `We may share your information in the following situations:

**With Service Providers:** We may share your data with third-party vendors, service providers, contractors, or agents who perform services for us or on our behalf and require access to such information to do that work. Examples include:
- Payment processing
- Order fulfillment and delivery
- Email delivery services
- Hosting services
- Customer service
- Marketing and advertising

**Business Transfers:** We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.

**With Affiliates:** We may share your information with our affiliates, in which case we will require those affiliates to honor this privacy policy.

**With Business Partners:** We may share your information with our business partners to offer you certain products, services, or promotions.

**With Your Consent:** We may disclose your personal information for any other purpose with your consent.

**For Legal Reasons:** We may disclose your information where we are legally required to do so in order to comply with applicable law, governmental requests, a judicial proceeding, court order, or legal process.`
    },
    {
      id: 'data-retention',
      title: '6. Data Retention',
      icon: Clock,
      content: `We will only retain your personal information for as long as necessary to fulfill the purposes we collected it for, including for the purposes of satisfying any legal, accounting, or reporting requirements.

To determine the appropriate retention period for personal data, we consider the amount, nature, and sensitivity of the personal data, the potential risk of harm from unauthorized use or disclosure, the purposes for which we process your personal data, and whether we can achieve those purposes through other means, and the applicable legal requirements.

**Retention Periods:**
- **Account Information:** 5 years after last activity
- **Purchase Records:** 7 years (for tax and accounting purposes)
- **Marketing Preferences:** Until you opt-out
- **Cookies:** Varies by cookie type (see Cookie Policy section)
- **Support Communications:** 3 years after resolution

In some circumstances, we may anonymize your personal data (so that it can no longer be associated with you) for research or statistical purposes, in which case we may use this information indefinitely without further notice to you.

At the end of the retention period, we will securely delete or anonymize your personal information.`
    },
    {
      id: 'data-security',
      title: '7. Data Security',
      icon: Lock,
      content: `We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or other unauthorized third parties will not be able to defeat our security and improperly collect, access, steal, or modify your information.

Our security measures include:
- **Encryption:** SSL/TLS encryption for data transmission
- **Access Controls:** Strict access controls and authentication
- **Regular Security Audits:** Periodic security assessments
- **Employee Training:** Regular privacy and security training
- **Incident Response Plan:** Procedures for data breach response
- **Secure Payment Processing:** PCI DSS compliant payment processing

We have procedures in place to deal with any suspected personal data breach and will notify you and any applicable regulator of a breach where we are legally required to do so.`
    },
    {
      id: 'your-rights',
      title: '8. Your Data Protection Rights',
      icon: ShieldCheck,
      content: `Depending on your location, you may have the following rights regarding your personal information:

**Right to Access:** You have the right to request copies of your personal data.

**Right to Rectification:** You have the right to request correction of any information you believe is inaccurate or incomplete.

**Right to Erasure:** You have the right to request that we erase your personal data, under certain conditions.

**Right to Restrict Processing:** You have the right to request that we restrict the processing of your personal data, under certain conditions.

**Right to Object to Processing:** You have the right to object to our processing of your personal data, under certain conditions.

**Right to Data Portability:** You have the right to request that we transfer the data that we have collected to another organization, or directly to you, under certain conditions.

**Right to Withdraw Consent:** Where we rely on your consent to process your personal information, you have the right to withdraw your consent at any time.

**Right to Complain:** You have the right to lodge a complaint with a supervisory authority.

To exercise any of these rights, please contact us using the details provided in the "Contact Us" section. We may need to verify your identity before responding to your request.`
    },
    {
      id: 'cookies',
      title: '9. Cookies and Tracking Technologies',
      icon: Cookie,
      content: `We use cookies and similar tracking technologies to access or store information. Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Notice below.

**What are cookies?** Cookies are small data files placed on your device when you visit our website. They help the website remember information about your visit, which can make it easier to visit the site again and make the site more useful to you.

**How we use cookies:**
- To keep you signed in
- To remember your preferences
- To understand how you use our website
- To deliver relevant advertising

**Your choices regarding cookies:** Most web browsers are set to accept cookies by default. You can usually choose to set your browser to remove or reject browser cookies. Please note that if you choose to remove or reject cookies, this could affect the availability and functionality of our Services.`
    },
    {
      id: 'children-privacy',
      title: '10. Children\'s Privacy',
      icon: Users,
      content: `Our Services are not directed to children under the age of 13, and we do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information without parental consent, please contact us immediately at privacy@venkateswarabooks.com.

If we learn that we have collected personal information from a child under age 13 without verification of parental consent, we will delete that information as quickly as possible.

For children aged 13-18, we require parental consent for the collection and processing of personal information. Parents or guardians can review, delete, or refuse further collection or use of their child's information by contacting us.

We encourage parents and guardians to monitor their children's Internet usage and to help enforce this Policy by instructing their children never to provide personal information through the Services without their permission.`
    },
    {
      id: 'updates',
      title: '11. Updates to This Policy',
      icon: FileText,
      content: `We may update this privacy policy from time to time. The updated version will be indicated by an updated "Effective Date" at the top of this page. We will notify you of any material changes by posting the new Privacy Policy on this page and, if the changes are significant, we may provide a more prominent notice or send you an email notification.

We encourage you to review this privacy policy frequently to stay informed about how we are protecting your information. Your continued use of our Services after any changes to this Privacy Policy constitutes your acceptance of the updated policy.

You will be subject to, and will be deemed to have been made aware of and to have accepted, the changes in any revised Privacy Policy by your continued use of the Services after the date such revised Privacy Policy is posted.`
    },
    {
      id: 'contact',
      title: '12. Contact Us',
      icon: Mail,
      content: `If you have questions or comments about this policy, you may contact our Data Protection Officer (DPO) by email at privacy@venkateswarabooks.com, by phone at +91 801 234 5678, or by post to:

**Data Protection Officer**
Venkateswara Bookstore
123 Book Street, Knowledge Lane
Hyderabad, Telangana 500001
India

**Response Time:** We aim to respond to all legitimate requests within 30 days. Occasionally it could take us longer if your request is particularly complex or you have made several requests. In this case, we will notify you and keep you updated.

**Complaints:** If you have concerns about our use of your personal information, you also have the right to make a complaint to the relevant supervisory authority.`
    }
  ];

  return (
    <>
      <style jsx>{`
        /* Main Container */
        .privacy-container {
          background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
          min-height: 100vh;
          padding: 2rem 1rem;
          position: relative;
        }

        .privacy-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #F4A460, transparent);
        }

        /* Content Wrapper */
        .privacy-content {
          max-width: 1200px;
          margin: 0 auto;
          background: rgba(255, 248, 220, 0.98);
          border-radius: 1.5rem;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(101, 67, 33, 0.3);
        }

        /* Header */
        .privacy-header {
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

        .privacy-title {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(45deg, #FFF8DC, #F4A460);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          letter-spacing: -0.5px;
        }

        .privacy-subtitle {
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

        /* Quick Stats */
        .quick-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          padding: 2rem;
          background: rgba(139, 69, 19, 0.1);
          border-bottom: 2px solid rgba(139, 69, 19, 0.2);
        }

        .stat-item {
          text-align: center;
          padding: 1.5rem;
          background: white;
          border-radius: 1rem;
          box-shadow: 0 4px 6px rgba(139, 69, 19, 0.1);
          transition: transform 0.3s ease;
        }

        .stat-item:hover {
          transform: translateY(-4px);
        }

        .stat-icon {
          height: 2.5rem;
          width: 2.5rem;
          color: #8B4513;
          margin-bottom: 1rem;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: #6B3410;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: #8B4513;
          font-size: 0.875rem;
          font-weight: 600;
        }

        /* Data Collection Points */
        .data-collection {
          padding: 3rem 2rem;
          background: white;
        }

        .section-title {
          color: #6B3410;
          font-size: 2rem;
          font-weight: 800;
          text-align: center;
          margin-bottom: 2rem;
          position: relative;
          padding-bottom: 1rem;
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 3px;
          background: linear-gradient(to right, #F4A460, #D2691E);
          border-radius: 2px;
        }

        .data-points-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .data-point {
          background: rgba(244, 164, 96, 0.1);
          border-radius: 1rem;
          padding: 1.5rem;
          border: 2px solid rgba(244, 164, 96, 0.2);
          transition: all 0.3s ease;
        }

        .data-point:hover {
          border-color: #F4A460;
          transform: translateY(-2px);
        }

        .data-point-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .data-point-icon {
          height: 1.5rem;
          width: 1.5rem;
          color: #8B4513;
        }

        .data-point-title {
          color: #6B3410;
          font-size: 1.125rem;
          font-weight: 700;
          margin: 0;
        }

        .data-point-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .data-point-item {
          color: #5D4037;
          font-size: 0.875rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(139, 69, 19, 0.1);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .data-point-item:last-child {
          border-bottom: none;
        }

        .item-bullet {
          color: #F4A460;
          font-size: 0.75rem;
        }

        /* Main Content */
        .privacy-body {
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
        .privacy-section {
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
          color: #8B3410;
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

        /* Cookie Settings */
        .cookie-settings {
          background: rgba(244, 164, 96, 0.1);
          border-radius: 1rem;
          padding: 2rem;
          margin-top: 3rem;
          border: 2px solid rgba(244, 164, 96, 0.3);
        }

        .cookie-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .cookie-icon {
          height: 2rem;
          width: 2rem;
          color: #8B4513;
        }

        .cookie-title {
          color: #6B3410;
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0;
        }

        .cookie-types {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .cookie-type {
          background: white;
          border-radius: 0.75rem;
          padding: 1.5rem;
          border: 2px solid rgba(139, 69, 19, 0.1);
          transition: all 0.3s ease;
        }

        .cookie-type.active {
          border-color: #F4A460;
          background: rgba(244, 164, 96, 0.05);
        }

        .cookie-type-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .cookie-type-title {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .cookie-type-name {
          color: #6B3410;
          font-size: 1.125rem;
          font-weight: 700;
          margin: 0;
        }

        .cookie-toggle {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .toggle-switch {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 24px;
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          transition: .4s;
          border-radius: 24px;
        }

        .toggle-slider:before {
          position: absolute;
          content: "";
          height: 16px;
          width: 16px;
          left: 4px;
          bottom: 4px;
          background-color: white;
          transition: .4s;
          border-radius: 50%;
        }

        input:checked + .toggle-slider {
          background-color: #8B4513;
        }

        input:checked + .toggle-slider:before {
          transform: translateX(26px);
        }

        .cookie-description {
          color: #5D4037;
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }

        .cookie-examples {
          color: #8B4513;
          font-size: 0.875rem;
          font-style: italic;
        }

        .cookie-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 2rem;
        }

        .cookie-button {
          padding: 0.75rem 2rem;
          border-radius: 2rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .accept-all {
          background: #8B4513;
          color: white;
        }

        .accept-all:hover {
          background: #6B3410;
          transform: translateY(-2px);
        }

        .reject-all {
          background: transparent;
          color: #8B4513;
          border: 2px solid #8B4513;
        }

        .reject-all:hover {
          background: rgba(139, 69, 19, 0.1);
          transform: translateY(-2px);
        }

        /* Data Rights */
        .data-rights {
          background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
          border-radius: 1rem;
          padding: 2rem;
          margin-top: 3rem;
          text-align: center;
        }

        .rights-title {
          color: #FFF8DC;
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
        }

        .rights-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .rights-button {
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
          cursor: pointer;
        }

        .rights-button:hover {
          background: rgba(244, 164, 96, 0.3);
          transform: translateY(-2px);
        }

        .rights-icon {
          height: 1.25rem;
          width: 1.25rem;
        }

        /* Contact Section */
        .contact-section {
          background: white;
          border-radius: 1rem;
          padding: 2rem;
          margin-top: 3rem;
          border: 2px solid rgba(139, 69, 19, 0.2);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .contact-method {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          background: rgba(244, 164, 96, 0.1);
          border-radius: 1rem;
          transition: all 0.3s ease;
          cursor: pointer;
          text-decoration: none;
        }

        .contact-method:hover {
          transform: translateY(-2px);
          background: rgba(244, 164, 96, 0.2);
        }

        .contact-icon {
          height: 2rem;
          width: 2rem;
          color: #8B4513;
          flex-shrink: 0;
        }

        .contact-details h3 {
          color: #6B3410;
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .contact-details p {
          color: #5D4037;
          font-size: 0.875rem;
          margin: 0;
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
          .privacy-container {
            background: white !important;
            padding: 0;
          }
          
          .privacy-content {
            box-shadow: none;
            border-radius: 0;
          }
          
          .action-buttons,
          .cookie-settings,
          .data-rights,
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
          
          .quick-stats,
          .data-collection {
            break-inside: avoid;
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .privacy-title {
            font-size: 2rem;
          }
          
          .privacy-header {
            padding: 2rem 1rem;
          }
          
          .privacy-body {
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
          .cookie-actions,
          .rights-buttons {
            flex-direction: column;
            align-items: stretch;
          }
          
          .action-button,
          .cookie-button,
          .rights-button {
            justify-content: center;
          }
          
          .quick-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .data-points-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .quick-stats {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="privacy-container">
        <div className="privacy-content">

          {/* Header */}
          <div className="privacy-header">
            <div className="header-content">
              <Shield className="header-icon" />
              <h1 className="privacy-title">Privacy Policy</h1>
              <p className="privacy-subtitle">
                Protecting your privacy is our priority. This policy explains how we collect,
                use, and safeguard your personal information at Venkateswara Bookstore.
              </p>

              <div className="action-buttons">
                <button onClick={handlePrint} className="action-button print-button">
                  <Printer className="button-icon" />
                  Print Policy
                </button>
                <button onClick={handleDownload} className="action-button download-button">
                  <Download className="button-icon" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="stat-item">
              <Lock className="stat-icon" />
              <div className="stat-number">256-bit</div>
              <div className="stat-label">SSL Encryption</div>
            </div>
            <div className="stat-item">
              <Eye className="stat-icon" />
              <div className="stat-number">30 Days</div>
              <div className="stat-label">Response Time</div>
            </div>
            <div className="stat-item">
              <ShieldCheck className="stat-icon" />
              <div className="stat-number">8 Rights</div>
              <div className="stat-label">Data Protection</div>
            </div>
            <div className="stat-item">
              <Database className="stat-icon" />
              <div className="stat-number">6 Types</div>
              <div className="stat-label">Data We Collect</div>
            </div>
          </div>

          {/* Data Collection Points */}
          <div className="data-collection">
            <h2 className="section-title">What Data We Collect</h2>
            <div className="data-points-grid">
              {dataCollectionPoints.map((point, index) => {
                const Icon = point.icon;
                return (
                  <div key={index} className="data-point">
                    <div className="data-point-header">
                      <Icon className="data-point-icon" />
                      <h3 className="data-point-title">{point.title}</h3>
                    </div>
                    <ul className="data-point-list">
                      {point.data.map((item, itemIndex) => (
                        <li key={itemIndex} className="data-point-item">
                          <span className="item-bullet">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Main Content */}
          <div className="privacy-body">

            {/* Table of Contents */}
            <div className="toc-container">
              <h2 className="toc-title">
                <FileText className="button-icon" />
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

            {/* Privacy Sections */}
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <div key={section.id} id={section.id} className="privacy-section">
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

            {/* Cookie Settings */}
            <div className="cookie-settings">
              <div className="cookie-header">
                <Cookie className="cookie-icon" />
                <h3 className="cookie-title">Cookie Preferences</h3>
              </div>

              <div className="cookie-types">
                {cookieTypes.map(cookie => (
                  <div
                    key={cookie.type}
                    className={`cookie-type ${cookieConsent[cookie.type] ? 'active' : ''}`}
                  >
                    <div className="cookie-type-header">
                      <div className="cookie-type-title">
                        <div className="toggle-switch">
                          <input
                            type="checkbox"
                            checked={cookieConsent[cookie.type]}
                            onChange={() => toggleCookie(cookie.type)}
                            disabled={cookie.alwaysOn}
                          />
                          <span className="toggle-slider"></span>
                        </div>
                        <h4 className="cookie-type-name">{cookie.name}</h4>
                        {cookie.alwaysOn && (
                          <span style={{
                            fontSize: '0.75rem',
                            color: '#8B4513',
                            fontWeight: '600'
                          }}>
                            (Always On)
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="cookie-description">{cookie.description}</p>
                    <p className="cookie-examples">
                      Examples: {cookie.examples.join(', ')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="cookie-actions">
                <button onClick={acceptAllCookies} className="cookie-button accept-all">
                  Accept All Cookies
                </button>
                <button onClick={rejectAllCookies} className="cookie-button reject-all">
                  Reject Non-Essential Cookies
                </button>
              </div>
            </div>

            {/* Data Rights Section */}
            <div className="data-rights">
              <h3 className="rights-title">Exercise Your Data Rights</h3>
              <div className="rights-buttons">
                <div className="rights-button">
                  <Eye className="rights-icon" />
                  Access My Data
                </div>
                <div className="rights-button">
                  <FileText className="rights-icon" />
                  Download Data
                </div>
                <div className="rights-button">
                  <Trash2 className="rights-icon" />
                  Delete My Account
                </div>
                <div className="rights-button">
                  <Mail className="rights-icon" />
                  Contact DPO
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="contact-section">
              <h2 className="section-title">Contact Our Privacy Team</h2>
              <div className="contact-grid">
                <div
                  className="contact-method"
                  onClick={() => window.location.href = 'mailto:privacy@venkateswarabooks.com'}
                >
                  <Mail className="contact-icon" />
                  <div className="contact-details">
                    <h3>Email DPO</h3>
                    <p>privacy@venkateswarabooks.com</p>
                  </div>
                </div>
                <div
                  className="contact-method"
                  onClick={() => window.location.href = 'tel:+918012345678'}
                >
                  <Phone className="contact-icon" />
                  <div className="contact-details">
                    <h3>Call Privacy Team</h3>
                    <p>+91 801 234 5678</p>
                  </div>
                </div>
                <Link to="/contact" className="contact-method">
                  <Mail className="contact-icon" />
                  <div className="contact-details">
                    <h3>Contact Form</h3>
                    <p>Use our secure contact form</p>
                  </div>
                </Link>
                <div className="contact-method">
                  <MapPin className="contact-icon" />
                  <div className="contact-details">
                    <h3>Registered Office</h3>
                    <p>Hyderabad, Telangana</p>
                  </div>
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