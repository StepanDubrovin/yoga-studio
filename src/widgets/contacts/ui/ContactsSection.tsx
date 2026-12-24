import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

import MaxIcon from '@/shared/ui/assets/icons/MaxLogo.svg';
import { PageTitle } from '@/shared/ui/PageTitle';
import { SectionWrapper } from '@/shared/ui/Wrapper';

export const ContactsSection = () => {
    return (
        <SectionWrapper>
            <PageTitle
                title="Контакты"
                subtitle="Свяжитесь с нами удобным способом или приходите в нашу студию"
            />

            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3">
                <a
                    href="https://go.2gis.com/Tr8GK"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#9370DB]/40 hover:shadow-md"
                >
                    <div>
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1ECF8] text-[#7654A8]">
                            <MapPin className="h-5 w-5" />
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-gray-900">Адрес</h3>
                        <p className="mt-2 text-sm leading-relaxed text-gray-600">
                            г. Тюмень
                            <br />
                            Спасская улица, 14
                        </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#7654A8] transition-colors group-hover:text-[#9370DB]">
                        Открыть в 2ГИС
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                </a>

                <a
                    href="tel:+79120770429"
                    className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#9370DB]/40 hover:shadow-md"
                >
                    <div>
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1ECF8] text-[#7654A8]">
                            <Phone className="h-5 w-5" />
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-gray-900">Телефон</h3>
                        <p className="mt-2 text-sm font-medium text-gray-700">+7 (912) 077-04-29</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#7654A8] transition-colors group-hover:text-[#9370DB]">
                        Позвонить
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                </a>

                <a
                    href="https://max.ru/u/f9LHodD0cOIKwFrKzIRPJ8KPJHkdgERrkcvCRRhYyigGEvs01CI-eGoRQ30"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#9370DB]/40 hover:shadow-md"
                >
                    <div>
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#9370DB]">
                            <Image src={MaxIcon} alt="" width={22} height={22} />
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-gray-900">MAX</h3>
                        <p className="mt-2 text-sm leading-relaxed text-gray-600">
                            Быстрая запись на занятия и ответы на вопросы
                        </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#7654A8] transition-colors group-hover:text-[#9370DB]">
                        Написать в MAX
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                </a>
            </div>
        </SectionWrapper>
    );
};
