import { ScheduleClass } from '@/entities/schedule/ui/ScheduleClass';

import { ScheduleItem, WeekDay } from '../model/types';

type Props = {
    day: WeekDay;
    classes: ScheduleItem[];
};

export const ScheduleDay = ({ day, classes }: Props) => {
    return (
        <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200/80 bg-[#F1ECF8]/60 px-5 py-4">
                <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-gray-900">{day}</h3>

                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#7654A8] shadow-xs">
                        {classes.length}{' '}
                        {classes.length === 1
                            ? 'занятие'
                            : classes.length < 5
                              ? 'занятия'
                              : 'занятий'}
                    </span>
                </div>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-4">
                {classes.map((item) => (
                    <ScheduleClass key={`${item.time}-${item.type}`} item={item} />
                ))}
            </div>
        </div>
    );
};
