import type { ReactNode } from 'react';

export const SectionWrapper = ({ children }: { children: ReactNode }) => {
    return <section className="w-full px-4 py-6 sm:px-6 md:py-8">{children}</section>;
};
