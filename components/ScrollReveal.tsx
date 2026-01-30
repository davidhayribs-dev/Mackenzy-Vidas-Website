import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
    children: React.ReactNode;
    animation?: string; // Tailwind animation class, e.g., 'animate-fade-in'
    duration?: string; // CSS duration, e.g., '1s'
    delay?: string; // CSS delay, e.g., '0.2s'
    threshold?: number; // IntersectionObserver threshold
    className?: string; // Additional classes for the wrapper
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
    children,
    animation = 'animate-fade-in',
    duration,
    delay = '0s',
    threshold = 0.1,
    className = '',
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // Once visible, we can disconnect if we only want it to run once
                    if (ref.current) observer.unobserve(ref.current);
                }
            },
            {
                threshold,
                rootMargin: '0px 0px -50px 0px', // Trigger slightly before element is fully in view
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) observer.disconnect();
        };
    }, [threshold]);

    const style = {
        animationDuration: duration,
        animationDelay: delay,
        animationFillMode: 'both', // Ensure final state is retained
    };

    return (
        <div
            ref={ref}
            className={`${className} ${isVisible ? animation : 'opacity-0'}`}
            style={isVisible ? style : { opacity: 0 }}
        >
            {children}
        </div>
    );
};

export default ScrollReveal;
