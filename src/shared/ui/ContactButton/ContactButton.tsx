import { ContactButtonProps } from './types';

export const ContactButton = ({ href, icon, children }: ContactButtonProps) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="
        inline-flex w-fit items-center gap-2.5
        rounded-full bg-[#9370DB] px-7 py-3.5
        text-sm font-semibold tracking-wide text-white shadow-md shadow-[#9370DB]/25
        transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7f5fc1] hover:shadow-lg hover:shadow-[#9370DB]/35
        active:translate-y-0
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9370DB] focus-visible:ring-offset-2
      "
        >
            <span>{children}</span>
            {icon}
        </a>
    );
};
