import { Section } from '../../content/types';
import { HeroSection } from './HeroSection';
import { SocialProofSection } from './SocialProofSection';
import { CardsSection } from './CardsSection';
import { TextBlockSection } from './TextBlockSection';
import { ModulesSection } from './ModulesSection';
import { BonusesSection } from './BonusesSection';
import { PricingSection } from './PricingSection';
import { AccordionSection } from './AccordionSection';
import { ContactSection } from './ContactSection';
import { FooterSection } from './FooterSection';

interface SectionRendererProps {
  section: Section;
}

export function SectionRenderer({ section }: SectionRendererProps) {
  switch (section.type) {
    case 'hero':
      return <HeroSection section={section} />;
    case 'social-proof':
      return <SocialProofSection section={section} />;
    case 'cards':
      return <CardsSection section={section} />;
    case 'text-block':
      return <TextBlockSection section={section} />;
    case 'modules':
      return <ModulesSection section={section} />;
    case 'bonuses':
      return <BonusesSection section={section} />;
    case 'pricing':
      return <PricingSection section={section} />;
    case 'stats':
      // TODO: Implementar StatsSection cuando se defina
      return null;
    case 'accordion':
      return <AccordionSection section={section} />;
    case 'contact':
      return <ContactSection section={section} />;
    case 'footer':
      return <FooterSection section={section} />;
    default:
      console.warn(`Unknown section type: ${(section as any).type}`);
      return null;
  }
}

