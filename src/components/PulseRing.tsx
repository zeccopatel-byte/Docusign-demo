import React, { useState } from 'react';

export function PulseRing({ 
  text, 
  placement = 'right',
  className = ''
}: { 
  text: React.ReactNode;
  placement?: 'right' | 'left' | 'bottom';
  className?: string;
}) {
  const [show, setShow] = useState(true);

  if (!show) return null;

  return (
    <div className={`relative inline-flex items-center justify-center z-50 ${className}`}>
      <div className="relative w-7 h-7 flex items-center justify-center cursor-pointer" onClick={() => setShow(false)}>
        <div className="absolute inset-0 border-[3.5px] border-[#4C00FF] rounded-full"></div>
        <div className="absolute inset-0 border-[3.5px] border-[#4C00FF] rounded-full animate-ping opacity-60"></div>
      </div>
      
      <div className={`absolute ${
        placement === 'right' ? 'left-full ml-4 top-1/2 -translate-y-1/2' : 
        placement === 'left' ? 'right-full mr-4 top-1/2 -translate-y-1/2' : 
        'top-full mt-4 left-1/2 -translate-x-1/2'
      } bg-[#4C00FF] text-white p-4 rounded-xl shadow-xl w-[280px] text-[14px] leading-relaxed cursor-pointer font-sans`}
      onClick={() => setShow(false)}>
        {text}
      </div>
    </div>
  );
}
