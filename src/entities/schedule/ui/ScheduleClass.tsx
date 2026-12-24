import { Clock } from 'lucide-react';

import { ScheduleItem } from '@/entities/schedule/model/types';

type Props = { item: ScheduleItem };

export const ScheduleClass = ({ item }: Props) => {
    return (
        <div className="rounded-xl border border-gray-100 border-l-2 border-l-[#9370DB] bg-gray-50/80 p-3.5 transition-colors duration-200 hover:bg-[#F1ECF8]/45">
            <div className="flex flex-col">
                <p className="inline-flex items-center gap-1.5 text-sm font-bold tabular-nums text-[#7654A8]">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.time}</span>
                </p>

                <p className="mt-1.5 text-sm leading-snug text-gray-700">{item.type}</p>
            </div>
        </div>
    );
};
