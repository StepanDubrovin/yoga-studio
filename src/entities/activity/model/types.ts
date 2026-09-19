import type { StaticImageData } from 'next/image';

export interface ActivityItem {
    title: string;
    image: StaticImageData;
    description: string;
    benefits?: string[];
}
