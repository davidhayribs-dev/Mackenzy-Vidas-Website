import React, { createContext, useContext, useState, ReactNode } from 'react';

interface FeedbackContextType {
    isFeedbackMode: boolean;
    setIsFeedbackMode: (value: boolean) => void;
    isDrawing: boolean;
    setIsDrawing: (value: boolean) => void;
    feedbackUser: string;
    setFeedbackUser: (name: string) => void;
}

const FeedbackContext = createContext<FeedbackContextType | undefined>(undefined);

export const FeedbackProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isFeedbackMode, setIsFeedbackMode] = useState(false);
    const [isDrawing, setIsDrawing] = useState(false);
    const [feedbackUser, setFeedbackUser] = useState('');

    return (
        <FeedbackContext.Provider
            value={{
                isFeedbackMode,
                setIsFeedbackMode,
                isDrawing,
                setIsDrawing,
                feedbackUser,
                setFeedbackUser,
            }}
        >
            {children}
        </FeedbackContext.Provider>
    );
};

export const useFeedback = () => {
    const context = useContext(FeedbackContext);
    if (context === undefined) {
        throw new Error('useFeedback must be used within a FeedbackProvider');
    }
    return context;
};
