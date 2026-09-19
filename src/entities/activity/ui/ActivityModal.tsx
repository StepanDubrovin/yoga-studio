import { X } from 'lucide-react';

import { ActivityItem } from '../model/types';

type Props = {
    activity: ActivityItem;
    onClose: () => void;
};

export const ActivityModal = ({ activity, onClose }: Props) => {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={onClose}
        >
            <div
                className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-xl text-white transition hover:bg-black/70"
                >
                    <X />
                </button>

                <div className="p-6 pt-12">
                    <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
                        {activity.title}
                    </h2>

                    <p className="mt-3 text-sm text-gray-700 sm:text-base">
                        {activity.description}
                    </p>

                    {activity.benefits && activity.benefits.length > 0 && (
                        <>
                            <h3 className="mt-4 text-base font-semibold text-gray-900 sm:text-lg">
                                Преимущества
                            </h3>
                            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700 sm:text-base">
                                {activity.benefits.map((benefit) => (
                                    <li key={benefit}>{benefit}</li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
