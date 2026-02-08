import React, { useEffect, useRef, useState } from 'react';
import micImage from '../assets/mic_image.jpeg';

// --- DATA ---
const TIMELINE_DATA = [
  { id: 1, title: "PARTICIPANT REGISTRATION & SEATING", description: "Participants report, register, and are seated." },
  { id: 2, title: "OPENING & WELCOME", description: "Anchor introduces TEDx, the event title, and the theme Masks of Imagination." },
  { id: 3, title: "JUDGES INTRODUCTION", description: "Judges are introduced and the event process is briefly explained." },
  { id: 4, title: "ROUND 1: UNMASKING THE ORDINARY", description: "Participants are called one by one. Each participant delivers a 1–2.5-minute individual speech. Judges score participants as the round progresses." },
  { id: 5, title: "COMPLETION OF ROUND 1", description: "All participants complete their Round 1 speeches. Judges compile scores." },
  { id: 6, title: "SHORTLISTING & TRANSITION BREAK", description: "Judges finalize shortlisted participants for Round 2. Shortlisted names are announced. Brief transition break while Round 2 setup is arranged." },
  { id: 7, title: "ROUND 2: SOLO STORY PUZZLE CHALLENGE", description: "Shortlisted participants are called individually, receive the puzzle cards and deliver a 60–90 second solo story or speech." },
  { id: 8, title: "COMPLETION OF ROUND 2", description: "All shortlisted participants finish their story puzzle presentations. Judges finalize evaluations." },
  { id: 9, title: "FINAL DELIBERATION", description: "Judges discuss and conclude results." },
  { id: 10, title: "RESULTS & RECOGNITION", description: "Winners and special mentions are announced. Certificates and acknowledgements are presented." },
  { id: 11, title: "CLOSING SESSION", description: "Closing remarks by the anchor." },
];

// --- SCROLL VISIBILITY HOOK ---
const useOnScreen = (options) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); observer.unobserve(entry.target); }
    }, options);
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);
  return [ref, isVisible];
};

// --- MOBILE DETECTION HOOK ---
const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < breakpoint : false
  );
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [breakpoint]);
  return isMobile;
};

// --- MIC IMAGE COMPONENT (replaces SVG icon) ---
const MicImageHeader = ({ isMobile }) => (
  <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    {/* Mic image container with gradient mask for seamless blend */}
    <div style={{
      position: 'relative',
      width: isMobile ? 180 : 280,
      height: isMobile ? 220 : 340,
      overflow: 'hidden',
    }}>
      {/* The actual mic image */}
      <img
        src={micImage}
        alt="Microphone"
        style={{
          width: '100%',
          height: '130%',
          objectFit: 'cover',
          objectPosition: 'center 30%',
          filter: 'brightness(1.3) drop-shadow(0 0 30px rgba(220,38,38,0.7))',
        }}
      />
      {/* Gradient overlay to fade bottom into the rope - more aggressive fade */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60%',
        background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.9) 70%, #000 100%)',
        pointerEvents: 'none',
      }} />
    </div>
    {/* Red glow connector that bridges image to cable - positioned to overlap with image fade */}
    <div style={{
      width: 6,
      height: isMobile ? 40 : 60,
      marginTop: isMobile ? -30 : -50,
      borderRadius: 999,
      background: 'linear-gradient(to bottom, transparent, rgba(220,38,38,0.5) 20%, #dc2626 50%)',
      boxShadow: '0 0 25px rgba(220,38,38,1)',
      zIndex: 10,
    }} />
  </div>
);

const PlugIcon = () => (
  <svg style={{ width: 48, height: 48, color: '#dc2626', filter: 'drop-shadow(0 0 20px rgba(220,38,38,0.9))' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M12 22v-5" />
    <path d="M9 8V2" />
    <path d="M15 8V2" />
    <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" fill="#1f0000" stroke="currentColor" />
  </svg>
);

// --- CENTER CABLE (single vertical glowing line behind everything) ---
const CenterCable = ({ isMobile }) => (
  <div className="absolute top-0 bottom-0 pointer-events-none" style={{ left: isMobile ? 22 : '50%', transform: isMobile ? 'none' : 'translateX(-50%)', width: 4 }}>
    <div className="w-full h-full" style={{ background: 'linear-gradient(to bottom, #dc2626, #7f1d1d, #dc2626)', boxShadow: '0 0 12px rgba(220,38,38,0.8)' }} />
  </div>
);

// --- EVENT CARD ---
const EventCard = ({ data, side }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="rounded-2xl"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        maxWidth: 480,
        width: '100%',
        background: hovered
          ? 'linear-gradient(135deg, rgba(220,38,38,0.15) 0%, rgba(0,0,0,0.6) 50%, rgba(220,38,38,0.1) 100%)'
          : 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.5) 50%, rgba(255,255,255,0.05) 100%)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: hovered
          ? '1px solid rgba(220,38,38,0.4)'
          : '1px solid rgba(255,255,255,0.15)',
        padding: 24,
        boxShadow: hovered
          ? '0 25px 50px -12px rgba(220,38,38,0.3), 0 0 30px rgba(220,38,38,0.2), inset 0 1px 1px rgba(255,255,255,0.1)'
          : '0 25px 50px -12px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.05)',
        textAlign: side === 'left' ? 'right' : 'left',
        transform: hovered ? 'scale(1.03) translateY(-4px)' : 'scale(1)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <h3 style={{ color: '#fff', fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', lineHeight: 1.2, marginBottom: 8, letterSpacing: '-0.02em' }}>
        {data.title}
      </h3>
      <p style={{ color: '#9ca3af', fontWeight: 300, lineHeight: 1.6, fontSize: 'clamp(0.85rem, 1.2vw, 1rem)' }}>
        {data.description}
      </p>
    </div>
  );
};

// --- TIMELINE ROW ---
// Structure:
//   OUTER — margin for vertical spacing, handles scroll-fade animation (NOT position:relative)
//     INNER — position:relative, display:flex, NO padding. This is the anchor for absolutes.
//       [absolute] NodeDot        → top:50% left:50%  — perfectly centers on INNER
//       [absolute] ConnectorLine  → top:50% left/right:50% — perfectly centers on INNER
//       [flex-1]   Left half      → card or empty
//       [flex-1]   Right half     → card or empty
const TimelineRow = ({ data, index, isMobile }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.2 });
  const isLeft = index % 2 === 0;

  // Mobile layout: single column, all cards on right side
  if (isMobile) {
    return (
      <div
        ref={ref}
        style={{
          marginTop: 24,
          marginBottom: 24,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
        }}
      >
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', width: '100%' }}>
          {/* NODE DOT - positioned at left edge for mobile */}
          <div style={{
            position: 'absolute',
            left: 16,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: '#000',
            border: '2px solid #ef4444',
            boxShadow: '0 0 10px rgba(239,68,68,0.9)',
            zIndex: 10,
          }} />

          {/* CONNECTOR LINE - from node to card */}
          <div style={{
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            left: 28,
            width: 24,
            height: 2,
            background: '#dc2626',
            boxShadow: '0 0 6px rgba(220,38,38,0.7)',
            zIndex: 10,
          }} />

          {/* CARD - full width with left padding */}
          <div style={{ flex: 1, paddingLeft: 60, paddingRight: 16 }}>
            <EventCard data={data} side="right" />
          </div>
        </div>
      </div>
    );
  }

  // Desktop layout: alternating left/right
  return (
    // OUTER: spacing + animation. NOT position:relative.
    <div
      ref={ref}
      style={{
        marginTop: 40,
        marginBottom: 40,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(64px)',
        transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
      }}
    >
      {/* INNER: the positioned ancestor. Wraps tightly around the card. No padding. */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', width: '100%' }}>

        {/* NODE DOT — centers perfectly on INNER because INNER has zero padding */}
        <div style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 16,
          height: 16,
          borderRadius: '50%',
          background: '#000',
          border: '2px solid #ef4444',
          boxShadow: '0 0 10px rgba(239,68,68,0.9)',
          zIndex: 10,
        }} />

        {/* CONNECTOR LINE — same anchor, same perfect centering */}
        <div style={{
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          [isLeft ? 'right' : 'left']: '50%',
          width: 76,
          height: 2,
          background: '#dc2626',
          boxShadow: '0 0 6px rgba(220,38,38,0.7)',
          zIndex: 10,
        }} />

        {/* LEFT HALF */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 88 }}>
          {isLeft && <EventCard data={data} side="left" />}
        </div>

        {/* RIGHT HALF */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', paddingLeft: 88 }}>
          {!isLeft && <EventCard data={data} side="right" />}
        </div>
      </div>
    </div>
  );
};

// --- MAIN ---
export default function MicTimeline() {
  const isMobile = useIsMobile();

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', background: 'transparent', color: '#fff', fontFamily: 'sans-serif', overflowX: 'hidden' }}>

      {/* Radial background */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(43,0,0,0.4) 0%, rgba(5,0,0,0.6) 70%)', pointerEvents: 'none' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: 1280, margin: '0 auto', padding: isMobile ? '40px 8px' : '80px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* HEADER */}
        <div style={{ textAlign: 'center', marginBottom: isMobile ? 32 : 56, position: 'relative' }}>
          {/* Glow blob */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: isMobile ? 180 : 256, height: isMobile ? 180 : 256, background: 'rgba(220,38,38,0.2)', filter: 'blur(100px)', borderRadius: '50%', pointerEvents: 'none' }} />
          <h1 style={{ position: 'relative', color: '#fff', fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(3.5rem, 8vw, 6rem)', letterSpacing: '-0.04em', textShadow: '0 0 25px rgba(220,38,38,0.6)', lineHeight: 1 }}>
            Ted<span style={{ color: '#dc2626' }}>x</span>
          </h1>
          <p style={{ position: 'relative', marginTop: 16, color: '#f87171', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: isMobile ? '0.2em' : '0.4em', fontSize: 'clamp(0.75rem, 1.2vw, 1rem)', padding: '8px 0', borderTop: '1px solid rgba(127,29,29,0.5)', borderBottom: '1px solid rgba(127,29,29,0.5)', display: 'inline-block' }}>
            The Official Event Roadmap
          </p>
        </div>

        {/* MIC IMAGE HEADER */}
        <div style={{ zIndex: 20 }}>
          <MicImageHeader isMobile={isMobile} />
        </div>

        {/* TIMELINE (cable + rows) */}
        <div style={{ position: 'relative', width: '100%' }}>
          <CenterCable isMobile={isMobile} />
          {TIMELINE_DATA.map((item, index) => (
            <TimelineRow key={item.id} data={item} index={index} isMobile={isMobile} />
          ))}
        </div>

        {/* PLUG + bottom connector */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 20 }}>
          <div style={{ width: 4, height: 64, marginBottom: 8, borderRadius: 999, background: 'linear-gradient(to bottom, #dc2626, #991b1b)', boxShadow: '0 0 15px rgba(220,38,38,1)' }} />
          <PlugIcon />
          <p style={{ marginTop: 24, color: 'rgba(127,29,29,0.5)', fontFamily: 'monospace', textTransform: 'uppercase', fontSize: 11, letterSpacing: '0.15em' }}>
            END OF LINE
          </p>
        </div>

      </div>
    </div>
  );
}