import { PricingSection as PricingSectionType } from '../../content/types';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface PricingSectionProps {
  section: PricingSectionType;
}

export function PricingSection({ section }: PricingSectionProps) {
  const { title, subtitle, plans } = section;
  const isSinglePlan = plans.length === 1;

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

      <div className={`grid gap-8 ${isSinglePlan ? 'max-w-md mx-auto' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
        {plans.map((plan, index) => (
          <Card
            key={index}
            hover={!isSinglePlan}
            className={`relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge variant="default" className="px-4 py-1">
                  Más Popular
                </Badge>
              </div>
            )}

            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                {plan.name}
              </h3>

              <div className="mb-6">
                {plan.originalPrice && (
                  <p className="text-muted-foreground line-through text-lg mb-1">
                    {plan.originalPrice}
                  </p>
                )}
                <p className="text-4xl font-bold text-primary">
                  {plan.price}
                </p>
              </div>

              <ul className="space-y-3 mb-8 text-left">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-muted-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? 'primary' : 'outline'}
                size="lg"
                className="w-full"
                href={plan.checkoutUrl || '#contact'}
              >
                {plan.cta}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

