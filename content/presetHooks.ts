import { ContentInputs, Section, SectionType } from './types';
import { getCopyPack } from './copyModes';

/**
 * Hook que elimina automáticamente secciones basadas en la disponibilidad de datos
 */
export function applyPresetHooks(inputs: ContentInputs, sections: Section[]): Section[] {
  let processedSections = [...sections];

  // 1. Si NO hay módulos -> eliminar sección "modules"
  if (!inputs.modules || inputs.modules.length === 0) {
    processedSections = processedSections.filter(section => section.type !== 'modules');
  }

  // 2. Si NO hay bonos -> eliminar sección "bonuses"
  if (!inputs.bonuses || inputs.bonuses.length === 0) {
    processedSections = processedSections.filter(section => section.type !== 'bonuses');
  }

  // 3. Si solo hay 1 plan -> modificar Pricing para renderizar en 1 columna
  const pricingSection = processedSections.find(section => section.type === 'pricing') as any;
  if (pricingSection && inputs.plans.length === 1) {
    pricingSection.singleColumn = true;
  }

  // 4. Si NO hay objeciones -> eliminar sección "accordion"
  if (!inputs.objections || inputs.objections.length === 0) {
    processedSections = processedSections.filter(section => section.type !== 'accordion');
  }

  // 5. Si hay stats -> insertar sección "stats" automáticamente después de social-proof
  if (inputs.stats && inputs.stats.length > 0) {
    const statsSection: Section = {
      id: 'stats',
      type: 'stats',
      title: 'Resultados Comprobados',
      subtitle: 'Números que respaldan la efectividad del método',
      stats: inputs.stats,
    };

    const socialProofIndex = processedSections.findIndex(section => section.type === 'social-proof');
    if (socialProofIndex !== -1) {
      processedSections.splice(socialProofIndex + 1, 0, statsSection);
    } else {
      // Si no hay social-proof, insertar al principio después del hero
      const heroIndex = processedSections.findIndex(section => section.type === 'hero');
      if (heroIndex !== -1) {
        processedSections.splice(heroIndex + 1, 0, statsSection);
      }
    }
  }

  // 6. Aplicar copyMode a las secciones
  processedSections = applyCopyMode(processedSections, inputs.copyMode);

  return processedSections;
}

/**
 * Aplica el tono y textos del copyMode a las secciones
 */
function applyCopyMode(sections: Section[], copyMode: ContentInputs['copyMode']): Section[] {
  const copyPack = getCopyPack(copyMode);

  return sections.map(section => {
    const updatedSection = { ...section };

    // Aplicar textos específicos por sección
    switch (section.type) {
      case 'hero':
        if (updatedSection.type === 'hero') {
          updatedSection.cta = {
            primary: copyPack.sections.hero.ctaPrimary,
            secondary: copyPack.sections.hero.ctaSecondary,
            anchor: '#pricing',
          };
        }
        break;

      case 'social-proof':
        updatedSection.title = copyPack.sections.socialProof.title;
        break;

      case 'modules':
        updatedSection.title = copyPack.sections.modules.title;
        break;

      case 'bonuses':
        updatedSection.title = copyPack.sections.bonuses.title;
        break;

      case 'pricing':
        updatedSection.title = copyPack.sections.pricing.title;
        updatedSection.subtitle = copyPack.sections.pricing.subtitle;
        break;

      case 'accordion':
        updatedSection.title = copyPack.sections.objections.title;
        break;

      case 'contact':
        updatedSection.title = copyPack.sections.contact.title;
        if (updatedSection.type === 'contact') {
          updatedSection.message = copyPack.sections.contact.message;
        }
        break;
    }

    return updatedSection;
  });
}

/**
 * Hook específico para determinar si una sección debe ser incluida
 */
export function shouldIncludeSection(sectionType: SectionType, inputs: ContentInputs): boolean {
  switch (sectionType) {
    case 'modules':
      return !!(inputs.modules && inputs.modules.length > 0);
    case 'bonuses':
      return !!(inputs.bonuses && inputs.bonuses.length > 0);
    case 'accordion':
      return !!(inputs.objections && inputs.objections.length > 0);
    case 'stats':
      return !!(inputs.stats && inputs.stats.length > 0);
    default:
      return true;
  }
}

/**
 * Hook para determinar el layout del pricing basado en cantidad de planes
 */
export function getPricingLayout(inputs: ContentInputs): 'single' | 'grid' {
  return inputs.plans.length === 1 ? 'single' : 'grid';
}

