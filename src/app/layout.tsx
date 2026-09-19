import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { FloatingVideo } from '@/widgets/floating-video';

export const dynamic = 'force-static';

export const metadata: Metadata = {
    title: 'Студия йоги «Гармония движения»',
    description: 'Студия йоги в Тюмени',
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="ru">
            <body>
                {children}
                <FloatingVideo />
            </body>
        </html>
    );
}
