
import React from 'react';
import { Link } from 'react-router-dom';
import { Coins, ShieldCheck, RefreshCw, Heart, ArrowRight } from 'lucide-react';

const LearnMore: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-primary-50 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Does $1 Really Matter?
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Yes. When thousands of neighbors give just a little, mountains move. <br className="hidden md:block"/>
            GiveLocal is built on the belief that everyone can be a philanthropist.
          </p>
        </div>
      </div>

      {/* Value Props */}
      <div className="max-w-5xl mx-auto px-4 py-16 md:py-24 space-y-20">
        
        {/* Section 1 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Coins size={32} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The Power of Micro-Donations</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Big crowdfunding platforms often focus on viral, million-dollar campaigns. We focus on the broken fence in your local park, the neighbor's vet bill, or the classroom supplies down the street.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              By lowering the barrier to entry, we allow you to support 5 different causes with just $5. It adds up fast.
            </p>
          </div>
          <div className="order-1 md:order-2 bg-gray-100 rounded-3xl h-80 flex items-center justify-center">
             {/* Abstract graphic placeholder */}
             <div className="text-9xl">🪙</div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
           <div className="bg-gray-100 rounded-3xl h-80 flex items-center justify-center">
             <div className="text-9xl">🛡️</div>
          </div>
          <div>
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Verified & Trustworthy</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              We don't just let anyone post. Our team manually verifies documents (invoices, IDs, repair estimates) before a fundraiser goes live.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-700">
                <CheckCircleIcon /> No fake stories.
              </li>
              <li className="flex items-center gap-3 text-gray-700">
                <CheckCircleIcon /> Funds go to verified bank accounts.
              </li>
              <li className="flex items-center gap-3 text-gray-700">
                <CheckCircleIcon /> Scams are blocked before they start.
              </li>
            </ul>
          </div>
        </div>

        {/* Section 3 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <RefreshCw size={32} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Closing the Loop</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Donating is just the start. We require organizers to post updates with photos showing how the money was used. 
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              You get a notification: "Remember that $2 you gave? Here is a picture of the dog you helped save." That feeling is priceless.
            </p>
          </div>
          <div className="order-1 md:order-2 bg-gray-100 rounded-3xl h-80 flex items-center justify-center">
             <div className="text-9xl">🔄</div>
          </div>
        </div>

      </div>

      {/* CTA */}
      <div className="bg-gray-900 text-white py-20">
         <div className="max-w-3xl mx-auto px-4 text-center">
           <Heart size={48} className="mx-auto mb-6 text-primary-500" fill="currentColor" />
           <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to make a small difference?</h2>
           <p className="text-gray-400 text-lg mb-10">Join thousands of locals making an impact, one dollar at a time.</p>
           <Link to="/explore" className="inline-flex items-center bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-700 transition-all">
             Start Exploring <ArrowRight className="ml-2" />
           </Link>
         </div>
      </div>
    </div>
  );
};

const CheckCircleIcon = () => (
  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

export default LearnMore;
