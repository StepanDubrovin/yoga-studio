import { ActivitiesCard } from '@/entities/activity';
import { PageTitle } from '@/shared/ui/PageTitle';
import { SectionWrapper } from '@/shared/ui/Wrapper';

export const ActivitiesSection = () => {
    return (
        <SectionWrapper>
            <PageTitle title="Наши занятия" subtitle="Выберите практику под ваше настроение и уровень подготовки" />

            <ActivitiesCard/>
        </SectionWrapper>
    );
};
