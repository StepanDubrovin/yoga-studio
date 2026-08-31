import { HeartPulse, ShieldCheck, Sparkles } from 'lucide-react';

import { AdvantageItem } from './types';

export const advantages: AdvantageItem[] = [
    {
        title: 'Комфорт',
        icon: Sparkles,
    },
    {
        title: 'Квалификация инструкторов',
        icon: ShieldCheck,
    },
    {
        title: 'Укрепление здоровья',
        icon: HeartPulse,
    },
];