import React, { useEffect, useRef, useState } from 'react';

// --- DATA ---
const TIMELINE_DATA = [
  { id: 1, date: "FEB 19TH", title: "THE OPENING NOTE", description: "Doors open, registration begins, and the initial sound checks commence." },
  { id: 2, date: "FEB 20TH", title: "KEYNOTE & RIFFS", description: "Main stage speaker followed by the first round of improvisational jam sessions." },
  { id: 3, date: "FEB 22ND", title: "STUDIO SESSIONS", description: "Breakout workshops focusing on vocal techniques and audio engineering deep dives." },
  { id: 4, date: "FEB 25TH", title: "THE CRESCENDO", description: "Finalist performances and judging panel review in the main auditorium." },
  { id: 5, date: "FEB 30TH", title: "MIC DROP FINALE", description: "Closing ceremony, awards presentation, and the final after-party celebration." },
];

// --- ICONS ---
const MicIcon = () => (
  <svg className="w-20 h-20 text-red-600 drop-shadow-[0_0_25px_rgba(220,38,38,0.9)] z-20 relative transform transition-transform duration-500 hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="12" y1="19" x2="12" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const PlugIcon = () => (
  <svg className="w-12 h-12 text-red-600 drop-shadow-[0_0_20px_rgba(220,38,38,0.9)] z-20 relative transform transition-transform duration-500 hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M12 22v-5" />
    <path d="M9 8V2" />
    <path d="M15 8V2" />
    <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" fill="currentColor" className="text-red-950" />
  </svg>
);

// --- SCROLL ANIMATION HOOK ---
const useOnScreen = (options) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); observer.unobserve(entry.target); }
    }, options);
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, [options]);

  return [ref, isVisible];
};

// --- SUB-COMPONENTS ---

// 1. The Card Component (Refined Glassmorphism & Sizing)
const EventCard = ({ data, align }) => (
  <div className={`relative group w-full max-w-lg ${align === 'right' ? 'text-left md:pl-8' : 'text-right md:pr-8'}`}>
    {/* Connection Line (Visual connector between rope and card) */}
    <div className="absolute top-1/2 -translate-y-1/2 w-12 h-[2px] bg-gradient-to-r from-red-600 to-transparent opacity-0 md:opacity-100 transition-opacity duration-500"
         style={{ [align === 'left' ? 'right' : 'left']: '-1rem', transform: align === 'left' ? 'rotate(0deg)' : 'rotate(180deg)' }}></div>
         
    <div className="relative bg-black/60 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.05)] transition-all duration-500 group-hover:border-red-600/60 group-hover:shadow-[0_0_40px_rgba(220,38,38,0.2)] group-hover:-translate-y-1 overflow-hidden">
      
      {/* Red Glow Gradient Blob */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-600/20 rounded-full blur-3xl group-hover:bg-red-600/30 transition-colors duration-500"></div>
      
      <span className="relative z-10 text-red-500 font-mono text-sm font-bold tracking-[0.2em] uppercase mb-3 block drop-shadow-md">
        {data.date}
      </span>
      <h3 className="relative z-10 text-3xl md:text-4xl font-black text-white mb-4 uppercase tracking-tighter leading-none">
        {data.title}
      </h3>
      <p className="relative z-10 text-gray-400 text-base md:text-lg leading-relaxed font-light">
        {data.description}
      </p>
    </div>
  </div>
);

// 2. The Rope Segment (Smoother Curves & Responsive Height)
const RopeSegment = ({ direction }) => {
  const isLeft = direction === 'left';
  
  // SVG Logic:
  // Using cubic bezier curves (C) to create a more natural "hanging cable" look.
  // The 'node' is pushed slightly further out (10/90) to give the content room.
  
  const pathData = isLeft 
    ? "M 50 0 C 50 40, 10 40, 10 50 C 10 60, 50 60, 50 100" 
    : "M 50 0 C 50 40, 90 40, 90 50 C 90 60, 50 60, 50 100";

  const cx = isLeft ? 10 : 90; 
  
  return (
    <div className="w-[120px] h-full relative flex-shrink-0 flex justify-center">
      <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="ropeGrad" x1="0" y1="0" x2="0" y2="1">
             <stop offset="0%" stopColor="#ff4d4d" />
             <stop offset="50%" stopColor="#991b1b" />
             <stop offset="100%" stopColor="#ff4d4d" />
          </linearGradient>
        </defs>
        
        {/* The Glowing Cable */}
        <path d={pathData} stroke="url(#ropeGrad)" strokeWidth="4" fill="none" filter="url(#glow)" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        
        {/* The Connection Node */}
        <circle cx={cx} cy="50" r="5" fill="#1a0505" stroke="#ef4444" strokeWidth="2" filter="url(#glow)" />
      </svg>
    </div>
  );
};

// 3. The Row Container
const TimelineRow = ({ data, index }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.25 });
  const isLeft = index % 2 === 0;

  return (
    <div 
      ref={ref}
      className={`flex w-full items-stretch justify-center transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-24"
      }`}
      style={{ minHeight: '280px' }} // Increased height for better breathing room
    >
      {/* LEFT CONTENT */}
      <div className="flex-1 flex items-center justify-end px-4">
        {isLeft ? <EventCard data={data} align="left" /> : null}
      </div>

      {/* CENTER CABLE */}
      <RopeSegment direction={isLeft ? 'left' : 'right'} />

      {/* RIGHT CONTENT */}
      <div className="flex-1 flex items-center justify-start px-4">
        {!isLeft ? <EventCard data={data} align="right" /> : null}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
export default function MicTimeline() {
  return (
    <div className="w-full min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-red-900 selection:text-white">
      
      {/* Ambient Background */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,_#2b0000_0%,_#050000_70%)] pointer-events-none" />
      <div className="fixed inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] pointer-events-none mix-blend-overlay" />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center">
        
        {/* Header Section */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-600/20 blur-[100px] rounded-full pointer-events-none"></div>
          <h1 className="relative text-6xl md:text-8xl font-black text-white tracking-tighter uppercase drop-shadow-[0_0_25px_rgba(220,38,38,0.6)]">
            Sonic<span className="text-red-600">Flow</span>
          </h1>
          <p className="mt-4 text-red-400 font-mono tracking-[0.4em] text-sm md:text-base uppercase border-y border-red-900/50 py-2 inline-block">
            The Official Event Roadmap
          </p>
        </div>

        {/* Timeline Start - Mic */}
        <div className="flex flex-col items-center -mb-2 z-20">
           <MicIcon />
           {/* Connecting piece */}
           <div className="w-1 h-16 bg-gradient-to-b from-red-600 to-red-600 shadow-[0_0_15px_rgba(220,38,38,1)] rounded-full mt-2"></div>
        </div>

        {/* Timeline Rows */}
        <div className="w-full flex flex-col relative">
          {TIMELINE_DATA.map((item, index) => (
            <TimelineRow key={item.id} data={item} index={index} />
          ))}
          
          {/* Vertical line running through the background center to create depth */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-red-900/20 -z-10"></div>
        </div>

        {/* Timeline End - Plug */}
        <div className="flex flex-col items-center -mt-2 z-20">
           {/* Connecting piece */}
           <div className="w-1 h-16 bg-gradient-to-b from-red-600 to-red-800 shadow-[0_0_15px_rgba(220,38,38,1)] rounded-full mb-2"></div>
           <PlugIcon />
           <p className="mt-6 text-red-900/50 text-xs font-mono tracking-widest">END OF LINE</p>
        </div>

      </div>
    </div>
  );
}