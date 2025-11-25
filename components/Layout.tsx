
import React, { useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Compass, ShieldCheck, PlusCircle, User } from 'lucide-react';
import { MOCK_USER, MOCK_FUNDRAISERS } from '../constants';
import UrgentBanner from './UrgentBanner';

const Layout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path ? 'text-primary-600' : 'text-gray-400';

  // Find an urgent fundraiser to simulate notification
  const urgentFundraiser = MOCK_FUNDRAISERS.find(f => f.isUrgent && f.raisedAmount < f.targetAmount);
  
  // Only show banner if we aren't already on that page
  const showBanner = urgentFundraiser && !location.pathname.includes(urgentFundraiser.id);

  // Handle System Notification Logic
  useEffect(() => {
    if (urgentFundraiser && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        const storageKey = `notified-${urgentFundraiser.id}`;
        const hasNotified = sessionStorage.getItem(storageKey);

        if (!hasNotified) {
          const remainingPeople = Math.ceil(urgentFundraiser.targetAmount - urgentFundraiser.raisedAmount);
          
          const notification = new Notification(`🚨 Urgent: ${urgentFundraiser.title}`, {
            body: `We need ${remainingPeople} more people to donate $1 right now! Click to help.`,
            icon: urgentFundraiser.imageUrl,
            tag: urgentFundraiser.id,
            requireInteraction: true
          });

          notification.onclick = () => {
            window.focus();
            notification.close();
            navigate(`/fundraiser/${urgentFundraiser.id}`);
          };

          sessionStorage.setItem(storageKey, 'true');
        }
      }
    }
  }, [urgentFundraiser, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 pb-20 md:pb-0">
      {/* Desktop Header */}
      <header className="hidden md:block bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-primary-600 text-white p-1.5 rounded-lg">
              <ShieldCheck size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">GiveLocal</span>
          </Link>
          
          <nav className="flex items-center space-x-8">
            <Link to="/" className={`font-medium hover:text-primary-600 ${isActive('/')}`}>Home</Link>
            <Link to="/explore" className={`font-medium hover:text-primary-600 ${isActive('/explore')}`}>Explore</Link>
            <Link to="/admin" className={`font-medium hover:text-primary-600 ${isActive('/admin')}`}>Admin</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link to="/start" className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-full font-medium text-sm transition-colors">
              Start a Fundraiser
            </Link>
            <Link to="/profile" className="flex items-center space-x-2 pl-4 border-l border-gray-200">
              <div className="text-right hidden lg:block">
                <div className="text-sm font-medium text-gray-900">{MOCK_USER.name}</div>
                <div className="text-xs text-gray-500">Donor Level 1</div>
              </div>
              <img src={MOCK_USER.avatarUrl} alt="Profile" className="w-8 h-8 rounded-full object-cover border border-gray-200" />
            </Link>
          </div>
        </div>
      </header>

      {/* Urgent Notification Simulation */}
      {showBanner && <UrgentBanner fundraiser={urgentFundraiser} />}

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe">
        <div className="flex justify-around items-center h-16">
          <Link to="/" className={`flex flex-col items-center space-y-1 ${isActive('/')}`}>
            <Home size={24} />
            <span className="text-[10px]">Home</span>
          </Link>
          <Link to="/explore" className={`flex flex-col items-center space-y-1 ${isActive('/explore')}`}>
            <Compass size={24} />
            <span className="text-[10px]">Explore</span>
          </Link>
          <div className="relative -top-5">
            <Link to="/start" className="bg-primary-600 text-white p-3 rounded-full shadow-lg shadow-primary-200 block">
              <PlusCircle size={28} />
            </Link>
          </div>
          <Link to="/admin" className={`flex flex-col items-center space-y-1 ${isActive('/admin')}`}>
            <ShieldCheck size={24} />
            <span className="text-[10px]">Admin</span>
          </Link>
          <Link to="/profile" className={`flex flex-col items-center space-y-1 ${isActive('/profile')}`}>
            <User size={24} />
            <span className="text-[10px]">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Layout;
