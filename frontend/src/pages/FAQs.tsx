import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FAQs: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center text-gray-600 hover:text-[#F9A245] mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Home
      </Link>
      
      <h1 className="font-heading font-bold text-3xl text-gray-900 mb-8">Frequently Asked Questions</h1>
      
      <div className="space-y-6 font-body text-gray-700">
        <div>
          <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">How do I place an order?</h3>
          <p>Browse products, add to cart, and checkout. We accept UPI, cards, and COD.</p>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">What are your delivery times?</h3>
          <p>Delhi NCR: 1-2 days, Major cities: 2-4 days, Other locations: 4-7 days.</p>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Are your products authentic?</h3>
          <p>Yes, all products are 100% authentic and sourced from authorized distributors.</p>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">What is your return policy?</h3>
          <p>7-day return policy for unopened products in original packaging.</p>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Do you offer free shipping?</h3>
          <p>Yes, free shipping on orders above ₹2,000. Below that, ₹99 shipping charge applies.</p>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">How do gift cards work?</h3>
          <p>Gift cards are delivered via email with unique codes, valid for 12 months.</p>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Need more help?</h3>
          <p>Email: <a href="mailto:support@o2nutrition.com" className="text-[#F9A245]">support@o2nutrition.com</a></p>
          <p>Phone: <a href="tel:+919888899909" className="text-[#F9A245]">+91-98888-99909</a></p>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link to="/">
          <Button className="bg-[#F9A245] hover:bg-[#e8913d] text-white">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default FAQs;
