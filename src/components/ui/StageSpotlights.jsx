import React from 'react';

/**
 * StageSpotlights - 5 animated stage spotlights with sweeping motion
 * Enhanced with source glows, sharper beams, and theatrical effects
 */
const StageSpotlights = ({ isActive = false, colorPhase = 'white' }) => {
    const spotlights = [
        { id: 1, position: '8%', delay: 0, sweepRange: 12, sweepDuration: 4.5, width: 280, intensity: 0.85 },
        { id: 2, position: '28%', delay: 0.15, sweepRange: 10, sweepDuration: 3.8, width: 320, intensity: 0.9 },
        { id: 3, position: '50%', delay: 0.3, sweepRange: 6, sweepDuration: 5.2, width: 380, intensity: 1.0 }, // Center spotlight stronger
        { id: 4, position: '72%', delay: 0.45, sweepRange: 10, sweepDuration: 4.0, width: 320, intensity: 0.9 },
        { id: 5, position: '92%', delay: 0.6, sweepRange: 12, sweepDuration: 4.3, width: 280, intensity: 0.85 },
    ];

    const getBeamColor = (intensity = 1) => {
        if (colorPhase === 'red') {
            return {
                start: `rgba(220, 38, 38, ${0.55 * intensity})`,
                mid: `rgba(220, 38, 38, ${0.25 * intensity})`,
                end: 'rgba(220, 38, 38, 0)',
                source: `rgba(255, 80, 80, ${0.9 * intensity})`,
            };
        }
        return {
            start: `rgba(255, 255, 255, ${0.45 * intensity})`,
            mid: `rgba(255, 255, 255, ${0.18 * intensity})`,
            end: 'rgba(255, 255, 255, 0)',
            source: `rgba(255, 255, 240, ${0.95 * intensity})`,
        };
    };

    return (
        <div className="absolute top-0 left-0 w-full h-[101vh] overflow-hidden pointer-events-none" style={{ zIndex: 5 }}>
            {spotlights.map((spot) => {
                const colors = getBeamColor(spot.intensity);
                return (
                    <div
                        key={spot.id}
                        className="absolute"
                        style={{
                            top: '-80px',
                            left: spot.position,
                            transform: 'translateX(-50%)',
                            opacity: isActive ? 1 : 0,
                            transition: `opacity 1s ease-out ${spot.delay}s`,
                        }}
                    >
                        {/* Main beam with sweep animation */}
                        <div
                            style={{
                                transformOrigin: 'top center',
                                animation: isActive
                                    ? `spotlight-sweep-${spot.id} ${spot.sweepDuration}s ease-in-out infinite`
                                    : 'none',
                                animationDelay: `${spot.delay + 0.8}s`,
                            }}
                        >
                            <div
                                style={{
                                    position: 'relative',
                                    width: `${spot.width}px`,
                                    height: '130vh',
                                    transform: 'translateX(-50%)',
                                    marginLeft: '50%',
                                    background: `
                                        radial-gradient(
                                            ellipse 50% 80% at 50% 0%,
                                            ${colors.start} 0%,
                                            ${colors.mid} 40%,
                                            ${colors.end} 80%
                                        )
                                    `,
                                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                                    filter: 'blur(38px)', // Reduced from 55px for sharper beams
                                    opacity: 0.95,
                                    transition: 'background 1.8s ease',
                                    maskImage: 'linear-gradient(to bottom, black 0%, black 50%, transparent 95%)',
                                    WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 50%, transparent 95%)',
                                }}
                            />
                        </div>
                    </div>
                );
            })}

            {/* Central convergence glow - enhanced floor hit effect */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '10%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '90%',
                    height: '400px',
                    background: colorPhase === 'red'
                        ? 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(220, 38, 38, 0.2) 0%, rgba(220, 38, 38, 0.08) 40%, transparent 70%)'
                        : 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 40%, transparent 70%)',
                    filter: 'blur(45px)',
                    opacity: isActive ? 0.9 : 0,
                    transition: 'opacity 1.5s ease, background 1.8s ease',
                    pointerEvents: 'none',
                }}
            />

            <style>
                {spotlights.map((spot) => `
                    @keyframes spotlight-sweep-${spot.id} {
                        0%, 100% {
                            transform: rotate(${-spot.sweepRange}deg);
                        }
                        50% {
                            transform: rotate(${spot.sweepRange}deg);
                        }
                    }
                `).join('\n')}
                {`
                    @keyframes spotlight-pulse {
                        0%, 100% {
                            opacity: 0.85;
                            transform: translateX(-50%) scale(1);
                        }
                        50% {
                            opacity: 1;
                            transform: translateX(-50%) scale(1.15);
                        }
                    }
                `}
            </style>
        </div>
    );
};

export default StageSpotlights;
