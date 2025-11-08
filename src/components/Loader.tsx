import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-8">
          {/* Animated circle */}
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-black rounded-full animate-spin-slow" style={{ borderTopColor: 'transparent' }}></div>
          
          {/* Letter P in the center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-black animate-pulse">P</span>
          </div>
        </div>
        
        {/* Loading text */}
        <div className="text-black text-lg font-medium">
          <span className="inline-block animate-bounce">Loading</span>
          <span className="inline-block animate-bounce" style={{ animationDelay: '0.1s' }}>.</span>
          <span className="inline-block animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
          <span className="inline-block animate-bounce" style={{ animationDelay: '0.3s' }}>.</span>
        </div>
      </div>
    </div>
  );
};

export default Loader;