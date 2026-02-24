
import React, { useState } from 'react';
import feedbackData from '../data/feedback_backup.json';
import { Eye, ExternalLink } from 'lucide-react';

const FeedbackRecovery: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // Helper to get local image path
    const getLocalImagePath = (imageUrl: string) => {
        try {
            const url = new URL(imageUrl);
            const pathname = url.pathname;
            const basename = pathname.substring(pathname.lastIndexOf('/') + 1);
            let filename = decodeURIComponent(basename).split('/').pop();
            if (filename) {
                // Sanitize filename same as script
                filename = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
                return `/feedback_images/${filename}`;
            }
        } catch (e) {
            console.error("Error parsing URL", e);
        }
        return imageUrl;
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Feedback Recovery Viewer</h1>
                        <p className="text-gray-600 mt-2">
                            Viewing {feedbackData.length} recovered items.
                            Images are loaded from local backup if available.
                        </p>
                    </div>
                    <a href="/" className="text-blue-600 hover:underline">Back to Home</a>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {feedbackData.map((item) => {
                        const localSrc = getLocalImagePath(item.imageUrl);

                        return (
                            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                                <div
                                    className="h-48 bg-gray-100 relative group cursor-pointer border-b border-gray-100"
                                    onClick={() => setSelectedImage(localSrc)}
                                >
                                    <img
                                        src={localSrc}
                                        alt={`Feedback ${item.id}`}
                                        className="w-full h-full object-contain p-2"
                                        onError={(e) => {
                                            // Fallback to remote if local fails (or show error placeholder)
                                            if ((e.target as HTMLImageElement).src !== item.imageUrl) {
                                                (e.target as HTMLImageElement).src = item.imageUrl;
                                            }
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <Eye className="text-gray-800" />
                                    </div>
                                </div>

                                <div className="p-4 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                            {new Date(item.createdAt.seconds * 1000).toLocaleDateString()}
                                        </span>
                                        <a
                                            href={item.imageUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-gray-400 hover:text-blue-600"
                                            title="Open original URL"
                                        >
                                            <ExternalLink size={14} />
                                        </a>
                                    </div>

                                    <h3 className="font-semibold text-gray-900 mb-1">{item.name || 'Anonymous'}</h3>
                                    <p className="text-gray-600 text-sm flex-1">{item.comment}</p>

                                    <div className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-400 font-mono truncate">
                                        ID: {item.id}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <img
                        src={selectedImage}
                        alt="Full size"
                        className="max-w-full max-h-[90vh] object-contain rounded"
                    />
                    <button
                        className="absolute top-4 right-4 text-white hover:text-gray-300"
                        onClick={() => setSelectedImage(null)}
                    >
                        Close
                    </button>
                </div>
            )}
        </div>
    );
};

export default FeedbackRecovery;
