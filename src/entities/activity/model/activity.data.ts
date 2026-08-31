import HammockYogaBeginners from '@/shared/ui/assets/images/HammockYogaBeginners.webp';
import HammockYogaIntermediate from '@/shared/ui/assets/images/HammockYogaIntermediate.webp';
import HathaYoga from '@/shared/ui/assets/images/HathaYoga.webp';
import IndividualTraining from '@/shared/ui/assets/images/IndividualTraining.webp';
import YogaNidra from '@/shared/ui/assets/images/YogaNidra.webp';

import { ActivityItem } from './types';

export const activities: ActivityItem[] = [
    {
        title: 'Йога в гамаках (для начинающих)',
        image: HammockYogaBeginners,
    },
    {
        title: 'Йога в гамаках (для продолжающих)',
        image: HammockYogaIntermediate,
    },
    {
        title: 'Йога-нидра',
        image: YogaNidra,
    },
    {
        title: 'Хатха-йога',
        image: HathaYoga,
    },
    {
        title: 'Индивидуальные тренировки',
        image: IndividualTraining,
    },
];
