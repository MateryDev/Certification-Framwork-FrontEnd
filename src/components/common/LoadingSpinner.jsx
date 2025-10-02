import React from 'react';

const LoadingSpinner = ({ size = 'md', fullScreen = false }) => {
  const sizeClasses = {
    xs: 'loading-xs',
    sm: 'loading-sm',
    md: 'loading-md',
    lg: 'loading-lg',
  };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-base-100 bg-opacity-50 z-50">
        <div className={`loading loading-spinner text-primary ${sizeClasses[size]}`}></div>
      </div>
    );
  }

  return (
    <div className="flex justify-center p-4">
      <div className={`loading loading-spinner text-primary ${sizeClasses[size]}`}></div>
    </div>
  );
};

export default LoadingSpinner;
