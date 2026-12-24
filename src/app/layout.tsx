import './globals.css';

import type { Metadata } from 'next';
import { Lora, Nunito } from 'next/font/google';
import type { ReactNode } from 'react';

import { FloatingVideo } from '@/widgets/floating-video';

const nunito = Nunito({
    subsets: ['cyrillic', 'latin'],
    variable: '--font-nunito',
    display: 'swap',
});

const lora = Lora({
    subsets: ['cyrillic', 'latin'],
    variable: '--font-lora',
    display: 'swap',
});

export const dynamic = 'force-static';

export const metadata: Metadata = {
    title: 'Студия йоги «Гармония движения»',
    description: 'Студия йоги в Тюмени',
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="ru" className={`${nunito.variable} ${lora.variable}`}>
            <body className="font-sans antialiased">
                {children}
                <FloatingVideo />
            </body>
        </html>
    );
}
