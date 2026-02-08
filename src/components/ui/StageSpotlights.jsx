import React from 'react';

/**
 * StageSpotlights - 5 animated stage spotlights with sweeping motion
 * Single cohesive beam design with progressive blur
 */
const StageSpotlights = ({ isActive = false, colorPhase = 'white' }) => {
    const spotlights = [
        { id: 1, position: '8%', delay: 0, sweepRange: 12, sweepDuration: 4.5, width: 280 },
        { id: 2, position: '28%', delay: 0.15, sweepRange: 10, sweepDuration: 3.8, width: 320 },
        { id: 3, position: '50%', delay: 0.3, sweepRange: 6, sweepDuration: 5.2, width: 350 },
        { id: 4, position: '72%', delay: 0.45, sweepRange: 10, sweepDuration: 4.0, width: 320 },
        { id: 5, position: '92%', delay: 0.6, sweepRange: 12, sweepDuration: 4.3, width: 280 },
    ];

    const getBeamColor = () => {
        if (colorPhase === 'red') {
            return {
                start: 'rgba(220, 38, 38, 0.5)',
                mid: 'rgba(220, 38, 38, 0.2)',
                end: 'rgba(220, 38, 38, 0)',
            };
        }
        return {
            start: 'rgba(255, 255, 255, 0.4)',
            mid: 'rgba(255, 255, 255, 0.15)',
            end: 'rgba(255, 255, 255, 0)',
        };
    };

    const colors = getBeamColor();

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 5 }}>
            {spotlights.map((spot) => (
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
                    {/* Single cohesive beam */}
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
                                    linear-gradient(
                                        to bottom,
                                        ${colors.start} 0%,
                                        ${colors.mid} 35%,
                                        ${colors.end} 85%
                                    )
                                `,
                                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                                filter: 'blur(35px)',
                                opacity: 0.9,
                                transition: 'background 1.8s ease',
                                maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
                                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
                            }}
                        />
                    </div>
                </div>
            ))}

            {/* Central convergence glow - where spotlights meet */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '15%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '80%',
                    height: '300px',
                    background: colorPhase === 'red'
                        ? 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(220, 38, 38, 0.15) 0%, transparent 70%)'
                        : 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                    opacity: isActive ? 0.8 : 0,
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
            </style>
        </div>
    );
};

export default StageSpotlights;
