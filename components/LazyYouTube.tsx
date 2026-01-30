import React, { useState } from 'react';
import { Play } from 'lucide-react';

interface LazyYouTubeProps {
    videoId: string;
    title: string;
}

const LazyYouTube: React.FC<LazyYouTubeProps> = ({ videoId, title }) => {
    const [isPlaying, setIsPlaying] = useState(false);

    const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

    return (
        <div className="flex justify-center min-h-[580px] w-[325px] mx-auto bg-gray-900/5 rounded-lg border border-white/5 overflow-hidden relative">
            {!isPlaying ? (
                <div
                    className="w-full h-full flex items-center justify-center cursor-pointer group relative"
                    onClick={() => setIsPlaying(true)}
                >
                    <img
                        src={thumbnailUrl}
                        alt={`Thumbnail for ${title}`}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    // Fallback to hqdefault if maxresdefault is missing (handled via natural img behavior if 404, 
                    // but strictly standard youtube behavior doesn't guaranteed 404 on missing maxres.
                    // For simplicity assuming maxres exists for these shorts)
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <Play fill="white" className="text-white ml-1" size={32} />
                        </div>
                    </div>
                </div>
            ) : (
                <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                    title={title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full"
                ></iframe>
            )}
        </div>
    );
};

export default LazyYouTube;
