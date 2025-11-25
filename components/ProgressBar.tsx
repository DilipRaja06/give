import React from 'react';

interface ProgressBarProps {
  current: number;
  target: number;
  showText?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, target, showText = true }) => {
  const percentage = Math.min(100, Math.max(0, (current / target) * 100));

  return (
    <div className="w-full">
      <div className="flex justify-between mb-1 text-sm font-medium">
        {showText && (
          <>
            <span className="text-primary-700">${current.toLocaleString()} raised</span>
            <span className="text-gray-500">of ${target.toLocaleString()}</span>
          </>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className="bg-primary-600 h-2.5 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      {showText && (
        <div className="text-xs text-gray-400 mt-1 text-right">{Math.round(percentage)}% funded</div>
      )}
    </div>
  );
};

export default ProgressBar;