import React, { useState } from 'react';
import { MOCK_FUNDRAISERS, CATEGORY_ICONS } from '../constants';
import FundraiserCard from '../components/FundraiserCard';
import { Category, VerificationStatus } from '../types';
import { Search } from 'lucide-react';

const Explore: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFundraisers = MOCK_FUNDRAISERS.filter(f => {
    const matchesCategory = selectedCategory === 'All' || f.category === selectedCategory;
    const matchesSearch = f.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          f.location.toLowerCase().includes(searchQuery.toLowerCase());
    const isVerified = f.status === VerificationStatus.VERIFIED;
    return matchesCategory && matchesSearch && isVerified;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Explore Causes</h1>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by title or city..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-full w-full focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            selectedCategory === 'All' 
              ? 'bg-gray-900 text-white' 
              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          All
        </button>
        {(Object.values(Category) as Category[]).map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
              selectedCategory === cat 
                ? 'bg-primary-600 text-white border-primary-600' 
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span>{CATEGORY_ICONS[cat]}</span>
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filteredFundraisers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFundraisers.map(fundraiser => (
            <FundraiserCard key={fundraiser.id} fundraiser={fundraiser} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500">No fundraisers found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Explore;