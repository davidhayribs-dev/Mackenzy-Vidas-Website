import React, { useState } from 'react';
import { db, storage } from '../../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { useFeedback } from './FeedbackContext';
import { X, Loader2 } from 'lucide-react';

interface FeedbackFormProps {
    screenshot: string;
    rect: any;
    onClose: () => void;
    onSuccess: () => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ screenshot, onClose, onSuccess }) => {
    const { feedbackUser, setFeedbackUser } = useFeedback();
    const [comment, setComment] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!comment) {
            setError('Please enter a comment');
            return;
        }

        setIsSubmitting(true);
        setError('');

        try {
            // 1. Upload screenshot to Firebase Storage
            const timestamp = Date.now();
            const storageRef = ref(storage, `feedback/screenshot_${timestamp}.png`);

            await uploadString(storageRef, screenshot, 'data_url');
            const imageUrl = await getDownloadURL(storageRef);

            // 2. Add document to Firestore
            await addDoc(collection(db, 'feedback'), {
                name: feedbackUser || 'Anonymous',
                comment: comment,
                imageUrl: imageUrl,
                createdAt: serverTimestamp(),
            });

            onSuccess();
        } catch (err: any) {
            console.error('Error submitting feedback:', err);
            setError(`Failed to submit: ${err.message || 'Unknown error'}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-4 border-b dark:border-neutral-800">
                <h3 className="font-semibold text-lg dark:text-white">Submit Feedback</h3>
                <button onClick={onClose} className="text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white">
                    <X size={20} />
                </button>
            </div>

            <div className="p-4 space-y-4">
                {/* Screenshot Preview */}
                <div className="rounded-lg border dark:border-neutral-800 overflow-hidden bg-neutral-100 dark:bg-neutral-950">
                    <img src={screenshot} alt="Screenshot preview" className="w-full h-auto max-h-48 object-contain" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Comment</label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg text-neutral-900 dark:bg-neutral-800 dark:border-neutral-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none"
                            placeholder="Describe the change..."
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-4 py-2 text-sm font-medium bg-black text-white dark:bg-white dark:text-black rounded-lg hover:bg-neutral-800 dark:hover:bg-gray-200 transition-colors flex items-center gap-2 disabled:opacity-50"
                        >
                            {isSubmitting ? <><Loader2 className="animate-spin" size={16} /> Submitting...</> : 'Submit Feedback'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FeedbackForm;
