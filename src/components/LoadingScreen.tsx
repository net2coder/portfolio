
import React from 'react';
import { cn } from '@/lib/utils';

interface LoadingScreenProps {
  isLoading: boolean;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ isLoading }) => {
  return (
    <div 
      className={cn(
        "fixed inset-0 bg-portfolio-background flex flex-col items-center justify-center z-50 transition-opacity duration-500",
        isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div className="flex items-center justify-center">
        <div className="relative">
          {/* Main circle */}
          <div className="w-16 h-16 border-4 border-portfolio-primary rounded-full opacity-30 animate-ping absolute"></div>
          
          {/* Inner circle with logo */}
          <div className="w-16 h-16 flex items-center justify-center">
            <span className="text-portfolio-primary font-mono text-xl font-bold animate-pulse">
              {`{ }`}
            </span>
          </div>
        </div>
      </div>
      
      <p className="text-portfolio-primary font-mono mt-4 animate-pulse">
        Loading...
      </p>
    </div>
  );
};

export default LoadingScreen;
