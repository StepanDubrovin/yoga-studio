import Image from 'next/image';
import Link from 'next/link';

import MaxIcon from '@/shared/ui/assets/icons/MaxLogo.svg';
import HeroImage from '@/shared/ui/assets/images/HeroImage.webp';
import { ContactButton } from '@/shared/ui/ContactButton';

export const HeroSection = () => {
    return (
        <section className="relative w-full overflow-hidden">
            <div className="relative min-h-[76vh] sm:min-h-[72vh] lg:min-h-[78vh]">
                <Image
                    src={HeroImage}
                    alt="Студия йоги"
                    fill
                    priority
                    className="object-cover object-[center_20%] sm:object-[center_10%] lg:object-[center_5%]"
                    sizes="100vw"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/55 to-black/75" />

                <div className="absolute inset-0 flex items-center">
                    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                        <div className="mx-auto max-w-3xl text-center">
                            <p className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/95 backdrop-blur-sm">
                                г. Тюмень · Спасская, 14
                            </p>

                            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-7xl">
                                Студия йоги «Гармония движения»
                            </h1>

                            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
                                Здоровье, гибкость и спокойствие в уютном пространстве для практики
                            </p>

                            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                                <ContactButton
                                    href="https://max.ru/u/f9LHodD0cOIKwFrKzIRPJ8KPJHkdgERrkcvCRRhYyigGEvs01CI-eGoRQ30"
                                    icon={<Image src={MaxIcon} alt="" width={20} height={20} />}
                                >
                                    Записаться
                                </ContactButton>

                                <Link
                                    href="/schedule"
                                    className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/20"
                                >
                                    Расписание
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
