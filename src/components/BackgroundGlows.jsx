import React from 'react';

export default function BackgroundGlows() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Top Left Blob */}
      <div 
        className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/15 rounded-full blur-[120px] animate-float"
      />
      {/* Center Right Purple Glow */}
      <div 
        className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] bg-violet-600/15 rounded-full blur-[140px] animate-float-delayed"
      />
      {/* Bottom Left Glow */}
      <div 
        className="absolute bottom-1/4 -left-32 w-96 h-96 bg-indigo-600/10 rounded-full blur-[130px] animate-float"
      />
      {/* Contact Section Glow */}
      <div 
        className="absolute -bottom-20 right-1/4 w-[28rem] h-[28rem] bg-purple-700/15 rounded-full blur-[130px] animate-float-delayed"
      />
      
      {/* Subtle Grid Overlay Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
    </div>
  );
}
