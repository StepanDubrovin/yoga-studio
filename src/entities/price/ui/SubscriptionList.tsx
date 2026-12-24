import { SubscriptionItem } from '@/entities/price';

type Props = { items: SubscriptionItem[] };

export const SubscriptionList = ({ items }: Props) => {
    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            {items.map((item, index) => (
                <div
                    key={item.id}
                    className={`transition-colors hover:bg-gray-50/70 ${
                        index > 0 ? 'border-t border-gray-200' : ''
                    }`}
                >
                    <div className="grid items-center gap-4 p-5 md:grid-cols-[1.35fr_2fr] md:p-6">
                        <div>
                            <h3 className="font-serif text-2xl font-semibold leading-snug text-gray-900">
                                {item.title}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">{item.subtitle}</p>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                            {item.prices.map(([count, price], priceIndex) => {
                                const isBestValue = priceIndex === 2;

                                return (
                                    <div
                                        key={`${item.id}-${count}`}
                                        className={`relative rounded-xl p-3.5 transition-transform duration-200 ${
                                            isBestValue
                                                ? 'bg-[#9370DB] text-white shadow-sm shadow-[#9370DB]/25'
                                                : 'border border-gray-200/80 bg-gray-50 text-gray-900'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between gap-1">
                                            <p
                                                className={`text-xs font-medium ${
                                                    isBestValue ? 'text-white/85' : 'text-gray-500'
                                                }`}
                                            >
                                                {count}
                                            </p>
                                            {isBestValue && (
                                                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold text-white">
                                                    Выгодно
                                                </span>
                                            )}
                                        </div>
                                        <p className="mt-1.5 text-base font-bold tabular-nums">
                                            {price}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
