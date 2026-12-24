'use client';

import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { SignUpClass } from '@/features/sign-up-class';
import { navItems } from '@/shared/config/navigation';
import StudioLogo from '@/shared/ui/assets/icons/Logo.webp';

export const Header = () => {
    const pathname = usePathname();
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    useEffect(() => {
        if (!isDrawerOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsDrawerOpen(false);
            }
        };

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isDrawerOpen]);

    const isItemActive = (href: string) =>
        href === '/' ? pathname === '/' : pathname?.startsWith(href);

    return (
        <>
            <header className="sticky top-0 z-30 border-b border-white/15 bg-[#9370DB]/95 shadow-sm backdrop-blur-md">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
                    <Link
                        href="/"
                        aria-label="Студия йоги «Гармония движения» — на главную"
                        className="group inline-flex items-center rounded-full bg-white p-1 shadow-sm ring-2 ring-white/30 transition-all duration-200 hover:scale-105 hover:ring-white/60"
                    >
                        <Image
                            src={StudioLogo}
                            alt="Логотип студии йоги «Гармония движения»"
                            width={40}
                            height={40}
                            priority
                            className="h-9 w-9 rounded-full object-contain sm:h-10 sm:w-10"
                        />
                    </Link>

                    <nav
                        className="hidden items-center gap-1.5 md:flex"
                        aria-label="Основная навигация"
                    >
                        {navItems.map((item) => {
                            const isActive = isItemActive(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`rounded-full px-4 py-2 text-sm font-medium uppercase tracking-wider text-white transition-all duration-200 ${
                                        isActive ? 'bg-white/20 shadow-inner' : 'hover:bg-white/15'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <button
                        type="button"
                        onClick={() => setIsDrawerOpen(true)}
                        aria-label="Открыть меню"
                        aria-expanded={isDrawerOpen}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/15 md:hidden"
                    >
                        <Menu className="h-6 w-6" />
                    </button>
                </div>
            </header>

            <div
                className={`fixed inset-0 z-50 transition-opacity duration-300 md:hidden ${
                    isDrawerOpen
                        ? 'pointer-events-auto opacity-100'
                        : 'pointer-events-none opacity-0'
                }`}
                role="dialog"
                aria-modal="true"
                aria-hidden={!isDrawerOpen}
                aria-label="Мобильное меню"
            >
                <div
                    className="absolute inset-0 bg-black/25 backdrop-blur-sm"
                    onClick={() => setIsDrawerOpen(false)}
                />

                <aside
                    className={`relative ml-auto flex h-full w-76 max-w-[84vw] flex-col rounded-l-3xl bg-gradient-to-b from-white via-white to-[#F1ECF8]/60 shadow-2xl shadow-[#7654A8]/15 transition-transform duration-300 ease-out ${
                        isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
                >
                    <div className="flex items-center justify-between border-b border-[#9370DB]/12 px-6 py-5">
                        <Link
                            href="/"
                            onClick={() => setIsDrawerOpen(false)}
                            aria-label="На главную"
                            className="inline-flex items-center rounded-full bg-white p-1 shadow-sm ring-1 ring-[#9370DB]/20 transition-transform duration-200 hover:scale-105"
                        >
                            <Image
                                src={StudioLogo}
                                alt="Логотип студии йоги «Гармония движения»"
                                width={40}
                                height={40}
                                className="h-10 w-10 rounded-full object-contain"
                            />
                        </Link>

                        <button
                            type="button"
                            onClick={() => setIsDrawerOpen(false)}
                            aria-label="Закрыть меню"
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1ECF8]/75 text-[#7654A8] transition hover:bg-[#F1ECF8]"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <nav className="flex flex-1 flex-col gap-2 px-4 py-6" aria-label="Меню">
                        {navItems.map((item) => {
                            const isActive = isItemActive(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsDrawerOpen(false)}
                                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base transition-all duration-200 ${
                                        isActive
                                            ? 'bg-[#F1ECF8] font-semibold text-[#7654A8]'
                                            : 'font-medium text-gray-700 hover:bg-[#F1ECF8]/50 hover:text-[#7654A8]'
                                    }`}
                                >
                                    <span>{item.label}</span>
                                    {isActive && (
                                        <span className="h-2 w-2 rounded-full bg-[#9370DB]" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="border-t border-[#9370DB]/12 px-6 py-6">
                        <SignUpClass />
                        <p className="mt-4 text-xs leading-relaxed text-gray-500">
                            г. Тюмень, Спасская улица, 14
                        </p>
                    </div>
                </aside>
            </div>
        </>
    );
};
