import Image from 'next/image';

import MaxIcon from '@/shared/ui/assets/icons/MaxLogo.svg';
import { ContactButton } from '@/shared/ui/ContactButton';

export const SignUpClass = () => {
    return (
        <ContactButton
            href="https://max.ru/u/f9LHodD0cOIKwFrKzIRPJ8KPJHkdgERrkcvCRRhYyigGEvs01CI-eGoRQ30"
            icon={<Image src={MaxIcon} alt="" width={20} height={20} />}
        >
            Записаться
        </ContactButton>
    );
};
