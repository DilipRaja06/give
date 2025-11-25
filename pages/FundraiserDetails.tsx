
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_FUNDRAISERS } from '../constants';
import ProgressBar from '../components/ProgressBar';
import LiveDonationTicker from '../components/LiveDonationTicker';
import { MapPin, Share2, ShieldCheck, Heart, Sparkles, CheckCircle2, User, MessageCircle, Users, AlertTriangle, Zap, EyeOff } from 'lucide-react';
import { analyzeFundraiserImpact } from '../services/geminiService';
import { Fundraiser, Donation } from '../types';

const FundraiserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [fundraiser, setFundraiser] = useState<Fundraiser | null>(null);
  const [activeTab, setActiveTab] = useState<'story' | 'updates' | 'ai' | 'supporters'>('story');
  const [donationAmount, setDonationAmount] = useState<number | ''>('');
  const [donorName, setDonorName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [donationMessage, setDonationMessage] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [donated, setDonated] = useState(false);
  const [lastUserDonation, setLastUserDonation] = useState<Donation | null>(null);

  useEffect(() => {
    const found = MOCK_FUNDRAISERS.find(f => f.id === id);
    if (found) {
      setFundraiser(found);
      // If it's urgent, default to $1 donation selection
      if (found.isUrgent) {
        setDonationAmount(1);
      }
    }
  }, [id]);

  const handleAiAnalysis = async () => {
    if (!fundraiser) return;
    setActiveTab('ai');
    if (aiAnalysis) return; // Already loaded

    setIsLoadingAi(true);
    const result = await analyzeFundraiserImpact(fundraiser);
    setAiAnalysis(result);
    setIsLoadingAi(false);
  };

  const handleDonate = () => {
    if (!fundraiser) return;
    const amount = Number(donationAmount);
    if (!amount || amount <= 0) return;

    const newDonation: Donation = {
      id: Date.now().toString(),
      fundraiserId: fundraiser.id,
      amount: amount,
      donorName: donorName.trim() || 'Guest',
      isAnonymous: isAnonymous,
      message: donationMessage.trim(),
      timestamp: new Date().toISOString()
    };

    // Mock API call and state update
    setTimeout(() => {
      setFundraiser(prev => {
        if (!prev) return null;
        return {
          ...prev,
          raisedAmount: prev.raisedAmount + amount,
          donorCount: prev.donorCount + 1,
          recentDonations: [newDonation, ...prev.recentDonations]
        };
      });
      setDonated(true);
      setLastUserDonation(newDonation); // Trigger Ticker
      setDonationAmount('');
      setDonorName('');
      setDonationMessage('');
      setIsAnonymous(false);
      
      // Switch to supporters tab to show the new comment if one was added
      if (newDonation.message) {
        setActiveTab('supporters');
      }
    }, 800);
  };

  const resetDonationForm = () => {
    setDonated(false);
    if (fundraiser?.isUrgent) {
        setDonationAmount(1);
    }
  };

  if (!fundraiser) {
    return <div className="p-10 text-center">Fundraiser not found</div>;
  }

  // Calculations for Urgent Logic
  const remainingAmount = Math.max(0, fundraiser.targetAmount - fundraiser.raisedAmount);
  const peopleNeededForOneDollar = Math.ceil(remainingAmount);

  return (
    <div className="pb-24 md:pb-10">
      {/* Live Ticker for All Fundraisers */}
      <LiveDonationTicker fundraiserId={fundraiser.id} newDonation={lastUserDonation} />

      {/* Mobile Header Image */}
      <div className="md:hidden w-full h-64 relative">
        <img src={fundraiser.imageUrl} alt={fundraiser.title} className="w-full h-full object-cover" />
        <Link to="/" className="absolute top-4 left-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </Link>
        {fundraiser.isUrgent && (
           <div className="absolute bottom-4 right-4 bg-red-600 text-white px-3 py-1.5 rounded-full text-xs font-bold animate-pulse flex items-center">
             <AlertTriangle size={14} className="mr-1" /> URGENT
           </div>
        )}
      </div>

      <div className="max-w-5xl mx-auto px-4 md:pt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column (Content) */}
        <div className="md:col-span-2 space-y-6">
          {/* Desktop Image */}
          <div className="hidden md:block rounded-2xl overflow-hidden shadow-sm h-80 relative">
            <img src={fundraiser.imageUrl} alt={fundraiser.title} className="w-full h-full object-cover" />
            {fundraiser.isUrgent && (
                <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse flex items-center shadow-lg">
                    <AlertTriangle size={16} className="mr-2" /> URGENT CAUSE
                </div>
            )}
          </div>

          {/* Title & Meta */}
          <div>
             <div className="flex items-center gap-2 text-primary-700 text-sm font-medium mb-2">
                <span className="bg-primary-50 px-2 py-1 rounded">{fundraiser.category}</span>
                {fundraiser.status === 'Verified' && (
                  <span className="flex items-center gap-1 text-blue-600">
                    <ShieldCheck size={16} /> Verified
                  </span>
                )}
             </div>
             <h1 className="text-3xl font-bold text-gray-900 mb-2">{fundraiser.title}</h1>
             <div className="flex items-center text-gray-500 text-sm">
                <MapPin size={16} className="mr-1" /> {fundraiser.location}
                <span className="mx-2">•</span>
                <span>Organized by <span className="text-gray-900 font-medium">{fundraiser.organizer}</span></span>
             </div>
          </div>

          {/* Urgent Callout Box */}
          {fundraiser.isUrgent && (
             <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-2xl p-6 relative overflow-hidden">
                <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
                   <div className="bg-white p-4 rounded-full shadow-md text-center min-w-[100px]">
                      <div className="text-3xl font-bold text-red-600">{peopleNeededForOneDollar}</div>
                      <div className="text-[10px] uppercase font-bold text-gray-500">People Needed</div>
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center">
                         <Zap size={20} className="text-yellow-500 mr-2 fill-current" />
                         The Power of One Dollar
                      </h3>
                      <p className="text-gray-700">
                         We only need <strong>{peopleNeededForOneDollar} more people</strong> to donate just <strong>$1</strong>. 
                         If everyone viewing this page gives a single dollar, we can solve this problem immediately.
                      </p>
                   </div>
                </div>
             </div>
          )}

          {/* Tabs */}
          <div className="border-b border-gray-200 flex space-x-6 overflow-x-auto no-scrollbar">
            <button 
              onClick={() => setActiveTab('story')} 
              className={`pb-3 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'story' ? 'text-primary-600' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Story
              {activeTab === 'story' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"></div>}
            </button>
            <button 
              onClick={() => setActiveTab('updates')} 
              className={`pb-3 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'updates' ? 'text-primary-600' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Updates <span className="ml-1 bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full text-xs">{fundraiser.updates.length}</span>
              {activeTab === 'updates' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"></div>}
            </button>
            <button 
              onClick={() => setActiveTab('supporters')} 
              className={`pb-3 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === 'supporters' ? 'text-primary-600' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Supporters <span className="ml-1 bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full text-xs">{fundraiser.recentDonations.length}</span>
              {activeTab === 'supporters' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"></div>}
            </button>
            <button 
              onClick={handleAiAnalysis} 
              className={`pb-3 text-sm font-medium transition-colors relative whitespace-nowrap flex items-center ${activeTab === 'ai' ? 'text-violet-600' : 'text-gray-500 hover:text-violet-600'}`}
            >
              <Sparkles size={16} className="mr-1" /> AI Insights
              {activeTab === 'ai' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-600"></div>}
            </button>
          </div>

          {/* Content Area */}
          <div className="min-h-[200px]">
            {activeTab === 'story' && (
              <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed">
                {fundraiser.description}
              </div>
            )}

            {activeTab === 'updates' && (
               <div className="space-y-6">
                 {fundraiser.updates.length > 0 ? (
                   fundraiser.updates.map(update => (
                     <div key={update.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                       <div className="text-sm text-gray-400 mb-2">{update.date}</div>
                       <p className="text-gray-700 mb-3">{update.content}</p>
                       {update.imageUrl && (
                         <img src={update.imageUrl} alt="Update" className="rounded-lg w-full max-h-60 object-cover" />
                       )}
                     </div>
                   ))
                 ) : (
                   <div className="text-center py-10 bg-gray-50 rounded-xl text-gray-500">
                     No updates yet. Donate to help them reach a milestone!
                   </div>
                 )}
               </div>
            )}

            {activeTab === 'supporters' && (
              <div className="space-y-4">
                {fundraiser.recentDonations.length > 0 ? (
                  fundraiser.recentDonations.map(donation => (
                    <div key={donation.id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex gap-4">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${donation.isAnonymous ? 'bg-gray-200 text-gray-500' : 'bg-primary-100 text-primary-700'}`}>
                        {donation.isAnonymous ? <EyeOff size={20} /> : <User size={20} />}
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-semibold text-gray-900">
                              {donation.isAnonymous ? 'Anonymous' : donation.donorName}
                            </span>
                            <span className="mx-2 text-gray-300">•</span>
                            <span className="text-primary-600 font-medium">${donation.amount}</span>
                          </div>
                          <span className="text-xs text-gray-400">
                            {new Date(donation.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        {donation.message && (
                          <div className="mt-2 bg-gray-50 p-3 rounded-lg text-gray-700 text-sm italic flex gap-2">
                            <MessageCircle size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                            {donation.message}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                    <Users size={40} className="mx-auto text-gray-300 mb-2" />
                    <p className="text-gray-500 font-medium">Be the first to support this cause!</p>
                    <p className="text-sm text-gray-400 mt-1">Your donation will appear here.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="bg-violet-50 border border-violet-100 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 text-violet-600">
                  <Sparkles size={100} />
                </div>
                <h3 className="font-bold text-violet-900 flex items-center mb-4">
                  <Sparkles size={18} className="mr-2" /> AI Impact Analysis
                </h3>
                
                {isLoadingAi ? (
                   <div className="flex flex-col items-center justify-center py-8 space-y-3">
                     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-600"></div>
                     <p className="text-sm text-violet-700 animate-pulse">Consulting Gemini regarding this cause...</p>
                   </div>
                ) : (
                  <div className="text-violet-900/80 text-sm leading-relaxed whitespace-pre-line">
                    {aiAnalysis}
                  </div>
                )}
                <div className="mt-4 text-xs text-violet-400">
                  Powered by Google Gemini. Analysis is automated based on provided details.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (Sticky Donation) */}
        <div className="md:col-span-1">
           <div className="sticky top-24 space-y-4">
             <div className={`p-6 rounded-2xl shadow-lg border ${fundraiser.isUrgent ? 'bg-white border-red-100 ring-4 ring-red-50' : 'bg-white border-gray-100'}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  ${fundraiser.raisedAmount.toLocaleString()} <span className="text-sm font-normal text-gray-500">raised of ${fundraiser.targetAmount.toLocaleString()}</span>
                </h2>
                
                <div className="mb-6">
                  <ProgressBar current={fundraiser.raisedAmount} target={fundraiser.targetAmount} showText={false} />
                  <div className="text-sm text-gray-500 mt-2">{fundraiser.donorCount} people donated</div>
                </div>

                {donated ? (
                   <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center animate-fade-in">
                     <CheckCircle2 size={48} className="mx-auto text-green-600 mb-2" />
                     <h3 className="font-bold text-green-800 mb-1">Thank You!</h3>
                     <p className="text-green-700 text-sm">Your donation makes a real difference.</p>
                     <button onClick={resetDonationForm} className="text-xs text-green-600 underline mt-4 hover:text-green-800">
                       Make another donation
                     </button>
                   </div>
                ) : (
                  <div className="space-y-3">
                    {/* Quick Select - Modified for Urgent */}
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 5, 20].map(amt => (
                        <button 
                          key={amt}
                          onClick={() => setDonationAmount(amt)}
                          className={`border rounded-lg py-2 font-medium transition-all flex items-center justify-center relative ${
                            donationAmount === amt 
                              ? 'border-primary-600 bg-primary-50 text-primary-700 ring-1 ring-primary-600' 
                              : 'border-gray-200 hover:border-primary-500 hover:bg-primary-50 text-gray-700'
                          }`}
                        >
                          ${amt}
                          {amt === 1 && fundraiser.isUrgent && (
                             <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] px-1.5 rounded-full animate-bounce">
                               HOT
                             </span>
                          )}
                        </button>
                      ))}
                    </div>
                    
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                      <input 
                        type="number" 
                        placeholder="Enter custom amount" 
                        className="w-full border border-gray-300 rounded-lg pl-7 pr-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow"
                        value={donationAmount}
                        onChange={(e) => setDonationAmount(Number(e.target.value))}
                      />
                    </div>

                    <div className="space-y-2 pt-2 border-t border-gray-100">
                       <input 
                        type="text"
                        placeholder="Your Name (Optional)"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow disabled:bg-gray-100 disabled:text-gray-400"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        disabled={isAnonymous}
                      />
                      
                      <div className="flex items-center gap-2 px-1">
                        <input
                            type="checkbox"
                            id="anonymous-donation"
                            checked={isAnonymous}
                            onChange={(e) => setIsAnonymous(e.target.checked)}
                            className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <label htmlFor="anonymous-donation" className="text-xs text-gray-600 cursor-pointer select-none">
                            Don't display my name publicly
                        </label>
                      </div>

                      <textarea 
                        placeholder="Leave a message of support (Optional)"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow resize-none h-20"
                        value={donationMessage}
                        onChange={(e) => setDonationMessage(e.target.value)}
                      />
                    </div>

                    <button 
                      className={`w-full font-bold py-3.5 rounded-xl transition-all shadow-lg flex justify-center items-center relative overflow-hidden ${
                        donationAmount && Number(donationAmount) > 0
                          ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-primary-600/20 cursor-pointer'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                      }`}
                      onClick={handleDonate}
                      disabled={!donationAmount || Number(donationAmount) <= 0}
                    >
                      <Heart size={18} className="mr-2 fill-current" /> 
                      {fundraiser.isUrgent && donationAmount === 1 ? "Join the Crowd - Donate $1" : "Donate Now"}
                    </button>
                  </div>
                )}
                
                <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-center text-gray-500 text-sm cursor-pointer hover:text-gray-800">
                   <Share2 size={16} className="mr-2" /> Share this cause
                </div>
             </div>

             {/* Organizer Box */}
             <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-center gap-3">
               <div className="bg-gray-100 p-2 rounded-full text-gray-500">
                  <User size={20} />
               </div>
               <div className="flex-grow">
                 <div className="text-sm font-bold text-gray-900">Organizer</div>
                 <div className="text-sm text-gray-600">{fundraiser.organizer}</div>
               </div>
               <button className="text-xs border border-gray-300 px-3 py-1 rounded-full hover:bg-gray-50">Contact</button>
             </div>
             
             <div className="bg-blue-50 p-4 rounded-xl text-xs text-blue-800 flex gap-2 items-start">
               <ShieldCheck size={16} className="flex-shrink-0 mt-0.5" />
               <p>GiveLocal Guarantee: Verified funds go directly to the stated beneficiary. Fraud protection included.</p>
             </div>

           </div>
        </div>

      </div>
    </div>
  );
};

export default FundraiserDetails;
