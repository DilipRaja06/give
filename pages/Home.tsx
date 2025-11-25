
import React from 'react';
import { MOCK_FUNDRAISERS } from '../constants';
import FundraiserCard from '../components/FundraiserCard';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VerificationStatus } from '../types';

const Home: React.FC = () => {
  // Filter only verified items for the home page
  const verifiedFundraisers = MOCK_FUNDRAISERS.filter(f => f.status === VerificationStatus.VERIFIED);
  const featured = verifiedFundraisers[0];
  const recent = verifiedFundraisers.slice(1);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-10">
      
      {/* Hero Section */}
      <section className="text-center py-8 md:py-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Small Donations. <span className="text-primary-600">Big Impact.</span>
        </h1>
        <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Verified fundraisers for local communities. Even <span className="font-bold text-primary-700">$1</span> contributes to saving a life or rebuilding a home.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/explore" className="bg-primary-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-700 transition-colors">
            Start Giving
          </Link>
          <Link to="/learn-more" className="text-primary-700 px-6 py-3 rounded-full font-semibold bg-primary-50 hover:bg-primary-100 transition-colors">
            Learn More
          </Link>
        </div>
      </section>

      {/* Stats Banner */}
      <div className="grid grid-cols-3 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
        <div>
          <div className="text-2xl font-bold text-gray-900">$42K+</div>
          <div className="text-xs md:text-sm text-gray-500">Raised Locally</div>
        </div>
        <div className="border-l border-r border-gray-100">
          <div className="text-2xl font-bold text-gray-900">1,204</div>
          <div className="text-xs md:text-sm text-gray-500">Micro-Donations</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-gray-900">100%</div>
          <div className="text-xs md:text-sm text-gray-500">Verified</div>
        </div>
      </div>

      {/* Featured Cause */}
      {featured && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Featured Cause</h2>
            <Link to={`/fundraiser/${featured.id}`} className="text-primary-600 text-sm font-medium flex items-center hover:underline">
              View Details <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[16/9] md:aspect-[21/9]">
             <img 
               src={featured.imageUrl} 
               alt={featured.title} 
               className="w-full h-full object-cover brightness-75"
             />
             <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                <span className="bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block">
                  {featured.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{featured.title}</h3>
                <p className="text-gray-200 line-clamp-2 md:line-clamp-none max-w-2xl mb-4">
                  {featured.description}
                </p>
                <div className="w-full max-w-md">
                  <div className="flex justify-between text-sm font-medium mb-1">
                     <span>${featured.raisedAmount.toLocaleString()} raised</span>
                     <span>{Math.round((featured.raisedAmount / featured.targetAmount) * 100)}%</span>
                  </div>
                  <div className="w-full bg-white/30 rounded-full h-2">
                    <div className="bg-primary-500 h-2 rounded-full" style={{width: `${(featured.raisedAmount / featured.targetAmount) * 100}%`}}></div>
                  </div>
                </div>
             </div>
          </div>
        </section>
      )}

      {/* Recent List */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Happening Nearby</h2>
          <Link to="/explore" className="text-primary-600 text-sm font-medium hover:underline">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recent.map(fundraiser => (
            <FundraiserCard key={fundraiser.id} fundraiser={fundraiser} />
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
