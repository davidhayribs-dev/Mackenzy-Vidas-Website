import React, { useState, useRef, useEffect } from 'react';
import { useFeedback } from './FeedbackContext';
import html2canvas from 'html2canvas';
import FeedbackForm from './FeedbackForm';

interface Rect {
    x: number;
    y: number;
    width: number;
    height: number;
}

const FeedbackOverlay: React.FC = () => {
    const { isFeedbackMode, setIsFeedbackMode } = useFeedback();
    const [isDrawing, setIsDrawing] = useState(false);
    const [startPoint, setStartPoint] = useState<{ x: number; y: number } | null>(null);
    const [rect, setRect] = useState<Rect | null>(null);
    const [screenshot, setScreenshot] = useState<string | null>(null);
    const [showForm, setShowForm] = useState(false);
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isFeedbackMode) {
            document.body.style.cursor = 'crosshair';
            document.body.style.overflow = 'hidden'; // Prevent scrolling while drawing
        } else {
            document.body.style.cursor = 'default';
            document.body.style.overflow = '';
            resetState();
        }
        return () => {
            document.body.style.cursor = 'default';
            document.body.style.overflow = '';
        };
    }, [isFeedbackMode]);

    const resetState = () => {
        setRect(null);
        setScreenshot(null);
        setShowForm(false);
        setIsDrawing(false);
        setStartPoint(null);
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!isFeedbackMode || showForm) return;
        setIsDrawing(true);
        setStartPoint({ x: e.clientX, y: e.clientY });
        setRect({ x: e.clientX, y: e.clientY, width: 0, height: 0 });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDrawing || !startPoint) return;

        const currentX = e.clientX;
        const currentY = e.clientY;

        const width = Math.abs(currentX - startPoint.x);
        const height = Math.abs(currentY - startPoint.y);
        const x = Math.min(currentX, startPoint.x);
        const y = Math.min(currentY, startPoint.y);

        setRect({ x, y, width, height });
    };

    const handleMouseUp = async () => {
        if (!isDrawing) return;
        setIsDrawing(false);

        if (rect && rect.width > 5 && rect.height > 5) {
            // Capture screenshot
            try {
                // Hide the overlay temporarily to capture the underlying content
                if (overlayRef.current) overlayRef.current.style.display = 'none';

                const canvas = await html2canvas(document.body, {
                    // Optimization options
                    useCORS: true,
                    allowTaint: true,
                    logging: false,
                    // Capture specific region logic
                    x: window.scrollX + rect.x,
                    y: window.scrollY + rect.y,
                    width: rect.width,
                    height: rect.height,
                    scale: window.devicePixelRatio,
                });

                if (overlayRef.current) overlayRef.current.style.display = 'block';

                const imgData = canvas.toDataURL('image/png');
                setScreenshot(imgData);
                setShowForm(true);
            } catch (error) {
                console.error("Screenshot failed:", error);
                resetState();
            }
        } else {
            // If click was too small, just reset
            resetState();
        }
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setRect(null);
        setScreenshot(null);
        // Determine if we should close feedback mode or just reset
        // Let's keep feedback mode open for more comments
    };

    if (!isFeedbackMode) return null;

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-[60] bg-black/30 touch-none"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
        >
            {/* Instructions */}
            {!isDrawing && !showForm && (
                <>
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-black/80 text-white px-6 py-3 rounded-full pointer-events-none backdrop-blur-sm shadow-lg border border-white/10">
                        <p className="font-medium text-sm">Drag to highlight an area to comment</p>
                    </div>
                    <button
                        onClick={() => setIsFeedbackMode(false)}
                        onMouseDown={(e) => e.stopPropagation()}
                        className="absolute top-6 right-6 p-3 bg-white text-black rounded-full shadow-xl hover:bg-neutral-200 transition-transform active:scale-95 z-[70] cursor-pointer"
                        title="Exit Feedback Mode"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </>
            )}

            {/* Selection Rectangle */}
            {rect && (
                <div
                    style={{
                        position: 'absolute',
                        left: rect.x,
                        top: rect.y,
                        width: rect.width,
                        height: rect.height,
                        border: '2px solid #ef4444', // Red border
                        backgroundColor: 'rgba(239, 68, 68, 0.1)', // Red tint
                        pointerEvents: 'none',
                    }}
                />
            )}

            {/* Feedback Form Modal */}
            {showForm && screenshot && (
                <div className="absolute inset-0 flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]" onMouseDown={(e) => e.stopPropagation()}>
                    <FeedbackForm
                        screenshot={screenshot}
                        rect={rect}
                        onClose={handleCloseForm}
                        onSuccess={() => {
                            handleCloseForm();
                            setIsFeedbackMode(false); // Optional: close mode after success
                        }}
                    />
                </div>
            )}
        </div>
    );
};

export default FeedbackOverlay;
