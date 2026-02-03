import React, { useEffect, useRef, useState } from 'react';

// --- DATA ---
const TIMELINE_DATA = [
  { id: 1, date: "FEB 19TH", title: "THE OPENING NOTE", description: "Doors open, registration begins, and the initial sound checks commence." },
  { id: 2, date: "FEB 20TH", title: "KEYNOTE & RIFFS", description: "Main stage speaker followed by the first round of improvisational jam sessions." },
  { id: 3, date: "FEB 22ND", title: "STUDIO SESSIONS", description: "Breakout workshops focusing on vocal techniques and audio engineering deep dives." },
  { id: 4, date: "FEB 25TH", title: "THE CRESCENDO", description: "Finalist performances and judging panel review in the main auditorium." },
  { id: 5, date: "FEB 30TH", title: "MIC DROP FINALE", description: "Closing ceremony, awards presentation, and the final after-party celebration." },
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

// --- ICONS ---
const MicIcon = () => (
  <svg style={{ width: 80, height: 80, color: '#dc2626', filter: 'drop-shadow(0 0 25px rgba(220,38,38,0.9))' }} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="12" y1="19" x2="12" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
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
const CenterCable = () => (
  <div className="absolute top-0 bottom-0 pointer-events-none" style={{ left: '50%', transform: 'translateX(-50%)', width: 4 }}>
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
      <p style={{ color: '#ef4444', fontFamily: 'monospace', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>
        {data.date}
      </p>
      <h3 style={{ color: '#fff', fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1, marginBottom: 8, letterSpacing: '-0.02em' }}>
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
const TimelineRow = ({ data, index }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.2 });
  const isLeft = index % 2 === 0;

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
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', background: 'transparent', color: '#fff', fontFamily: 'sans-serif', overflowX: 'hidden' }}>

      {/* Radial background */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(43,0,0,0.4) 0%, rgba(5,0,0,0.6) 70%)', pointerEvents: 'none' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: 1280, margin: '0 auto', padding: '80px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* HEADER */}
        <div style={{ textAlign: 'center', marginBottom: 56, position: 'relative' }}>
          {/* Glow blob */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 256, height: 256, background: 'rgba(220,38,38,0.2)', filter: 'blur(100px)', borderRadius: '50%', pointerEvents: 'none' }} />
          <h1 style={{ position: 'relative', color: '#fff', fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(3.5rem, 8vw, 6rem)', letterSpacing: '-0.04em', textShadow: '0 0 25px rgba(220,38,38,0.6)', lineHeight: 1 }}>
            Ted<span style={{ color: '#dc2626' }}>X</span>
          </h1>
          <p style={{ position: 'relative', marginTop: 16, color: '#f87171', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.4em', fontSize: 'clamp(0.75rem, 1.2vw, 1rem)', padding: '8px 0', borderTop: '1px solid rgba(127,29,29,0.5)', borderBottom: '1px solid rgba(127,29,29,0.5)', display: 'inline-block' }}>
            The Official Event Roadmap
          </p>
        </div>

        {/* MIC + top connector */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 20 }}>
          <MicIcon />
          <div style={{ width: 4, height: 64, marginTop: 8, borderRadius: 999, background: '#dc2626', boxShadow: '0 0 15px rgba(220,38,38,1)' }} />
        </div>

        {/* TIMELINE (cable + rows) */}
        <div style={{ position: 'relative', width: '100%' }}>
          <CenterCable />
          {TIMELINE_DATA.map((item, index) => (
            <TimelineRow key={item.id} data={item} index={index} />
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