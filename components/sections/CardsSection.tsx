import { CardsSection as CardsSectionType } from '../../content/types';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';

interface CardsSectionProps {
  section: CardsSectionType;
}

export function CardsSection({ section }: { section: CardsSectionType }) {
  const { title, subtitle, items } = section;

  return (
    <Section id={section.id} background={section.background}>
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {items.map((item, index) => (
          <Card key={index} hover className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <span className="text-3xl">{index + 1}</span>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4">
              {item.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
