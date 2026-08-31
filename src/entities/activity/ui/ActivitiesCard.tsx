import Image from 'next/image';

import { activities } from '../model/activity.data';

export const ActivitiesCard = () => {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity) => (
                <article
                    key={activity.title}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
                >
                    <div className="relative aspect-[4/3] w-full">
                        <Image
                            src={activity.image}
                            alt={activity.title}
                            fill
                            className="object-cover"
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        />
                    </div>

                    <div className="p-4">
                        <h3 className="text-lg font-semibold text-gray-900">{activity.title}</h3>
                    </div>
                </article>
            ))}
        </div>
    );
}