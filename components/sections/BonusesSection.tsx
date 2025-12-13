import { BonusesSection as BonusesSectionType } from '../../content/types';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface BonusesSectionProps {
  section: BonusesSectionType;
}

export function BonusesSection({ section }: BonusesSectionProps) {
  const { title, subtitle, bonuses } = section;

  const totalValue = bonuses
    .map(bonus => bonus.value)
    .filter(Boolean)
    .reduce((total, value) => {
      const numericValue = parseFloat(value!.replace(/[^0-9.]/g, ''));
      return total + (isNaN(numericValue) ? 0 : numericValue);
    }, 0);

  return (
    <Section id={section.id} background={section.background}>
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            {subtitle}
          </p>
        )}
        {totalValue > 0 && (
          <Badge variant="accent" className="text-lg px-6 py-2">
            Valor Total: ${totalValue.toLocaleString()}
          </Badge>
        )}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bonuses.map((bonus, index) => (
          <Card key={index} hover className="relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <Badge variant="accent" className="text-xs">
                BONUS {index + 1}
              </Badge>
            </div>

            <div className="pt-12">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <span className="text-xl">🎁</span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-3">
                {bonus.title}
              </h3>

              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {bonus.description}
              </p>

              {bonus.value && (
                <div className="bg-accent/10 rounded-xl px-4 py-2">
                  <p className="text-accent-foreground font-semibold text-sm">
                    Valor: {bonus.value}
                  </p>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

