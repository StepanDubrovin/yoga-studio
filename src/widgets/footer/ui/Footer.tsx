import Link from 'next/link';

const navLinks = [
    { label: 'Главная', href: '/' },
    { label: 'Занятия', href: '/classes' },
    { label: 'Расписание', href: '/schedule' },
    { label: 'Прайс', href: '/price' },
] as const;

export const Footer = () => {
    return (
        <footer className="mt-auto w-full bg-[#9370DB] text-white">
            <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:py-12">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-12">
                    <section>
                        <h3 className="font-serif text-2xl font-semibold tracking-wide">
                            Гармония движения
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/85">
                            Центр йоги и здоровья в Тюмени. Предлагаем занятия для укрепления
                            здоровья, гибкости и внутреннего равновесия.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xs font-semibold uppercase tracking-widest text-white/75">
                            Навигация
                        </h3>
                        <nav className="mt-3 space-y-2">
                            {navLinks.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="block w-fit text-sm text-white/90 transition-colors hover:text-white hover:underline underline-offset-4"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </section>

                    <section>
                        <h3 className="text-xs font-semibold uppercase tracking-widest text-white/75">
                            Контакты
                        </h3>
                        <div className="mt-3 space-y-2 text-sm text-white/90">
                            <p>г. Тюмень, Спасская улица, 14</p>
                            <a
                                href="tel:+79120770429"
                                className="block w-fit transition-colors hover:text-white hover:underline underline-offset-4"
                            >
                                +7 (912) 077-04-29
                            </a>
                            <a
                                href="https://max.ru/u/f9LHodD0cOIKwFrKzIRPJ8KPJHkdgERrkcvCRRhYyigGEvs01CI-eGoRQ30"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-fit transition-colors hover:text-white hover:underline underline-offset-4"
                            >
                                Написать в MAX
                            </a>
                        </div>
                    </section>
                </div>

                <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-white/70 sm:text-left">
                    © Студия йоги «Гармония движения»
                </div>
            </div>
        </footer>
    );
};
