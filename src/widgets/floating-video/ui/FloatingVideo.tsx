'use client';

import { X } from 'lucide-react';
import { useState } from 'react';

export const FloatingVideo = () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) {
        return null;
    }

    return (
        <div className="fixed bottom-4 right-4 z-50 w-40 overflow-hidden rounded-lg shadow-lg sm:w-52">
            <button
                type="button"
                onClick={() => setIsVisible(false)}
                aria-label="Закрыть видео"
                className="absolute right-1 top-1 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
            >
                <X size={16} />
            </button>
            <video
                src="/videos/videoYoga.mp4"
                controls
                autoPlay
                muted
                loop
                playsInline
                className="w-full rounded-lg"
            />
        </div>
    );
};
