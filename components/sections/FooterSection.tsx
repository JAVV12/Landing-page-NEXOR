import { FooterSection as FooterSectionType } from '../../content/types';
import { Section } from '../ui/Section';

interface FooterSectionProps {
  section: FooterSectionType;
}

export function FooterSection({ section }: FooterSectionProps) {
  const { brand } = section;

  const currentYear = new Date().getFullYear();

  return (
    <Section id={section.id} background={section.background} className="py-8">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          {brand.logo && (
            <img
              src={brand.logo}
              alt={`${brand.name} logo`}
              className="w-8 h-8"
            />
          )}
          <span className="text-lg font-bold text-foreground">
            {brand.name}
          </span>
        </div>

        <p className="text-muted-foreground mb-4">
          {brand.tagline}
        </p>

        <div className="border-t border-border pt-6">
          <p className="text-sm text-muted-foreground">
            © {currentYear} {brand.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </Section>
  );
}

