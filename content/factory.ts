import {
  ContentInputs,
  Section,
  HeroSection,
  SocialProofSection,
  CardsSection,
  ModulesSection,
  BonusesSection,
  PricingSection,
  AccordionSection,
  ContactSection,
  FooterSection,
} from './types';
import { defaultSections } from './presets';
import { getCopyPack } from './copyModes';

/**
 * Factory que construye secciones específicas basadas en los inputs
 */
export class SectionFactory {
  constructor(private inputs: ContentInputs) {}

  /**
   * Construye una sección Hero completa
   */
  buildHeroSection(): HeroSection {
    const copyPack = getCopyPack(this.inputs.copyMode);

    return {
      id: 'hero',
      type: 'hero',
      offer: this.inputs.offer,
      pains: this.inputs.pains,
      cta: {
        primary: copyPack.sections.hero.ctaPrimary,
        secondary: copyPack.sections.hero.ctaSecondary,
        anchor: '#pricing',
      },
      background: 'default',
    };
  }

  /**
   * Construye una sección Social Proof
   */
  buildSocialProofSection(): SocialProofSection {
    const copyPack = getCopyPack(this.inputs.copyMode);

    return {
      id: 'social-proof',
      type: 'social-proof',
      title: copyPack.sections.socialProof.title,
      items: this.inputs.socialProof,
      background: 'muted',
    };
  }

  /**
   * Construye una sección Cards con soluciones
   */
  buildCardsSection(): CardsSection {
    return {
      id: 'cards',
      type: 'cards',
      title: 'Las 3 Soluciones Principales',
      subtitle: 'Método probado paso a paso',
      items: this.inputs.solutions,
      background: 'default',
    };
  }

  /**
   * Construye una sección Modules si existen módulos
   */
  buildModulesSection(): ModulesSection | null {
    if (!this.inputs.modules || this.inputs.modules.length === 0) {
      return null;
    }

    const copyPack = getCopyPack(this.inputs.copyMode);

    return {
      id: 'modules',
      type: 'modules',
      title: copyPack.sections.modules.title,
      modules: this.inputs.modules,
      background: 'muted',
    };
  }

  /**
   * Construye una sección Bonuses si existen bonos
   */
  buildBonusesSection(): BonusesSection | null {
    if (!this.inputs.bonuses || this.inputs.bonuses.length === 0) {
      return null;
    }

    const copyPack = getCopyPack(this.inputs.copyMode);

    return {
      id: 'bonuses',
      type: 'bonuses',
      title: copyPack.sections.bonuses.title,
      bonuses: this.inputs.bonuses,
      background: 'accent',
    };
  }

  /**
   * Construye una sección Pricing
   */
  buildPricingSection(): PricingSection {
    const copyPack = getCopyPack(this.inputs.copyMode);

    return {
      id: 'pricing',
      type: 'pricing',
      title: copyPack.sections.pricing.title,
      subtitle: copyPack.sections.pricing.subtitle,
      plans: this.inputs.plans,
      background: 'default',
    };
  }

  /**
   * Construye una sección Accordion si existen objeciones
   */
  buildAccordionSection(): AccordionSection | null {
    if (!this.inputs.objections || this.inputs.objections.length === 0) {
      return null;
    }

    const copyPack = getCopyPack(this.inputs.copyMode);

    return {
      id: 'accordion',
      type: 'accordion',
      title: copyPack.sections.objections.title,
      objections: this.inputs.objections,
      background: 'muted',
    };
  }

  /**
   * Construye una sección Contact
   */
  buildContactSection(): ContactSection {
    const copyPack = getCopyPack(this.inputs.copyMode);

    return {
      id: 'contact',
      type: 'contact',
      title: copyPack.sections.contact.title,
      message: copyPack.sections.contact.message,
      channels: this.inputs.contact,
      background: 'accent',
    };
  }

  /**
   * Construye una sección Footer
   */
  buildFooterSection(): FooterSection {
    return {
      id: 'footer',
      type: 'footer',
      brand: this.inputs.brand,
      background: 'default',
    };
  }

  /**
   * Construye todas las secciones basadas en los presets
   */
  buildAllSections(): Section[] {
    const sections: Section[] = [];

    // Hero - siempre presente
    sections.push(this.buildHeroSection());

    // Social Proof - siempre presente
    sections.push(this.buildSocialProofSection());

    // Cards - siempre presente
    sections.push(this.buildCardsSection());

    // Modules - condicional
    const modulesSection = this.buildModulesSection();
    if (modulesSection) {
      sections.push(modulesSection);
    }

    // Bonuses - condicional
    const bonusesSection = this.buildBonusesSection();
    if (bonusesSection) {
      sections.push(bonusesSection);
    }

    // Pricing - siempre presente
    sections.push(this.buildPricingSection());

    // Accordion - condicional
    const accordionSection = this.buildAccordionSection();
    if (accordionSection) {
      sections.push(accordionSection);
    }

    // Contact - siempre presente
    sections.push(this.buildContactSection());

    // Footer - siempre presente
    sections.push(this.buildFooterSection());

    return sections;
  }
}

