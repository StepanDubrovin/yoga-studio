import { SinglePriceItem } from '../model/types';

type Props = { item: SinglePriceItem };

export const SinglePriceCard = ({ item }: Props) => {
    const isTrial = item.id === 'trial';

    return (
        <article
            className={`rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9370DB]/40 hover:shadow-md ${
                isTrial ? 'border-[#9370DB]/35 bg-[#F1ECF8]/45' : 'border-gray-200 bg-white'
            }`}
        >
            <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-gray-600">{item.label}</p>
                {isTrial && (
                    <span className="rounded-full bg-[#9370DB] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        Старт
                    </span>
                )}
            </div>
            <p className="mt-2.5 text-2xl font-bold tabular-nums text-gray-900">{item.price}</p>
        </article>
    );
};
