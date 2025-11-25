import React from 'react';
import { Fundraiser } from '../types';
import ProgressBar from './ProgressBar';
import { MapPin, BadgeCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FundraiserCardProps {
  fundraiser: Fundraiser;
}

const FundraiserCard: React.FC<FundraiserCardProps> = ({ fundraiser }) => {
  return (
    <Link to={`/fundraiser/${fundraiser.id}`} className="block group">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 h-full flex flex-col">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={fundraiser.imageUrl} 
            alt={fundraiser.title} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-gray-700 uppercase tracking-wider">
            {fundraiser.category}
          </div>
          {fundraiser.status === 'Verified' && (
            <div className="absolute top-2 right-2 bg-blue-500 text-white p-1 rounded-full" title="Verified by GiveLocal">
              <BadgeCheck size={16} />
            </div>
          )}
        </div>
        
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-bold text-lg text-gray-900 mb-1 leading-tight line-clamp-2 group-hover:text-primary-600 transition-colors">
            {fundraiser.title}
          </h3>
          
          <div className="flex items-center text-gray-500 text-xs mb-3">
            <MapPin size={12} className="mr-1" />
            <span className="mr-3">{fundraiser.location}</span>
            <Users size={12} className="mr-1" />
            <span>{fundraiser.donorCount} donors</span>
          </div>

          <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-grow">
            {fundraiser.description}
          </p>

          <div className="mt-auto">
            <ProgressBar current={fundraiser.raisedAmount} target={fundraiser.targetAmount} />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default FundraiserCard;