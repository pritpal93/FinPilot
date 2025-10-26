import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="FinPilot Logo"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#2DD4BF' }} /> 
          <stop offset="100%" style={{ stopColor: '#22D3EE' }} /> 
        </linearGradient>
      </defs>
      <path
        d="M12 2L4.00001 10.25L4 16.75L12 22L20 16.75L20 10.25L12 2Z"
        stroke="url(#logoGradient)"
        strokeWidth="1.5"
      />
       <path
        d="M12 11.5L16.5 14.25L12 17L7.5 14.25L12 11.5Z"
        fill="url(#logoGradient)"
      />
    </svg>
  );
};

export default Logo;
