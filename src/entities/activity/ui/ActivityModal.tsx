'use client';

import { Check, X } from 'lucide-react';
import { useEffect } from 'react';

import { SignUpClass } from '@/features/sign-up-class';

import { ActivityItem } from '../model/types';

type Props = {
    activity: ActivityItem;
    onClose: () => void;
};

export const ActivityModal = ({ activity, onClose }: Props) => {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="activity-modal-title"
        >
            <div
                className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-gray-200 bg-white shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Закрыть"
                    className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-[#F1ECF8] hover:text-[#7654A8]"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="p-6 sm:p-8">
                    <div className="mb-3 h-0.5 w-10 rounded-full bg-[#9370DB]/60" />

                    <h2
                        id="activity-modal-title"
                        className="pr-8 font-serif text-2xl font-semibold leading-tight text-gray-900 sm:text-3xl"
                    >
                        {activity.title}
                    </h2>

                    <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                        {activity.description}
                    </p>

                    {activity.benefits && activity.benefits.length > 0 && (
                        <div className="mt-6 rounded-2xl bg-[#F1ECF8]/55 p-5">
                            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#7654A8]">
                                Преимущества практики
                            </h3>
                            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-gray-700">
                                {activity.benefits.map((benefit) => (
                                    <li key={benefit} className="flex items-start gap-2.5">
                                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9370DB]/15 text-[#7654A8]">
                                            <Check className="h-3.5 w-3.5" />
                                        </span>
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="mt-6 flex justify-start">
                        <SignUpClass />
                    </div>
                </div>
            </div>
        </div>
    );
};
