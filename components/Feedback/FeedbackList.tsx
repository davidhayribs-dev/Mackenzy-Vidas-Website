import React, { useEffect, useState } from 'react';
import { db } from '../../services/firebase';
import { collection, query, orderBy, onSnapshot, Timestamp } from 'firebase/firestore';
import { X, Eye } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface FeedbackItem {
    id: string;
    name: string;
    comment: string;
    imageUrl: string;
    createdAt: Timestamp;
}

const FeedbackList: React.FC = () => {
    const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    useEffect(() => {
        const q = query(collection(db, 'feedback'), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const items: FeedbackItem[] = [];
            snapshot.forEach((doc) => {
                items.push({ id: doc.id, ...doc.data() } as FeedbackItem);
            });
            setFeedback(items);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    if (loading) {
        return <div className="p-4 text-center text-gray-500">Loading feedback...</div>;
    }

    if (feedback.length === 0) {
        return null;
    }

    return (
        <div className="w-full max-w-7xl mx-auto px-6 py-12 border-t border-gray-200 dark:border-neutral-800">
            <h2 className="text-2xl font-bold mb-8 dark:text-white">Feedback & Modification Requests</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {feedback.map((item) => (
                    <div key={item.id} className="bg-white dark:bg-neutral-900 border dark:border-neutral-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-4">
                            <div
                                className="w-24 h-24 bg-neutral-100 dark:bg-neutral-800 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer group relative"
                                onClick={() => setSelectedImage(item.imageUrl)}
                            >
                                <img src={item.imageUrl} alt="Feedback Screenshot" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Eye className="text-white" size={20} />
                                </div>
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <h4 className="font-semibold dark:text-white truncate">{item.name}</h4>
                                    <span className="text-xs text-gray-500">
                                        {item.createdAt?.toDate().toLocaleDateString()}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">{item.comment}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Image Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={32} />
                        </button>
                        <img
                            src={selectedImage}
                            alt="Full size screenshot"
                            className="max-w-full max-h-[90vh] object-contain rounded-lg"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FeedbackList;
