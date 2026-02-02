import React from 'react';
import { PenTool, X } from 'lucide-react';
import { useFeedback } from './FeedbackContext';
import { motion, AnimatePresence } from 'framer-motion';

const FeedbackButton: React.FC = () => {
    const { isFeedbackMode, setIsFeedbackMode } = useFeedback();

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence mode="wait">
                <motion.button
                    key={isFeedbackMode ? 'close' : 'open'}
                    initial={{ scale: 0, rotate: 180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: -180 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsFeedbackMode(!isFeedbackMode)}
                    className={`p-4 rounded-full shadow-lg transition-colors ${isFeedbackMode
                            ? 'bg-red-500 hover:bg-red-600 text-white'
                            : 'bg-black hover:bg-neutral-800 text-white dark:bg-white dark:text-black'
                        }`}
                    aria-label={isFeedbackMode ? "Close feedback mode" : "Open feedback mode"}
                >
                    {isFeedbackMode ? <X size={24} /> : <PenTool size={24} />}
                </motion.button>
            </AnimatePresence>
        </div>
    );
};

export default FeedbackButton;
