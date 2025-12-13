import { SocialProofSection as SocialProofSectionType } from '../../content/types';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface SocialProofSectionProps {
  section: SocialProofSectionType;
}

export function SocialProofSection({ section }: SocialProofSectionProps) {
  const { title, items } = section;

  return (
    <Section id={section.id} background={section.background}>
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          {title}
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, index) => (
          <Card key={index} hover className="h-full">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xl">💬</span>
              </div>
              <div className="flex-1">
                {item.author && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-foreground">{item.author}</span>
                    {item.role && (
                      <Badge variant="secondary" className="text-xs">
                        {item.role}
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </div>

            <blockquote className="text-muted-foreground mb-4 italic">
              "{item.content}"
            </blockquote>

            {item.result && (
              <div className="bg-accent/10 rounded-xl px-4 py-3">
                <p className="text-accent-foreground font-semibold text-sm">
                  📈 {item.result}
                </p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}

