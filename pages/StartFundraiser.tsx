import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MOCK_FUNDRAISERS } from '../constants';
import { Category, VerificationStatus, Fundraiser } from '../types';
import { ArrowLeft, Image as ImageIcon, Loader2, DollarSign, MapPin, AlignLeft } from 'lucide-react';

const StartFundraiser: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    organizer: '',
    category: Category.MEDICAL,
    targetAmount: '',
    location: '',
    description: '',
    imageUrl: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network request
    setTimeout(() => {
      const newFundraiser: Fundraiser = {
        id: Date.now().toString(),
        title: formData.title,
        organizer: formData.organizer,
        description: formData.description,
        targetAmount: Number(formData.targetAmount),
        raisedAmount: 0,
        imageUrl: formData.imageUrl || `https://picsum.photos/seed/${Date.now()}/800/600`,
        category: formData.category,
        status: VerificationStatus.PENDING,
        location: formData.location,
        donorCount: 0,
        updates: [],
        recentDonations: [],
        createdAt: new Date().toISOString().split('T')[0]
      };

      // Add to mock data
      MOCK_FUNDRAISERS.unshift(newFundraiser);

      setIsLoading(false);
      navigate('/success');
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 md:py-10">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary-600 mb-6">
        <ArrowLeft size={16} className="mr-2" /> Back to Home
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-primary-50 px-8 py-6 border-b border-primary-100">
          <h1 className="text-2xl font-bold text-gray-900">Start a Fundraiser</h1>
          <p className="text-gray-600 text-sm mt-1">
            Tell your story and get support from your local community.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          
          {/* Section 1: Basics */}
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2">Basic Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="e.g., Help Fix the Community Playground"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Organizer Name</label>
                <input
                  type="text"
                  name="organizer"
                  required
                  placeholder="Your Full Name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  value={formData.organizer}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <select
                  name="category"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {Object.values(Category).map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin size={16} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="location"
                    required
                    placeholder="City, State"
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Goal & Story */}
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2">Goal & Story</h2>
            
            <div className="space-y-2">
               <label className="block text-sm font-medium text-gray-700">Target Amount</label>
               <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign size={16} className="text-gray-400" />
                  </div>
                  <input
                    type="number"
                    name="targetAmount"
                    required
                    min="1"
                    placeholder="0.00"
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    value={formData.targetAmount}
                    onChange={handleChange}
                  />
                </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">The Story</label>
              <div className="relative">
                <div className="absolute top-3 left-3 pointer-events-none">
                  <AlignLeft size={16} className="text-gray-400" />
                </div>
                <textarea
                  name="description"
                  required
                  placeholder="Describe why you are raising funds, how they will be used, and why this cause matters..."
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all min-h-[150px]"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
              <p className="text-xs text-gray-500 text-right">
                Be detailed and transparent to increase trust.
              </p>
            </div>
          </div>

          {/* Section 3: Visuals */}
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2">Cover Photo</h2>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Image URL</label>
              <div className="flex gap-2">
                 <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <ImageIcon size={16} className="text-gray-400" />
                    </div>
                    <input
                      type="url"
                      name="imageUrl"
                      placeholder="https://example.com/image.jpg"
                      className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      value={formData.imageUrl}
                      onChange={handleChange}
                    />
                 </div>
              </div>
              <p className="text-xs text-gray-500">
                Paste a direct link to an image. If left blank, a random image will be assigned.
              </p>
            </div>
            
            {formData.imageUrl && (
              <div className="mt-4 rounded-lg overflow-hidden h-48 border border-gray-200 bg-gray-50">
                <img 
                  src={formData.imageUrl} 
                  alt="Preview" 
                  className="w-full h-full object-cover"
                  onError={(e) => (e.currentTarget.style.display = 'none')} 
                />
              </div>
            )}
          </div>

          <div className="pt-4 flex items-center justify-end gap-4">
             <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-full hover:bg-gray-50 transition-colors"
             >
               Cancel
             </button>
             <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-2.5 bg-primary-600 text-white font-medium rounded-full hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20 flex items-center"
             >
               {isLoading ? (
                 <>
                   <Loader2 size={18} className="mr-2 animate-spin" /> Submitting...
                 </>
               ) : (
                 'Submit for Review'
               )}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StartFundraiser;