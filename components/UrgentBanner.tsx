
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, X, Bell, BellRing } from 'lucide-react';
import { Fundraiser } from '../types';

interface UrgentBannerProps {
  fundraiser: Fundraiser;
}

const UrgentBanner: React.FC<UrgentBannerProps> = ({ fundraiser }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (!('Notification' in window)) return;
    const result = await Notification.requestPermission();
    setPermission(result);
    if (result === 'granted') {
      new Notification('Alerts Enabled!', {
        body: 'You will now receive urgent fundraising alerts.',
        icon: '/logo192.png'
      });
    }
  };
  
  if (!isVisible) return null;

  const remaining = fundraiser.targetAmount - fundraiser.raisedAmount;
  // Assuming $1 donations
  const peopleNeeded = Math.ceil(remaining);

  return (
    <div className="fixed top-20 right-4 md:top-24 md:right-8 z-50 max-w-sm w-full animate-slide-in-right">
      <div className="bg-white rounded-lg shadow-2xl border-l-4 border-red-500 p-4 relative overflow-hidden">
        <button 
          onClick={() => setIsVisible(false)} 
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
        >
          <X size={16} />
        </button>
        
        <div className="flex items-start gap-3">
          <div className="bg-red-100 p-2 rounded-full text-red-600 animate-pulse">
            <AlertCircle size={20} />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-1">Urgent Alert</h4>
            <p className="text-gray-600 text-sm mb-3">
              <span className="font-semibold text-gray-900">{fundraiser.title}</span> needs immediate help.
            </p>
            <div className="bg-gray-50 p-2 rounded border border-gray-100 mb-3">
              <p className="text-xs text-gray-500">
                If you and <span className="font-bold text-red-600">{peopleNeeded} others</span> donate just <span className="font-bold text-green-600">$1</span> right now, this problem is solved.
              </p>
            </div>
            
            <div className="flex gap-2">
              <Link 
                to={`/fundraiser/${fundraiser.id}`}
                onClick={() => setIsVisible(false)}
                className="flex-1 bg-red-600 text-white text-center text-sm font-bold py-2 rounded hover:bg-red-700 transition-colors"
              >
                Donate $1 Now
              </Link>
              
              {permission === 'default' && (
                <button 
                  onClick={requestPermission}
                  className="px-3 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors flex items-center justify-center"
                  title="Enable Phone Notifications"
                >
                  <BellRing size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default UrgentBanner;
