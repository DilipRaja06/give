
import React, { useState, useEffect } from 'react';
import { Heart, User, EyeOff } from 'lucide-react';
import { Donation } from '../types';

const FAKE_NAMES = ['Sam', 'Jordan', 'Taylor', 'Casey', 'Riley', 'Alex', 'Jamie', 'Drew', 'Skyler', 'Cameron'];

interface LiveDonationTickerProps {
  fundraiserId: string;
  newDonation?: Donation | null;
}

interface Notification {
  id: number;
  name: string;
  amount: number;
  avatarUrl?: string;
  isUser?: boolean;
  isAnonymous?: boolean;
}

const LiveDonationTicker: React.FC<LiveDonationTickerProps> = ({ fundraiserId, newDonation }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Handle Real User Donation
  useEffect(() => {
    if (newDonation) {
      const displayName = newDonation.isAnonymous 
        ? 'Anonymous' 
        : (newDonation.donorName === 'Anonymous' ? 'Someone' : newDonation.donorName);

      const userNotif: Notification = {
        id: Date.now(),
        name: displayName,
        amount: newDonation.amount,
        isUser: true,
        isAnonymous: newDonation.isAnonymous
      };
      setNotifications(prev => [...prev.slice(-2), userNotif]);
      
      // Auto remove
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== userNotif.id));
      }, 5000);
    }
  }, [newDonation]);

  // Handle Simulated Donations
  useEffect(() => {
    // Simulate a new donation every 3-8 seconds
    const interval = setInterval(() => {
      const isAnonymous = Math.random() > 0.7;
      const randomName = FAKE_NAMES[Math.floor(Math.random() * FAKE_NAMES.length)];
      
      const simNotif: Notification = {
        id: Date.now(),
        name: isAnonymous ? 'Anonymous' : randomName,
        amount: 1, // Mostly $1 donations
        avatarUrl: isAnonymous ? undefined : `https://i.pravatar.cc/150?u=${randomName}`,
        isAnonymous: isAnonymous
      };

      setNotifications(prev => [...prev.slice(-2), simNotif]); // Keep max 3

      // Auto remove after 4 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== simNotif.id));
      }, 4000);

    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-24 left-4 md:bottom-8 md:left-8 z-40 flex flex-col gap-3 pointer-events-none w-64 md:w-80">
      {notifications.map((n) => (
        <div 
          key={n.id}
          className={`animate-slide-up backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 border transition-all transform ${
            n.isUser 
              ? 'bg-primary-900/90 border-primary-500 ring-2 ring-primary-400 scale-105' 
              : 'bg-gray-900/80 border-gray-700/50 text-white'
          }`}
        >
          <div className={`p-1 rounded-full flex-shrink-0 ${n.isUser ? 'bg-primary-500' : 'bg-gray-700'}`}>
            {n.isAnonymous ? (
              <div className="w-8 h-8 rounded-full flex items-center justify-center">
                 <EyeOff size={16} className="text-gray-300" />
              </div>
            ) : n.avatarUrl ? (
              <img src={n.avatarUrl} alt="" className="w-8 h-8 rounded-full object-cover border border-white/20" />
            ) : (
              <div className="w-8 h-8 rounded-full flex items-center justify-center">
                 {n.isUser ? <Heart size={16} fill="white" className="text-white" /> : <User size={16} className="text-gray-300" />}
              </div>
            )}
          </div>
          
          <div className="flex-grow min-w-0">
            <div className={`text-xs font-medium truncate ${n.isUser ? 'text-primary-200' : 'text-gray-400'}`}>
              {n.isUser ? 'Just now' : 'Recent donation'}
            </div>
            <div className="text-sm truncate text-white">
              <span className={`font-bold ${n.isUser ? 'text-white' : 'text-green-400'}`}>${n.amount}</span> from <span className="font-bold">{n.name}</span>
            </div>
          </div>
        </div>
      ))}
      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-slide-up {
          animation: slide-up 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};

export default LiveDonationTicker;
