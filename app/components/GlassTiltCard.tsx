"use client";

import React, { useRef, useState } from "react";

const GlassTiltCard: React.FC = () => {
  // 1. Type the ref to specifically reference a div element
  const cardRef = useRef<HTMLDivElement>(null);

  // 2. Type the state as React.CSSProperties
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    transition: "transform 0.5s ease-out",
  });

  // 3. Type the event as a React MouseEvent attached to a div
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    // Get the card's dimensions and position
    const rect = cardRef.current.getBoundingClientRect();
    
    // Calculate mouse position relative to the card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate center of the card
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (max 15 degrees)
    const rotateX = ((y - centerY) / centerY) * -15; 
    const rotateY = ((x - centerX) / centerX) * 15;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
      transition: "transform 0.1s ease-out", // Faster transition while moving
    });
  };

  const handleMouseLeave = () => {
    // Reset to original position when mouse leaves
    setTiltStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(30deg) scale3d(1, 1, 1)",
      transition: "transform 0.5s ease-out", // Slower, smooth snap-back transition
    });
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-slate-900">
      
      {/* Abstract Background Shapes */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-screen filter blur-[80px] opacity-70 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-cyan-500 rounded-full mix-blend-screen filter blur-[80px] opacity-70 animate-pulse delay-1000"></div>

      {/* Tilt Card */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={tiltStyle}
        className="relative z-10 w-80 p-8 flex flex-col items-center gap-4 will-change-transform rounded-2xl
                   bg-white/10 backdrop-blur-lg border border-white/20 
                   shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
      >
        {/* Card Icon/Avatar */}
        <div className="w-20 h-20 flex items-center justify-center rounded-full bg-white/5 border border-white/20 shadow-inner">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"
            />
          </svg>
        </div>

        {/* Card Text */}
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-wide text-white mb-2">
            Glass Tilt
          </h2>
          <p className="text-sm text-slate-200/80 leading-relaxed">
            Hover over this card to see the 3D perspective effect. Built with React and Tailwind CSS.
          </p>
        </div>

        {/* Action Button */}
        <button className="mt-4 px-6 py-2 w-full rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-semibold transition-colors">
          Explore
        </button>
      </div>
    </div>
  );
};

export default GlassTiltCard;