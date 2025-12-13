import { AccordionSection as AccordionSectionType } from '../../content/types';
import { Section } from '../ui/Section';
import { Accordion } from '../ui/Accordion';

interface AccordionSectionProps {
  section: AccordionSectionType;
}

export function AccordionSection({ section }: AccordionSectionProps) {
  const { title, subtitle, objections } = section;

  const accordionItems = objections.map((objection, index) => ({
    id: `objection-${index}`,
    question: objection.question,
    answer: objection.answer,
  }));

  return (
    <Section id={section.id} background={section.background}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>

        <Accordion items={accordionItems} />
      </div>
    </Section>
  );
}

