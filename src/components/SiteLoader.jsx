import React, { useState, useEffect } from 'react';

const SiteLoader = ({ onFinish }) => {
    const [count, setCount] = useState(1);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        let startTimestamp = null;
        const duration = 1000; // 1 second total for count

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);

            // Easing function for smoother count (easeOutQuart)
            // 1 - pow(1 - progress, 4)
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            const currentCount = Math.floor(easeProgress * 99) + 1;
            setCount(currentCount);

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                setCount(100);
                // Pause at 100 before fading
                setTimeout(() => {
                    setIsFading(true);
                    // Wait for fade transition to finish before unmounting
                    setTimeout(onFinish, 500);
                }, 300);
            }
        };

        window.requestAnimationFrame(step);

        return () => {
            // Cleanup if unmounted (though this component runs once)
        };
    }, []); // Empty dependency array = runs once on mount

    return (
        <div
            className={`fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center transition-opacity duration-500 ease-out ${isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
        >
            <div className="fire-loader-container">
                <div className="fire-ring"></div>
                <div className="absolute flex flex-col items-center justify-center fire-text z-100">
                    <span className="text-3xl sm:text-5xl font-black text-white drop-shadow-[0_0_10px_rgba(255,140,0,0.8)]">
                        {count}%
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold text-orange-400 uppercase tracking-widest mt-1">
                        Loading
                    </span>
                </div>
            </div>
        </div>
    );
};

export default SiteLoader;
