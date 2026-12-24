type Props = {
    title: string;
    subtitle?: string;
};

export const PageTitle = ({ title, subtitle }: Props) => {
    return (
        <header className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
            <div className="mx-auto mb-4 h-0.5 w-12 rounded-full bg-[#9370DB]/60" />

            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
                {title}
            </h2>

            {subtitle && (
                <p className="mt-3 text-base leading-relaxed text-gray-500 sm:text-lg">
                    {subtitle}
                </p>
            )}
        </header>
    );
};
