import React, { useState } from 'react';
import {
  Package, RefreshCw, CheckCircle, XCircle, Clock,
  AlertTriangle, DollarSign, Truck, Shield, HelpCircle,
  FileText, ChevronDown, ChevronUp, Calendar, Tag,
  Mail, Phone, MapPin, Printer, Download, ArrowRight,
  CreditCard, ShoppingBag, BookOpen, Heart, Home
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ReturnPolicy() {
  const [expandedSections, setExpandedSections] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isEligible, setIsEligible] = useState(false);
  const [checkData, setCheckData] = useState({
    purchaseDate: '',
    productCondition: 'unopened',
    hasInvoice: false,
    returnReason: 'defective'
  });

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handleCheckEligibility = () => {
    // Mock eligibility check
    const purchaseDate = new Date(checkData.purchaseDate);
    const today = new Date();
    const daysDiff = Math.floor((today - purchaseDate) / (1000 * 60 * 60 * 24));

    setIsEligible(
      daysDiff <= 7 &&
      checkData.productCondition === 'unopened' &&
      checkData.hasInvoice
    );
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([document.querySelector('.return-content').innerText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'Venkateswara-Bookstore-Return-Policy.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const returnTimeline = [
    { day: 'Day 1', title: 'Initiate Return', description: 'Contact customer service or use online portal' },
    { day: 'Day 1-2', title: 'Get Approval', description: 'Receive RMA number and instructions' },
    { day: 'Day 3', title: 'Ship Product', description: 'Package and ship with provided label' },
    { day: 'Day 5-7', title: 'Inspection', description: 'We inspect the returned item' },
    { day: 'Day 7-10', title: 'Refund Processed', description: 'Refund issued to original payment method' },
  ];

  const productCategories = [
    {
      id: 'books',
      name: 'Books',
      icon: BookOpen,
      returnable: true,
      timeframe: '7 days',
      conditions: ['Original condition', 'No marks/damage', 'With invoice'],
      nonReturnable: ['Opened study guides', 'Personalized books', 'Damaged by customer']
    },
    {
      id: 'stationery',
      name: 'Stationery',
      icon: FileText,
      returnable: true,
      timeframe: '15 days',
      conditions: ['Unopened packaging', 'Original seals intact', 'With invoice'],
      nonReturnable: ['Used pens/pencils', 'Opened notebooks', 'Consumable items']
    },
    {
      id: 'electronics',
      name: 'Electronics',
      icon: ShoppingBag,
      returnable: true,
      timeframe: '7 days',
      conditions: ['Original packaging', 'All accessories', 'No physical damage'],
      nonReturnable: ['Activated software', 'Opened DVDs/CDs', 'Damaged accessories']
    },
    {
      id: 'gifts',
      name: 'Gift Items',
      icon: Heart,
      returnable: true,
      timeframe: '30 days',
      conditions: ['With gift receipt', 'Unused condition', 'Original packaging'],
      nonReturnable: ['Personalized gifts', 'Perishable items', 'Used items']
    },
    {
      id: 'non-returnable',
      name: 'Non-Returnable',
      icon: XCircle,
      returnable: false,
      timeframe: 'N/A',
      conditions: ['Cannot be returned'],
      items: ['Digital products', 'Magazines', 'Sale items', 'Personalized items']
    }
  ];

  const reasons = [
    { id: 'defective', label: 'Defective/Damaged', eligible: true, timeframe: '7 days' },
    { id: 'wrong-item', label: 'Wrong Item Received', eligible: true, timeframe: '7 days' },
    { id: 'not-as-described', label: 'Not as Described', eligible: true, timeframe: '7 days' },
    { id: 'change-of-mind', label: 'Change of Mind', eligible: true, timeframe: '7 days' },
    { id: 'duplicate', label: 'Duplicate Order', eligible: true, timeframe: '15 days' },
    { id: 'gift-return', label: 'Gift Return', eligible: true, timeframe: '30 days' }
  ];

  const sections = [
    {
      id: 'overview',
      title: '1. Policy Overview',
      icon: Shield,
      content: `Welcome to Venkateswara Bookstore's Return Policy. We strive for complete customer satisfaction. If you are not entirely satisfied with your purchase, we're here to help.

**Policy Validity:** This policy is effective from ${new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })} and applies to all purchases made through our website, physical stores, or other sales channels.

**Jurisdiction:** This policy is governed by Indian consumer protection laws and applies to all customers within India. International returns may be subject to additional terms.

**Customer Commitment:** We are committed to providing a fair and transparent return process. Our goal is to ensure you have a positive shopping experience with us.`
    },
    {
      id: 'eligibility',
      title: '2. Return Eligibility',
      icon: CheckCircle,
      content: `To be eligible for a return, your item must meet the following criteria:

**Timeframe:** You have 7 calendar days from the date of delivery to initiate a return request. For gift purchases with gift receipts, this period extends to 30 days.

**Condition:** The item must be in its original condition:
- Unused and unopened
- Original packaging intact
- All tags, labels, and accessories included
- No signs of wear or damage
- Original invoice/packing slip present

**Proof of Purchase:** You must provide a valid proof of purchase (original invoice, packing slip, or order confirmation email).

**Non-Returnable Items:** Certain items cannot be returned (see Section 4 for details).

**Special Cases:** 
- Defective items: Report within 24 hours of delivery
- Wrong items: Report within 48 hours of delivery
- Digital products: Non-returnable once accessed
- Sale/Clearance items: Final sale unless defective`
    },
    {
      id: 'non-returnable',
      title: '3. Non-Returnable Items',
      icon: XCircle,
      content: `The following items **cannot be returned** under any circumstances (except if defective):

**Digital Products:**
- E-books and digital downloads
- Audiobooks
- Software and applications (once activated)
- Online course materials

**Printed Materials:**
- Magazines and periodicals
- Newspapers
- Opened study guides and workbooks
- Personalized or custom-printed books

**Consumables:**
- Opened stationery (pens, pencils, markers)
- Art supplies (paints, brushes, canvases)
- Craft materials
- Greeting cards (opened)

**Special Categories:**
- Gift cards and vouchers
- Food items (chocolates, snacks)
- Perishable goods
- Live plants

**Condition-Based Exclusions:**
- Items without original packaging
- Products missing accessories
- Damaged due to customer mishandling
- Items showing signs of use

**Note:** Defective items in these categories may be eligible for replacement within 24 hours of delivery.`
    },
    {
      id: 'return-process',
      title: '4. Return Process',
      icon: RefreshCw,
      content: `Follow these steps for a smooth return experience:

**Step 1: Initiate Return Request**
- Contact our customer service within 7 days of delivery
- Provide order number and reason for return
- You may use our online return portal (preferred method)

**Step 2: Get RMA Number**
- We will issue a Return Merchandise Authorization (RMA) number
- This number must be included with your return package
- Without RMA number, returns cannot be processed

**Step 3: Prepare Package**
- Include all original items and accessories
- Pack securely to prevent damage during transit
- Include original invoice copy
- Clearly write RMA number on outside of package

**Step 4: Shipping**
- We provide a prepaid return label for defective/wrong items
- For change of mind returns, shipping costs are borne by customer
- Use trackable shipping service
- Retain shipping receipt until refund is processed

**Step 5: Inspection & Processing**
- Allow 3-5 business days for inspection upon receipt
- We will notify you of approval/rejection via email
- Approved returns processed within 7-10 business days

**Important:** Returns must reach us within 15 days of RMA issuance.`
    },
    {
      id: 'refunds',
      title: '5. Refunds & Replacements',
      icon: DollarSign,
      content: `**Refund Methods:**
- **Original Payment Method:** Refunds processed to original payment method
- **Store Credit:** Option to receive store credit (processed faster)
- **Bank Transfer:** For COD orders, provide bank details for transfer

**Refund Timeline:**
- Credit/Debit Cards: 7-10 business days after approval
- Net Banking: 5-7 business days after approval
- UPI/Wallets: 24-48 hours after approval
- Store Credit: Immediately upon approval
- Cash on Delivery: 10-14 business days (bank transfer required)

**Refund Amount:**
- Full refund for defective/wrong items (including shipping)
- Product price only for change of mind returns
- Shipping costs non-refundable (except for our errors)
- Restocking fees may apply for certain categories (15% of item price)

**Replacements:**
- Available for defective/wrong/missing items
- Same or equivalent item shipped at our expense
- Processing time: 3-5 business days after return approval
- Subject to stock availability

**Partial Refunds:**
- Items returned incomplete or damaged
- Missing accessories or parts
- Items not in original condition
- Restocking fee may apply

**Note:** Refunds may take additional 2-3 days to appear in your account, depending on your bank.`
    },
    {
      id: 'shipping',
      title: '6. Shipping & Handling',
      icon: Truck,
      content: `**Return Shipping Costs:**

**Free Returns (Our Cost):**
- Defective or damaged items
- Wrong items shipped
- Items not as described
- Missing parts or accessories

**Customer Pays Shipping:**
- Change of mind returns
- Wrong size/color selections
- Items no longer needed
- Duplicate orders (customer error)

**Shipping Methods:**
- Use our prepaid return label when provided
- For customer-paid returns, use trackable service
- Recommended: India Post Registered, DTDC, Blue Dart
- Avoid cash-on-delivery returns

**Packaging Requirements:**
- Use original packaging when possible
- Additional padding for fragile items
- Seal packages securely
- Include all documentation inside

**International Returns:**
- Contact customer service for instructions
- Customer responsible for shipping and duties
- Refund issued minus original shipping costs
- Processing may take 3-4 weeks

**Lost Returns:**
- We are not responsible for returns lost in transit
- Use tracking and insurance for valuable items
- Retain proof of postage until refund received
- Contact carrier for lost package claims

**Note:** We recommend using insured, trackable shipping for all returns.`
    },
    {
      id: 'exchanges',
      title: '7. Exchanges',
      icon: RefreshCw,
      content: `**Exchange Policy:**

We offer exchanges for the following reasons:
- Defective items (same item)
- Wrong size/color (different variant)
- Damaged during shipping (same item)
- Prefer different format (book to ebook not available)

**Exchange Process:**
1. Initiate return as per standard process
2. Specify "Exchange" as reason
3. Select desired replacement item
4. Pay any price difference
5. New item shipped after return received

**Exchange Conditions:**
- Item must be eligible for return
- Replacement subject to availability
- Price differences must be settled
- Only one exchange per item allowed

**Exchange Timeline:**
- Processing: 2-3 business days after return received
- Shipping: 3-7 business days based on location
- Express exchange available for premium members

**Exchange Fees:**
- Free exchanges for our errors
- Shipping charges apply for customer-initiated exchanges
- No restocking fees for exchanges

**Note:** If replacement item is out of stock, we will issue a refund instead.`
    },
    {
      id: 'damaged',
      title: '8. Damaged/Defective Items',
      icon: AlertTriangle,
      content: `**Immediate Action Required:**

If you receive a damaged or defective item:

**Within 24 Hours:**
1. Take clear photos of:
   - Damaged packaging (all sides)
   - Defective item from multiple angles
   - Shipping label
   - Invoice/packing slip

2. Contact customer service immediately
3. Provide order number and photos
4. Do not discard any packaging materials

**Our Response:**
- We will arrange pickup within 48 hours
- Replacement shipped immediately (subject to stock)
- Refund option available if replacement not possible
- Full refund including shipping costs

**Inspection Rights:**
We reserve the right to inspect all returned damaged items. If damage is determined to be:
- Caused by customer: Return refused, item sent back at customer's expense
- Shipping damage: We file claim with carrier, process refund/replacement
- Manufacturing defect: Immediate replacement/refund

**Special Cases:**
- Partially damaged items: Partial refund based on damage extent
- Missing parts: Replacement of missing components only
- Cosmetic damage: Replacement if affects usability

**Note:** Claims made after 24 hours may be subject to additional verification.`
    },
    {
      id: 'gifts',
      title: '9. Gift Returns',
      icon: Heart,
      content: `**Gift Return Policy:**

We accept returns on gift items under the following conditions:

**With Gift Receipt:**
- Return window: 30 days from purchase date
- Refund issued as store credit
- Can be exchanged for any item of equal or greater value
- No cash refunds for gift returns

**Without Gift Receipt:**
- Returns accepted at our discretion
- Refund based on current selling price
- Store credit only
- Identification may be required

**Gift Return Process:**
1. Contact customer service with gift receipt details
2. Receive RMA number
3. Ship item with gift receipt
4. Store credit issued upon inspection

**Non-Returnable Gifts:**
- Personalized gifts
- Perishable items
- Digital products
- Intimate apparel

**Gift Exchange:**
- Free exchanges within 30 days
- Price differences can be paid
- Multiple exchanges allowed
- Online gift registry items have extended return period

**Note:** The original purchaser will be notified if a gift is returned.`
    },
    {
      id: 'exceptions',
      title: '10. Special Exceptions',
      icon: HelpCircle,
      content: `**We may make exceptions to our standard policy in these cases:**

**Medical Emergencies:**
- Extended return window with medical documentation
- Contact customer service for assistance
- Case-by-case consideration

**Natural Disasters:**
- Extended return periods for affected areas
- Special shipping arrangements
- Contact for assistance

**Military Personnel:**
- Extended return window for deployed personnel
- Special shipping rates
- Contact with deployment documentation

**Bulk Orders:**
- Schools and institutions: 15-day return window
- Minimum 10% restocking fee
- Special terms in bulk order agreement

**Seasonal Extensions:**
- Festival purchases: Extended return periods announced
- Holiday season: Extended deadlines
- Special promotions: Check specific terms

**Customer Loyalty:**
- Premium members: 14-day return window
- Annual members: Free return shipping
- Corporate accounts: Special terms apply

**How to Request Exception:**
1. Contact customer service directly
2. Provide supporting documentation
3. Explain special circumstances
4. Allow 2-3 business days for review

**Note:** Exceptions are granted at our sole discretion and are not guaranteed.`
    },
    {
      id: 'contact',
      title: '11. Contact & Support',
      icon: Mail,
      content: `**Need Help with Returns?**

**Customer Service Hours:**
- Monday to Saturday: 9:00 AM - 8:00 PM IST
- Sunday: 10:00 AM - 6:00 PM IST
- Holidays: Limited support available

**Contact Methods:**

**Phone Support:**
- Returns Helpline: +91 801 234 5678
- Dedicated return assistance
- Quickest response for urgent issues

**Email Support:**
- General Inquiries: returns@venkateswarabooks.com
- Defective Items: quality@venkateswarabooks.com
- Escalations: escalations@venkateswarabooks.com

**Online Portal:**
- Login to your account
- Go to "My Orders"
- Click "Return Item" button
- Track return status in real-time

**Physical Returns:**
- Venkateswara Bookstore Main Branch
- 123 Book Street, Knowledge Lane
- Hyderabad, Telangana 500001
- Bring item with invoice for immediate processing

**Response Time:**
- Email: Within 24 business hours
- Phone: Immediate during business hours
- Portal: Real-time updates

**Note:** For fastest service, use our online return portal with your order number.`
    }
  ];

  return (
    <>
      <style jsx>{`
        /* Main Container */
        .return-container {
          background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
          min-height: 100vh;
          padding: 2rem 1rem;
          position: relative;
        }

        .return-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #F4A460, transparent);
        }

        /* Content Wrapper */
        .return-content {
          max-width: 1200px;
          margin: 0 auto;
          background: rgba(255, 248, 220, 0.98);
          border-radius: 1.5rem;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(101, 67, 33, 0.3);
        }

        /* Header */
        .return-header {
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

        .return-title {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(45deg, #FFF8DC, #F4A460);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          letter-spacing: -0.5px;
        }

        .return-subtitle {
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
          text-decoration: none;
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

        .start-return {
          background: #27ae60;
          color: white;
        }

        .start-return:hover {
          background: #219653;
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

        /* Eligibility Checker */
        .eligibility-checker {
          background: white;
          padding: 3rem 2rem;
        }

        .checker-title {
          color: #6B3410;
          font-size: 2rem;
          font-weight: 800;
          text-align: center;
          margin-bottom: 2rem;
          position: relative;
          padding-bottom: 1rem;
        }

        .checker-title::after {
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

        .checker-form {
          max-width: 600px;
          margin: 0 auto;
          background: rgba(244, 164, 96, 0.1);
          padding: 2rem;
          border-radius: 1rem;
          border: 2px solid rgba(244, 164, 96, 0.3);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          color: #6B3410;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        .form-input,
        .form-select {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 2px solid rgba(139, 69, 19, 0.2);
          border-radius: 0.5rem;
          font-size: 1rem;
          transition: all 0.3s ease;
          background: white;
        }

        .form-input:focus,
        .form-select:focus {
          outline: none;
          border-color: #F4A460;
          box-shadow: 0 0 0 3px rgba(244, 164, 96, 0.2);
        }

        .checkbox-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .checkbox-input {
          width: 1.25rem;
          height: 1.25rem;
          accent-color: #8B4513;
        }

        .checkbox-label {
          color: #5D4037;
          font-size: 0.95rem;
        }

        .check-button {
          width: 100%;
          padding: 1rem;
          background: #8B4513;
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .check-button:hover {
          background: #6B3410;
          transform: translateY(-2px);
        }

        .result-box {
          margin-top: 2rem;
          padding: 1.5rem;
          border-radius: 0.75rem;
          text-align: center;
          animation: slideIn 0.5s ease;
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

        .eligible {
          background: rgba(46, 204, 113, 0.1);
          border: 2px solid rgba(46, 204, 113, 0.3);
          color: #27ae60;
        }

        .not-eligible {
          background: rgba(255, 107, 107, 0.1);
          border: 2px solid rgba(255, 107, 107, 0.3);
          color: #e74c3c;
        }

        .result-icon {
          height: 3rem;
          width: 3rem;
          margin-bottom: 1rem;
        }

        /* Product Categories */
        .product-categories {
          padding: 3rem 2rem;
          background: rgba(139, 69, 19, 0.05);
        }

        .categories-title {
          color: #6B3410;
          font-size: 2rem;
          font-weight: 800;
          text-align: center;
          margin-bottom: 2rem;
          position: relative;
          padding-bottom: 1rem;
        }

        .categories-title::after {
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

        .category-filters {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }

        .category-filter {
          padding: 0.5rem 1.5rem;
          border-radius: 2rem;
          background: white;
          border: 2px solid rgba(139, 69, 19, 0.2);
          color: #6B3410;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .category-filter:hover {
          border-color: #F4A460;
          transform: translateY(-2px);
        }

        .category-filter.active {
          background: #8B4513;
          color: white;
          border-color: #8B4513;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .category-card {
          background: white;
          border-radius: 1rem;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(139, 69, 19, 0.1);
          border: 2px solid rgba(139, 69, 19, 0.1);
          transition: all 0.3s ease;
        }

        .category-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(139, 69, 19, 0.2);
        }

        .category-header {
          padding: 1.5rem;
          background: linear-gradient(to right, rgba(244, 164, 96, 0.1), transparent);
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .category-icon {
          height: 2rem;
          width: 2rem;
          color: #8B4513;
        }

        .category-name {
          color: #6B3410;
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0;
          flex: 1;
        }

        .category-badge {
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .badge-eligible {
          background: rgba(46, 204, 113, 0.2);
          color: #27ae60;
        }

        .badge-not-eligible {
          background: rgba(255, 107, 107, 0.2);
          color: #e74c3c;
        }

        .category-content {
          padding: 1.5rem;
        }

        .category-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(139, 69, 19, 0.1);
        }

        .info-item {
          text-align: center;
        }

        .info-label {
          color: #8B4513;
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .info-value {
          color: #6B3410;
          font-size: 1rem;
          font-weight: 700;
        }

        .category-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .category-item {
          padding: 0.5rem 0;
          color: #5D4037;
          font-size: 0.875rem;
          border-bottom: 1px solid rgba(139, 69, 19, 0.1);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .category-item:last-child {
          border-bottom: none;
        }

        .item-bullet {
          color: #F4A460;
          font-size: 0.75rem;
        }

        /* Timeline */
        .return-timeline {
          padding: 3rem 2rem;
          background: white;
        }

        .timeline-container {
          max-width: 800px;
          margin: 0 auto;
          position: relative;
        }

        .timeline-container::before {
          content: '';
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 2px;
          height: 100%;
          background: linear-gradient(to bottom, #F4A460, #D2691E);
        }

        .timeline-item {
          position: relative;
          margin-bottom: 3rem;
          width: 50%;
          padding-right: 3rem;
        }

        .timeline-item:nth-child(even) {
          margin-left: auto;
          padding-right: 0;
          padding-left: 3rem;
        }

        .timeline-content {
          background: white;
          padding: 1.5rem;
          border-radius: 1rem;
          border: 2px solid rgba(244, 164, 96, 0.3);
          position: relative;
          box-shadow: 0 4px 6px rgba(139, 69, 19, 0.1);
        }

        .timeline-day {
          position: absolute;
          top: -1rem;
          left: -1rem;
          background: #8B4513;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          font-weight: 600;
          font-size: 0.875rem;
        }

        .timeline-item:nth-child(even) .timeline-day {
          left: auto;
          right: -1rem;
        }

        .timeline-title {
          color: #6B3410;
          font-size: 1.125rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .timeline-description {
          color: #5D4037;
          font-size: 0.875rem;
          line-height: 1.5;
        }

        /* Main Content */
        .return-body {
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
        .return-section {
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

        /* Return Options */
        .return-options {
          background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
          border-radius: 1rem;
          padding: 3rem 2rem;
          margin-top: 3rem;
          text-align: center;
        }

        .options-title {
          color: #FFF8DC;
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 2rem;
        }

        .options-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .option-card {
          background: rgba(255, 248, 220, 0.1);
          border: 2px solid rgba(244, 164, 96, 0.3);
          border-radius: 1rem;
          padding: 2rem;
          transition: all 0.3s ease;
        }

        .option-card:hover {
          background: rgba(255, 248, 220, 0.2);
          transform: translateY(-4px);
        }

        .option-icon {
          height: 3rem;
          width: 3rem;
          color: #F4A460;
          margin-bottom: 1rem;
        }

        .option-title {
          color: #FFF8DC;
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .option-description {
          color: rgba(255, 248, 220, 0.9);
          font-size: 0.875rem;
          line-height: 1.5;
          margin-bottom: 1.5rem;
        }

        .option-button {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: #F4A460;
          color: #6B3410;
          border-radius: 2rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
          font-size: 0.875rem;
        }

        .option-button:hover {
          background: #D2691E;
          color: white;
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
          .return-container {
            background: white !important;
            padding: 0;
          }
          
          .return-content {
            box-shadow: none;
            border-radius: 0;
          }
          
          .action-buttons,
          .eligibility-checker,
          .product-categories,
          .return-timeline,
          .return-options,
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
          .return-title {
            font-size: 2rem;
          }
          
          .return-header {
            padding: 2rem 1rem;
          }
          
          .return-body {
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
          
          .action-buttons {
            flex-direction: column;
            align-items: stretch;
          }
          
          .action-button {
            justify-content: center;
          }
          
          .quick-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .categories-grid {
            grid-template-columns: 1fr;
          }
          
          .timeline-container::before {
            left: 1rem;
          }
          
          .timeline-item {
            width: 100%;
            padding-left: 3rem;
            padding-right: 0;
          }
          
          .timeline-item:nth-child(even) {
            margin-left: 0;
            padding-left: 3rem;
          }
          
          .timeline-day {
            left: -0.5rem;
          }
        }

        @media (max-width: 480px) {
          .quick-stats {
            grid-template-columns: 1fr;
          }
          
          .category-filters {
            flex-direction: column;
          }
          
          .options-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="return-container">
        <div className="return-content">

          {/* Header */}
          <div className="return-header">
            <div className="header-content">
              <RefreshCw className="header-icon" />
              <h1 className="return-title">Return & Refund Policy</h1>
              <p className="return-subtitle">
                We want you to love what you buy! Our flexible return policy ensures your complete satisfaction.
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
                <Link to="/contact" className="action-button start-return">
                  <RefreshCw className="button-icon" />
                  Start Return Process
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="stat-item">
              <Clock className="stat-icon" />
              <div className="stat-number">7 Days</div>
              <div className="stat-label">Easy Returns</div>
            </div>
            <div className="stat-item">
              <DollarSign className="stat-icon" />
              <div className="stat-number">100%</div>
              <div className="stat-label">Refund Guarantee</div>
            </div>
            <div className="stat-item">
              <Truck className="stat-icon" />
              <div className="stat-number">Free</div>
              <div className="stat-label">Defect Returns</div>
            </div>
            <div className="stat-item">
              <Shield className="stat-icon" />
              <div className="stat-number">10 Days</div>
              <div className="stat-label">Refund Processing</div>
            </div>
          </div>

          {/* Eligibility Checker */}
          <div className="eligibility-checker">
            <h2 className="checker-title">Check Your Return Eligibility</h2>
            <div className="checker-form">
              <div className="form-group">
                <label className="form-label">Purchase Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={checkData.purchaseDate}
                  onChange={(e) => setCheckData({ ...checkData, purchaseDate: e.target.value })}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Product Condition</label>
                <select
                  className="form-select"
                  value={checkData.productCondition}
                  onChange={(e) => setCheckData({ ...checkData, productCondition: e.target.value })}
                >
                  <option value="unopened">Unopened & Original Packaging</option>
                  <option value="like-new">Like New (Minimal Use)</option>
                  <option value="used">Used but Functional</option>
                  <option value="damaged">Damaged/Defective</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Return Reason</label>
                <select
                  className="form-select"
                  value={checkData.returnReason}
                  onChange={(e) => setCheckData({ ...checkData, returnReason: e.target.value })}
                >
                  {reasons.map(reason => (
                    <option key={reason.id} value={reason.id}>
                      {reason.label} ({reason.timeframe})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="hasInvoice"
                    className="checkbox-input"
                    checked={checkData.hasInvoice}
                    onChange={(e) => setCheckData({ ...checkData, hasInvoice: e.target.checked })}
                  />
                  <label htmlFor="hasInvoice" className="checkbox-label">
                    I have the original invoice/packing slip
                  </label>
                </div>
              </div>

              <button onClick={handleCheckEligibility} className="check-button">
                <CheckCircle className="button-icon" />
                Check Eligibility
              </button>

              {isEligible !== false && (
                <div className={`result-box ${isEligible ? 'eligible' : 'not-eligible'}`}>
                  {isEligible ? (
                    <>
                      <CheckCircle className="result-icon" />
                      <h3>Your Item is Eligible for Return!</h3>
                      <p>You can proceed with the return process. Please review the return guidelines below.</p>
                      <Link to="/contact" className="option-button" style={{ marginTop: '1rem' }}>
                        Start Return Now
                        <ArrowRight className="button-icon" />
                      </Link>
                    </>
                  ) : (
                    <>
                      <XCircle className="result-icon" />
                      <h3>Item May Not Be Eligible</h3>
                      <p>Based on your inputs, this item may not meet our return criteria.
                        Please contact customer service for assistance.</p>
                      <Link to="/contact" className="option-button" style={{
                        marginTop: '1rem',
                        background: '#e74c3c',
                        color: 'white'
                      }}>
                        Contact Support
                        <Mail className="button-icon" />
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Product Categories */}
          <div className="product-categories">
            <h2 className="categories-title">Return Policy by Category</h2>

            <div className="category-filters">
              <button
                className={`category-filter ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Categories
              </button>
              {productCategories.map(category => (
                <button
                  key={category.id}
                  className={`category-filter ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="categories-grid">
              {productCategories
                .filter(cat => selectedCategory === 'all' || cat.id === selectedCategory)
                .map(category => {
                  const Icon = category.icon;
                  return (
                    <div key={category.id} className="category-card">
                      <div className="category-header">
                        <Icon className="category-icon" />
                        <h3 className="category-name">{category.name}</h3>
                        <span className={`category-badge ${category.returnable ? 'badge-eligible' : 'badge-not-eligible'}`}>
                          {category.returnable ? 'Returnable' : 'Non-Returnable'}
                        </span>
                      </div>

                      <div className="category-content">
                        <div className="category-info">
                          <div className="info-item">
                            <div className="info-label">Timeframe</div>
                            <div className="info-value">{category.timeframe}</div>
                          </div>
                          <div className="info-item">
                            <div className="info-label">Conditions</div>
                            <div className="info-value">{category.conditions.length}</div>
                          </div>
                        </div>

                        <h4 style={{ color: '#6B3410', marginBottom: '0.5rem' }}>Conditions:</h4>
                        <ul className="category-list">
                          {category.conditions.map((condition, idx) => (
                            <li key={idx} className="category-item">
                              <span className="item-bullet">•</span>
                              {condition}
                            </li>
                          ))}
                        </ul>

                        {category.nonReturnable && (
                          <>
                            <h4 style={{ color: '#6B3410', marginBottom: '0.5rem', marginTop: '1rem' }}>
                              Non-Returnable Items:
                            </h4>
                            <ul className="category-list">
                              {category.nonReturnable.map((item, idx) => (
                                <li key={idx} className="category-item">
                                  <span className="item-bullet">•</span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </>
                        )}

                        {category.items && (
                          <>
                            <h4 style={{ color: '#e74c3c', marginBottom: '0.5rem', marginTop: '1rem' }}>
                              Cannot Be Returned:
                            </h4>
                            <ul className="category-list">
                              {category.items.map((item, idx) => (
                                <li key={idx} className="category-item">
                                  <span className="item-bullet">•</span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Timeline */}
          <div className="return-timeline">
            <h2 className="categories-title">Return Process Timeline</h2>
            <div className="timeline-container">
              {returnTimeline.map((step, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-content">
                    <div className="timeline-day">{step.day}</div>
                    <h3 className="timeline-title">{step.title}</h3>
                    <p className="timeline-description">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="return-body">

            {/* Table of Contents */}
            <div className="toc-container">
              <h2 className="toc-title">
                <FileText className="button-icon" />
                Policy Details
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

            {/* Policy Sections */}
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <div key={section.id} id={section.id} className="return-section">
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

            {/* Return Options */}
            <div className="return-options">
              <h2 className="options-title">Ready to Return?</h2>
              <div className="options-grid">
                <div className="option-card">
                  <RefreshCw className="option-icon" />
                  <h3 className="option-title">Online Return</h3>
                  <p className="option-description">
                    Initiate return through your account dashboard. Get RMA number instantly.
                  </p>
                  <Link to="/account/returns" className="option-button">
                    Start Online Return
                    <ArrowRight className="button-icon" />
                  </Link>
                </div>

                <div className="option-card">
                  <Mail className="option-icon" />
                  <h3 className="option-title">Email Request</h3>
                  <p className="option-description">
                    Send us an email with order details. We'll guide you through the process.
                  </p>
                  <a href="mailto:returns@venkateswarabooks.com" className="option-button">
                    Email Returns Team
                    <ArrowRight className="button-icon" />
                  </a>
                </div>

                <div className="option-card">
                  <Phone className="option-icon" />
                  <h3 className="option-title">Call Support</h3>
                  <p className="option-description">
                    Speak directly with our returns specialist for immediate assistance.
                  </p>
                  <div
                    className="option-button"
                    onClick={() => window.location.href = 'tel:+918012345678'}
                  >
                    Call: +91 801 234 5678
                    <ArrowRight className="button-icon" />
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