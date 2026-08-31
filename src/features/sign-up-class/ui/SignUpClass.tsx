import Image from 'next/image';

import MaxIcon from '@/shared/ui/assets/icons/MaxLogo.svg';
import { ContactButton } from '@/shared/ui/ContactButton';

export const SignUpClass = () => {
    return (
        <ContactButton
            href="https://t.me/+79120770429"
            icon={<Image src={MaxIcon} alt="" width={20} height={20} />}
        >
            Записаться
        </ContactButton>
    );
};
