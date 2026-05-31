import React from 'react';

const VerticalName = () => {
    return (
        <>
            {/* Left Side */}
            <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden md:block z-50 mix-blend-difference">
                <span className="text-gray-500 text-xs font-bold tracking-[0.3em] uppercase rotate-180 block" style={{ writingMode: 'vertical-rl' }}>
                    ARMAN KATIA
                </span>
            </div>

            {/* Right Side */}
            <div className="fixed right-8 top-1/2 -translate-y-1/2 hidden md:block z-50 mix-blend-difference">
                <span className="text-gray-500 text-xs font-bold tracking-[0.3em] uppercase block" style={{ writingMode: 'vertical-rl' }}>
                    ARMAN KATIA
                </span>
            </div>
        </>
    );
};

export default VerticalName;
