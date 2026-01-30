
import React, { useState, useEffect, useRef } from 'react';

interface LazyTikTokProps {
    videoId: string;
    cite: string;
}

const LazyTikTok: React.FC<LazyTikTokProps> = ({ videoId, cite }) => {
    const [isVisible, setIsVisible] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const scriptLoadedRef = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                rootMargin: '200px', // Start loading 200px before it comes into view
                threshold: 0.1
            }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (isVisible && !scriptLoadedRef.current) {
            // Check if script is already present
            if (!document.getElementById('tiktok-embed-script')) {
                const script = document.createElement('script');
                script.id = 'tiktok-embed-script';
                script.src = 'https://www.tiktok.com/embed.js';
                script.async = true;
                document.body.appendChild(script);
            } else {
                // Rerun script if it exists to process new embeds
                if ((window as any).tiktok?.embed) {
                    (window as any).tiktok.embed.load();
                }
            }
            scriptLoadedRef.current = true;
        } else if (isVisible && (window as any).tiktok?.embed) {
            // If already visible and script loaded elsewhere, trigger load
            (window as any).tiktok.embed.load();
        }
    }, [isVisible]);

    return (
        <div ref={containerRef} className="flex justify-center min-h-[580px] w-[325px] mx-auto bg-gray-900/5 rounded-lg border border-white/5">
            {isVisible ? (
                <blockquote
                    className="tiktok-embed"
                    cite={cite}
                    data-video-id={videoId}
                    style={{ maxWidth: '605px', minWidth: '325px' }}
                >
                    <section>
                        <a target="_blank" rel="noopener noreferrer" href={`https://www.tiktok.com/@mvidaaaa?refer=embed`}>@mvidaaaa</a>
                    </section>
                </blockquote>
            ) : (
                <div className="flex items-center justify-center w-full h-full">
                    <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                </div>
            )}
        </div>
    );
};

export default LazyTikTok;
