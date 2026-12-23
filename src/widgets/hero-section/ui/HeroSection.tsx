import Image from 'next/image';

import MaxIcon from '@/shared/ui/assets/icons/MaxLogo.svg';
import HeroImage from '@/shared/ui/assets/images/HeroImage.webp';
import { ContactButton } from '@/shared/ui/ContactButton';

export const HeroSection = () => {
    return (
        <section className="relative w-full overflow-hidden">
            <div className="relative min-h-[70vh] sm:min-h-[64vh] lg:min-h-[72vh]">
                <Image
                    src={HeroImage}
                    alt="Студия йоги"
                    fill
                    priority
                    className="object-cover object-[center_20%] sm:object-[center_10%] lg:object-[center_5%]"
                    sizes="100vw"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/60 to-black/70" />

                <div className="absolute inset-0 flex items-center">
                    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                        <div className="mx-auto max-w-1xl text-center">
                            <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-6xl">
                                Студия йоги «Гармония движения»
                            </h1>

                            <p className="mt-4 text-base text-white/90 sm:text-lg lg:text-xl">
                                Здоровье и хорошее настроение вместе с нами
                            </p>

                            <div className="mt-6 flex justify-center">
                                <ContactButton
                                    href="https://max.ru/u/f9LHodD0cOIKwFrKzIRPJ8KPJHkdgERrkcvCRRhYyigGEvs01CI-eGoRQ30"
                                    icon={<Image src={MaxIcon} alt="" width={20} height={20} />}
                                >
                                    Записаться
                                </ContactButton>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
