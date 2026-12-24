import { PageTitle } from '@/shared/ui/PageTitle';
import { SectionWrapper } from '@/shared/ui/Wrapper';

import { advantages } from '../model/advantage.data';

export const AboutCenter = () => {
    return (
        <SectionWrapper>
            <PageTitle
                title="Почему выбирают нас"
                subtitle="Создаём комфортные условия для регулярной и бережной практики"
            />

            <ol className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3 md:gap-7">
                {advantages.map(({ title, icon: Icon }, index) => {
                    return (
                        <li key={title} className="relative">
                            <article className="group relative flex h-full flex-col items-center rounded-2xl border border-gray-200 bg-white px-6 py-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#9370DB]/40 hover:shadow-md">
                                <span className="absolute right-5 top-4 font-serif text-sm font-medium text-[#7654A8]/50">
                                    0{index + 1}
                                </span>

                                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1ECF8] text-[#7654A8] transition-colors duration-300 group-hover:bg-[#9370DB] group-hover:text-white">
                                    <Icon className="h-6 w-6" />
                                </div>

                                <h3 className="font-serif text-2xl font-semibold leading-snug text-gray-900">
                                    {title}
                                </h3>
                            </article>
                        </li>
                    );
                })}
            </ol>
        </SectionWrapper>
    );
};
