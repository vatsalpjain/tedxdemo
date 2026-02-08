import React, { useState, useEffect, useRef } from 'react';
import redLightVideo from '../assets/red_light.mp4';
import StageSpotlights from './ui/StageSpotlights';

const EventsHero = () => {
    const [showVideo, setShowVideo] = useState(true);
    const [videoFading, setVideoFading] = useState(false);
    const [spotlightsActive, setSpotlightsActive] = useState(false);
    const [spotlightColor, setSpotlightColor] = useState('white');
    const [textRevealed, setTextRevealed] = useState(false);
    const [textIlluminated, setTextIlluminated] = useState(false);
    const videoRef = useRef(null);

    useEffect(() => {
        // Timeline for dramatic "show opening" effect:
        // 0-6s: Video plays
        // 6s: Video fades out
        // 6.8s: Spotlights turn on (white) + text becomes faintly visible
        // 8.5s: Spotlights go red
        // 9.5s: Text scales up and illuminates

        const fadeTimer = setTimeout(() => setVideoFading(true), 6000);
        const hideVideoTimer = setTimeout(() => setShowVideo(false), 6800);
        const spotlightsTimer = setTimeout(() => setSpotlightsActive(true), 6800);
        const textRevealTimer = setTimeout(() => setTextRevealed(true), 7500);
        const colorTimer = setTimeout(() => setSpotlightColor('red'), 8500);
        const illuminateTimer = setTimeout(() => setTextIlluminated(true), 9500);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(hideVideoTimer);
            clearTimeout(spotlightsTimer);
            clearTimeout(textRevealTimer);
            clearTimeout(colorTimer);
            clearTimeout(illuminateTimer);
        };
    }, []);

    return (
        <div className="relative w-full h-screen overflow-hidden bg-black">
            {/* Video Intro Layer */}
            {showVideo && (
                <div
                    className={`absolute inset-0 z-50 transition-opacity ${videoFading ? 'opacity-0' : 'opacity-100'
                        }`}
                    style={{ transitionDuration: '800ms' }}
                >
                    <video
                        ref={videoRef}
                        className="w-full h-full object-cover"
                        autoPlay
                        muted
                        playsInline
                    >
                        <source src={redLightVideo} type="video/mp4" />
                    </video>
                </div>
            )}

            {/* Spotlights Layer */}
            <StageSpotlights isActive={spotlightsActive} colorPhase={spotlightColor} />

            {/* Stage Floor Glow - where the "star" stands */}
            <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
                style={{
                    width: '100%',
                    height: '40%',
                    background: spotlightColor === 'red'
                        ? 'radial-gradient(ellipse 50% 60% at 50% 100%, rgba(220, 38, 38, 0.25) 0%, rgba(220, 38, 38, 0.08) 40%, transparent 70%)'
                        : 'radial-gradient(ellipse 50% 60% at 50% 100%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 40%, transparent 70%)',
                    opacity: spotlightsActive ? 1 : 0,
                    transition: 'opacity 1.5s ease 0.5s, background 1.8s ease',
                    zIndex: 8,
                }}
            />

            {/* Hero Text Section */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20">

                {/* Hero Text Content with Scale-Up Reveal */}
                <div
                    className="relative text-center"
                    style={{
                        opacity: showVideo ? 0 : textRevealed ? (textIlluminated ? 1 : 0.2) : 0,
                        transform: textIlluminated
                            ? 'scale(1) translateY(0)'
                            : textRevealed
                                ? 'scale(0.92) translateY(10px)'
                                : 'scale(0.85) translateY(20px)',
                        filter: textIlluminated ? 'brightness(1)' : 'brightness(0.4)',
                        transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                >
                    {/* Ambient glow behind text */}
                    <div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                        style={{
                            width: '120%',
                            height: '200%',
                            background: textIlluminated
                                ? 'radial-gradient(ellipse at center, rgba(220, 38, 38, 0.2) 0%, transparent 60%)'
                                : 'transparent',
                            filter: 'blur(60px)',
                            transition: 'background 1.5s ease',
                            zIndex: -1,
                        }}
                    />

                    {/* PRISM OF */}
                    <h1
                        className="font-black uppercase tracking-tight leading-none"
                        style={{
                            fontSize: 'clamp(3rem, 10vw, 7rem)',
                            color: '#ffffff',
                            textShadow: textIlluminated
                                ? '0 0 30px rgba(255, 255, 255, 0.5), 0 0 60px rgba(255, 255, 255, 0.3), 0 0 100px rgba(220, 38, 38, 0.3)'
                                : '0 0 5px rgba(255, 255, 255, 0.1)',
                            fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                            letterSpacing: '0.05em',
                            transition: 'text-shadow 1.2s ease',
                        }}
                    >
                        PRISM OF
                    </h1>

                    {/* PERSPECTIVES */}
                    <h1
                        className="font-black uppercase tracking-tight leading-none"
                        style={{
                            fontSize: 'clamp(3rem, 10vw, 7rem)',
                            color: '#dc2626',
                            textShadow: textIlluminated
                                ? '0 0 30px rgba(220, 38, 38, 0.5), 0 0 60px rgba(220, 38, 38, 0.3), 0 0 100px rgba(220, 38, 38, 0.2)'
                                : '0 0 5px rgba(220, 38, 38, 0.1)',
                            fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                            letterSpacing: '0.02em',
                            marginTop: '-0.1em',
                            transition: 'text-shadow 1.2s ease',
                        }}
                    >
                        PERSPECTIVES
                    </h1>

                    {/* Tagline */}
                    <p
                        className="mt-8 italic"
                        style={{
                            fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                            color: textIlluminated ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.2)',
                            fontFamily: "'Georgia', serif",
                            letterSpacing: '0.08em',
                            transition: 'color 1.2s ease',
                        }}
                    >
                        "Voices Worth Spreading"
                    </p>
                </div>
            </div>
        </div>
    );
};

export default EventsHero;

