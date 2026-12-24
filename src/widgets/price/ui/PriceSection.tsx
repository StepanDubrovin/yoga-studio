import { SinglePriceCard, singlePrices, SubscriptionList, subscriptions } from '@/entities/price';
import { SignUpClass } from '@/features/sign-up-class';
import { PageTitle } from '@/shared/ui/PageTitle';
import { SectionWrapper } from '@/shared/ui/Wrapper';

export const PriceSection = () => {
    return (
        <SectionWrapper>
            <PageTitle
                title="Выберите свой формат"
                subtitle="Разовые занятия и абонементы для регулярных тренировок"
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_2fr] lg:items-start">
                <div>
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#7654A8]">
                        Разовые и индивидуальные
                    </h3>
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:grid-cols-1">
                        {singlePrices.map((item) => (
                            <SinglePriceCard key={item.id} item={item} />
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#7654A8]">
                        Абонементы
                    </h3>
                    <SubscriptionList items={subscriptions} />
                </div>
            </div>

            <div className="mt-10 flex justify-center">
                <SignUpClass />
            </div>
        </SectionWrapper>
    );
};
