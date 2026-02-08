import React, { useState, useEffect, useRef } from 'react';
import redLightVideo from '../assets/red_light.mp4';

const EventsHero = () => {
    const [showVideo, setShowVideo] = useState(true);
    const [videoFading, setVideoFading] = useState(false);
    const videoRef = useRef(null);

    useEffect(() => {
        // Start fade-out at 6 seconds
        const fadeTimer = setTimeout(() => {
            setVideoFading(true);
        }, 6000);

        // Hide video completely after fade animation (0.8s)
        const hideTimer = setTimeout(() => {
            setShowVideo(false);
        }, 6800);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(hideTimer);
        };
    }, []);

    return (
        <div className="relative w-full h-screen overflow-hidden">
            {/* Video Intro Layer */}
            {showVideo && (
                <div
                    className={`absolute inset-0 z-50 transition-opacity duration-800 ${videoFading ? 'opacity-0' : 'opacity-100'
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

            {/* Hero Text Section - Always visible, revealed after video fade */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                {/* Background organic shapes */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {/* Top right blob */}
                    <div
                        className="absolute rounded-full opacity-30"
                        style={{
                            top: '-10%',
                            right: '-5%',
                            width: '40%',
                            height: '50%',
                            background: 'radial-gradient(ellipse, rgba(80, 20, 20, 0.8) 0%, transparent 70%)',
                        }}
                    />
                    {/* Bottom left blob */}
                    <div
                        className="absolute rounded-full opacity-40"
                        style={{
                            bottom: '-15%',
                            left: '-10%',
                            width: '50%',
                            height: '60%',
                            background: 'radial-gradient(ellipse, rgba(60, 15, 15, 0.9) 0%, transparent 70%)',
                        }}
                    />
                    {/* Center right blob */}
                    <div
                        className="absolute rounded-full opacity-25"
                        style={{
                            top: '30%',
                            right: '5%',
                            width: '25%',
                            height: '35%',
                            background: 'radial-gradient(ellipse, rgba(70, 20, 20, 0.7) 0%, transparent 70%)',
                        }}
                    />
                </div>

                {/* Hero Text Content */}
                <div
                    className={`relative text-center transition-opacity duration-1000 ${showVideo ? 'opacity-0' : 'opacity-100'
                        }`}
                    style={{ transitionDelay: showVideo ? '0ms' : '200ms' }}
                >
                    {/* PRISM OF */}
                    <h1
                        className="font-black uppercase tracking-tight leading-none"
                        style={{
                            fontSize: 'clamp(3rem, 10vw, 7rem)',
                            color: '#ffffff',
                            textShadow: '0 0 40px rgba(255, 255, 255, 0.4), 0 0 80px rgba(255, 255, 255, 0.2)',
                            fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                            letterSpacing: '0.05em',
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
                            fontFamily: "'Segoe UI', 'Roboto', sans-serif",
                            letterSpacing: '0.02em',
                            marginTop: '-0.1em',
                        }}
                    >
                        PERSPECTIVES
                    </h1>

                    {/* Tagline */}
                    <p
                        className="mt-6 italic"
                        style={{
                            fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                            color: 'rgba(255, 255, 255, 0.7)',
                            fontFamily: "'Georgia', serif",
                            letterSpacing: '0.05em',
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
