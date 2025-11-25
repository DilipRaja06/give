import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

const FundraiserSuccess: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
        <div className="bg-green-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
          <CheckCircle2 size={48} className="text-green-600" />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Fundraiser Submitted!</h1>
        
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Your cause has been successfully submitted for review. Our team will verify the details and documentation within <span className="font-semibold text-gray-900">24-48 hours</span>.
        </p>
        
        <div className="bg-blue-50 p-4 rounded-xl text-blue-800 text-sm mb-8 flex items-start text-left">
           <ShieldCheck size={20} className="flex-shrink-0 mr-3 mt-0.5" />
           <div>
             <span className="font-bold block mb-1">Why the wait?</span>
             We verify every fundraiser to ensure donor trust and platform safety. You will be notified once approved.
           </div>
        </div>

        <div className="flex flex-col gap-3">
          <Link to="/admin" className="w-full bg-primary-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20 flex items-center justify-center">
            Track Status in Admin <ArrowRight size={18} className="ml-2" />
          </Link>
          <Link to="/" className="w-full bg-white border border-gray-200 text-gray-600 px-6 py-3.5 rounded-xl font-semibold hover:bg-gray-50 hover:text-gray-900 transition-colors">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FundraiserSuccess;