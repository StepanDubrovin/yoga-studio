import type { ReactNode } from 'react';

export const SectionWrapper = ({ children }: { children: ReactNode }) => {
    return (
        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:py-20">
            {children}
        </section>
    );
};
