
import React, { useState, useRef } from 'react';
import { MOCK_USER, MOCK_FUNDRAISERS } from '../constants';
import { User, PaymentMethod } from '../types';
import { Camera, Edit2, Save, CreditCard, Trash2, Plus, Activity, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile: React.FC = () => {
  const [user, setUser] = useState<User>(MOCK_USER);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'payment' | 'impact'>('details');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Payment State
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCard, setNewCard] = useState({ number: '', expiry: '', cvv: '' });

  // Handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setUser(prev => ({ ...prev, avatarUrl: imageUrl }));
    }
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    const card: PaymentMethod = {
      id: Date.now().toString(),
      type: 'Visa', // Mock detection
      last4: newCard.number.slice(-4),
      expiry: newCard.expiry,
      isDefault: false
    };
    setUser(prev => ({ ...prev, paymentMethods: [...prev.paymentMethods, card] }));
    setShowAddCard(false);
    setNewCard({ number: '', expiry: '', cvv: '' });
  };

  const handleDeleteCard = (id: string) => {
    setUser(prev => ({ ...prev, paymentMethods: prev.paymentMethods.filter(pm => pm.id !== id) }));
  };

  // Mock Impact Data logic: Find fundraisers where user "donated" (simulated)
  // In a real app, we'd query backend donations by userId. 
  // Here we just grab a few MOCK_FUNDRAISERS to simulate the list.
  const myFundraisers = MOCK_FUNDRAISERS.slice(0, 2); 

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8 flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="relative group">
          <img 
            src={user.avatarUrl} 
            alt={user.name} 
            className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white shadow-lg"
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-0 right-0 bg-primary-600 text-white p-2 rounded-full shadow-md hover:bg-primary-700 transition-colors"
            title="Update Profile Picture"
          >
            <Camera size={16} />
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleImageUpload}
          />
        </div>
        
        <div className="text-center md:text-left flex-grow">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{user.name}</h1>
          <div className="flex items-center justify-center md:justify-start text-gray-500 text-sm mt-1 mb-3">
            <MapPin size={14} className="mr-1" /> {user.location}
          </div>
          <p className="text-gray-600 max-w-lg">{user.bio}</p>
        </div>

        <div className="bg-primary-50 rounded-xl p-4 text-center min-w-[150px]">
           <div className="text-2xl font-bold text-primary-700">$120</div>
           <div className="text-xs text-primary-600 uppercase font-bold tracking-wider">Total Impact</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-8 overflow-x-auto no-scrollbar">
        <button 
          onClick={() => setActiveTab('details')}
          className={`px-6 py-3 font-medium text-sm whitespace-nowrap transition-colors border-b-2 ${activeTab === 'details' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          Personal Details
        </button>
        <button 
          onClick={() => setActiveTab('payment')}
          className={`px-6 py-3 font-medium text-sm whitespace-nowrap transition-colors border-b-2 ${activeTab === 'payment' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          Payment Methods
        </button>
        <button 
          onClick={() => setActiveTab('impact')}
          className={`px-6 py-3 font-medium text-sm whitespace-nowrap transition-colors border-b-2 ${activeTab === 'impact' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          My Impact & Updates
        </button>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        
        {/* Personal Details Tab */}
        {activeTab === 'details' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${isEditing ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {isEditing ? <><Save size={16} /> Save Changes</> : <><Edit2 size={16} /> Edit Profile</>}
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    disabled={!isEditing}
                    value={user.name}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 disabled:bg-gray-50 disabled:text-gray-500 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    disabled={!isEditing}
                    value={user.email}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 disabled:bg-gray-50 disabled:text-gray-500 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                  <input 
                    type="text" 
                    name="phone"
                    disabled={!isEditing}
                    value={user.phone}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 disabled:bg-gray-50 disabled:text-gray-500 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <input 
                    type="text" 
                    name="location"
                    disabled={!isEditing}
                    value={user.location}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 disabled:bg-gray-50 disabled:text-gray-500 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Bio</label>
                <textarea 
                  name="bio"
                  rows={4}
                  disabled={!isEditing}
                  value={user.bio}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 disabled:bg-gray-50 disabled:text-gray-500 focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Payment Methods Tab */}
        {activeTab === 'payment' && (
          <div className="max-w-2xl space-y-6">
             <div className="bg-blue-50 p-4 rounded-xl flex items-start gap-3 text-sm text-blue-800 mb-4">
               <Activity size={18} className="flex-shrink-0 mt-0.5" />
               <p>
                 <strong>Why add a payment method?</strong> Keeping a card on file allows for instant 1-click micro-donations, helping you support urgent causes in seconds.
               </p>
             </div>

             <div className="grid gap-4">
               {user.paymentMethods.map(pm => (
                 <div key={pm.id} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between group hover:shadow-sm transition-shadow">
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center text-gray-600 font-bold text-xs">
                       {pm.type}
                     </div>
                     <div>
                       <div className="font-medium text-gray-900">•••• •••• •••• {pm.last4}</div>
                       <div className="text-xs text-gray-500">Expires {pm.expiry}</div>
                     </div>
                     {pm.isDefault && (
                       <span className="bg-primary-50 text-primary-700 text-[10px] font-bold px-2 py-1 rounded uppercase">Default</span>
                     )}
                   </div>
                   <button 
                     onClick={() => handleDeleteCard(pm.id)}
                     className="text-gray-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors"
                   >
                     <Trash2 size={18} />
                   </button>
                 </div>
               ))}
             </div>

             {showAddCard ? (
               <form onSubmit={handleAddCard} className="bg-gray-50 border border-gray-200 rounded-xl p-6 animate-fade-in">
                  <h3 className="font-bold text-gray-900 mb-4">Add New Card</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Card Number</label>
                      <input 
                        type="text" 
                        required
                        placeholder="0000 0000 0000 0000"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        value={newCard.number}
                        onChange={e => setNewCard({...newCard, number: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Expiry (MM/YY)</label>
                        <input 
                          type="text" 
                          required
                          placeholder="MM/YY"
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          value={newCard.expiry}
                          onChange={e => setNewCard({...newCard, expiry: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">CVV</label>
                        <input 
                          type="text" 
                          required
                          placeholder="123"
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          value={newCard.cvv}
                          onChange={e => setNewCard({...newCard, cvv: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700">Save Card</button>
                      <button type="button" onClick={() => setShowAddCard(false)} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">Cancel</button>
                    </div>
                  </div>
               </form>
             ) : (
               <button 
                 onClick={() => setShowAddCard(true)}
                 className="w-full py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 font-medium hover:border-primary-500 hover:text-primary-600 hover:bg-primary-50 transition-all flex items-center justify-center gap-2"
               >
                 <Plus size={20} /> Add Payment Method
               </button>
             )}
          </div>
        )}

        {/* Impact Tab */}
        {activeTab === 'impact' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <h3 className="font-bold text-gray-900 text-lg">Your Donation Updates</h3>
              <p className="text-sm text-gray-500 -mt-4 mb-4">See how your contributions are creating change.</p>
              
              {myFundraisers.map(fundraiser => (
                <div key={fundraiser.id} className="relative pl-8 pb-8 border-l-2 border-primary-100 last:pb-0">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-500 border-2 border-white shadow-sm"></div>
                  
                  <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                    <div className="flex items-start justify-between mb-3">
                       <div>
                         <Link to={`/fundraiser/${fundraiser.id}`} className="font-bold text-gray-900 hover:text-primary-600 hover:underline">
                           {fundraiser.title}
                         </Link>
                         <div className="text-xs text-gray-500 mt-0.5">You donated $50</div>
                       </div>
                       <span className="bg-green-50 text-green-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                         Active
                       </span>
                    </div>

                    {/* Updates */}
                    {fundraiser.updates.length > 0 ? (
                      <div className="space-y-3 bg-gray-50 rounded-lg p-3">
                        {fundraiser.updates.map(update => (
                          <div key={update.id} className="flex gap-3">
                            <Clock size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <div className="text-xs text-gray-500 mb-1 font-medium">{update.date}</div>
                              <p className="text-sm text-gray-700">{update.content}</p>
                              {update.imageUrl && (
                                <img src={update.imageUrl} alt="Update" className="mt-2 rounded-lg w-full h-32 object-cover" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-sm text-gray-500 italic bg-gray-50 p-3 rounded-lg">
                        No updates posted by organizer yet. We'll notify you when they do!
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-primary-600 rounded-2xl p-6 text-white h-fit">
               <Activity size={32} className="mb-4 opacity-80" />
               <h3 className="text-xl font-bold mb-2">Impact Summary</h3>
               <p className="text-primary-100 text-sm mb-6">Your contributions have helped 2 local families and supported 1 community project.</p>
               
               <div className="space-y-4">
                 <div>
                   <div className="text-3xl font-bold">3</div>
                   <div className="text-sm text-primary-200">Causes Supported</div>
                 </div>
                 <div>
                   <div className="text-3xl font-bold">$120</div>
                   <div className="text-sm text-primary-200">Total Donated</div>
                 </div>
               </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;
