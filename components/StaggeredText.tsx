
import React, { useEffect, useRef, useState } from 'react';

interface StaggeredTextProps {
    text: string;
    className?: string;
    staggerDelay?: number; // Delay between letters in seconds
    initialDelay?: number; // Delay before animation starts
}

const StaggeredText: React.FC<StaggeredTextProps> = ({
    text,
    className = "",
    staggerDelay = 0.03,
    initialDelay = 0
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (ref.current) observer.unobserve(ref.current);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) observer.disconnect();
        };
    }, []);

    const words = text.split(" ");

    return (
        <div ref={ref} className={`inline-flex flex-wrap gap-x-[0.3em] ${className}`}>
            {words.map((word, wordIndex) => {
                // Calculate base delay for this word based on previous letters
                // But a simpler approach is just flat index across all letters
                // To keep spacing correct, we wrap words
                return (
                    <span key={wordIndex} className="inline-block whitespace-nowrap">
                        {word.split("").map((char, charIndex) => {
                            // We need a global index for global stagger??
                            // OR just stagger per word? 
                            // Let's try simple stagger by character index within the component render
                            // Ideally we'd calculate a flat index, but map inside map makes it tricky without a counter
                            // Let's use a CSS variable for delay index? No, inline style is easier.
                            return (
                                <span key={charIndex} className="inline-block opacity-0 transition-opacity duration-500 ease-out"
                                    style={{
                                        opacity: isVisible ? 1 : 0,
                                        transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                                        transitionDelay: `${initialDelay + (wordIndex * 5 + charIndex) * staggerDelay}s`, // Approximate flat index
                                        transitionProperty: 'opacity, transform'
                                    }}>
                                    {char}
                                </span>
                            );
                        })}
                    </span>
                );
            })}
        </div>
    );
};

export default StaggeredText;
