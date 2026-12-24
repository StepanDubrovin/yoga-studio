'use client';

import { Play, X } from 'lucide-react';
import { useState } from 'react';

export const FloatingVideo = () => {
    const [isOpen, setIsOpen] = useState(true);

    if (!isOpen) {
        return (
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Открыть видео студии"
                className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#9370DB] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#9370DB]/30 ring-2 ring-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7f5fc1] hover:shadow-xl sm:bottom-5 sm:right-5"
            >
                <Play className="h-4 w-4 fill-current" />
                <span>Видео</span>
            </button>
        );
    }

    return (
        <div className="fixed bottom-4 right-4 z-40 w-36 overflow-hidden rounded-2xl bg-black shadow-xl ring-2 ring-white/80 transition-transform duration-300 hover:scale-[1.02] sm:bottom-5 sm:right-5 sm:w-48">
            <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Свернуть видео"
                className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/75"
            >
                <X size={15} />
            </button>
            <video
                src="/videos/videoYoga.mp4"
                controls
                autoPlay
                muted
                loop
                playsInline
                className="block w-full"
            />
        </div>
    );
};
