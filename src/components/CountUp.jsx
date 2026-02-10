import React, { useState, useEffect } from 'react';

export default function CountUp({ end, duration = 1500, prefix = '', suffix = '' }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime = null;
        let startValue = 1; // Start from 1 as requested

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);

            // Easing function: easeOutQuart
            const easeOutQuart = 1 - Math.pow(1 - percentage, 4);

            const currentCount = Math.floor(easeOutQuart * (end - startValue) + startValue);
            setCount(currentCount);

            if (progress < duration) {
                requestAnimationFrame(animate);
            } else {
                setCount(end); // Ensure exact end value
            }
        };

        const timer = setTimeout(() => {
            requestAnimationFrame(animate);
        }, 2000); // 2000ms delay to ensure site is "fully open"

        return () => clearTimeout(timer);
    }, [end, duration]);

    return (
        <span>
            {prefix}{count}{suffix}
        </span>
    );
}
