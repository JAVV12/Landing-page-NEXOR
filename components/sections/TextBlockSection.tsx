import { TextBlockSection as TextBlockSectionType } from '../../content/types';
import { Section } from '../ui/Section';

interface TextBlockSectionProps {
  section: TextBlockSectionType;
}

export function TextBlockSection({ section }: TextBlockSectionProps) {
  const { title, subtitle, content, alignment = 'left' } = section;

  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <Section id={section.id} background={section.background}>
      <div className={`max-w-4xl mx-auto ${alignmentClasses[alignment]}`}>
        {title && (
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {title}
          </h2>
        )}
        {subtitle && (
          <h3 className="text-xl text-muted-foreground mb-8">
            {subtitle}
          </h3>
        )}
        <div
          className="prose prose-lg max-w-none text-foreground"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </Section>
  );
}

