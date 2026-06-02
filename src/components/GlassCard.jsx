import React from 'react';

const GlassCard = ({ children, className = '' }) => {
  return (
    <div className={`glass-strong relative overflow-hidden rounded-[2rem] shadow-[0_40px_90px_rgba(0,0,0,0.35)] ${className}`}> 
      {children}
    </div>
  );
};

export default GlassCard;
