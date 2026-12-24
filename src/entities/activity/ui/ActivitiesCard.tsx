'use client';

import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import { activities } from '../model/activity.data';
import { ActivityItem } from '../model/types';
import { ActivityModal } from './ActivityModal';

export const ActivitiesCard = () => {
    const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);

    return (
        <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {activities.map((activity) => (
                    <article
                        key={activity.title}
                        onClick={() => setSelectedActivity(activity)}
                        className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#9370DB]/40 hover:shadow-lg"
                    >
                        <div className="relative h-64 w-full overflow-hidden bg-gray-50 sm:h-72">
                            <Image
                                src={activity.image}
                                alt={activity.title}
                                fill
                                className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            />
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-5">
                            <div>
                                <h3 className="font-serif text-2xl font-semibold leading-snug text-gray-900">
                                    {activity.title}
                                </h3>
                                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-500">
                                    {activity.description}
                                </p>
                            </div>

                            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#7654A8] transition-colors group-hover:text-[#9370DB]">
                                Подробнее
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                            </span>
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
