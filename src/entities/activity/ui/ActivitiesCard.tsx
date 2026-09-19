'use client';

import Image from 'next/image';
import { useState } from 'react';

import { activities } from '../model/activity.data';
import { ActivityItem } from '../model/types';
import { ActivityModal } from './ActivityModal';

export const ActivitiesCard = () => {
    const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);

    return (
        <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {activities.map((activity) => (
                    <article
                        key={activity.title}
                        onClick={() => setSelectedActivity(activity)}
                        className="cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white"
                    >
                        <div className="relative h-64 w-full bg-gray-50 sm:h-72 lg:h-80">
                            <Image
                                src={activity.image}
                                alt={activity.title}
                                fill
                                className="object-contain"
                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            />
                        </div>

                        <div className="p-4">
                            <h3 className="text-lg font-semibold text-gray-900">
                                {activity.title}
                            </h3>
                        </div>
                    </article>
                ))}
            </div>

            {selectedActivity && (
                <ActivityModal
                    activity={selectedActivity}
                    onClose={() => setSelectedActivity(null)}
                />
            )}
        </>
    );
};
