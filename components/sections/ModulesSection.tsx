import { ModulesSection as ModulesSectionType } from '../../content/types';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface ModulesSectionProps {
  section: ModulesSectionType;
}

export function ModulesSection({ section }: ModulesSectionProps) {
  const { title, subtitle, modules } = section;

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

      <div className="space-y-6">
        {modules.map((module, index) => (
          <Card key={index} hover className="p-8">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">
                    {index + 1}
                  </span>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-xl font-bold text-foreground">
                    {module.title}
                  </h3>
                  {module.duration && (
                    <Badge variant="secondary">
                      {module.duration}
                    </Badge>
                  )}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {module.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

