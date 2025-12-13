import { ContentInputs, ProcessedContent } from './types';
import { SectionFactory } from './factory';
import { applyPresetHooks } from './presetHooks';
import { sanitizeInputs } from './validators';

/**
 * Función principal que procesa los inputs y genera el contenido final
 * Esta es la función que debe ser llamada desde la aplicación
 */
export function processContent(inputs: ContentInputs): ProcessedContent {
  // 1. Sanitizar inputs (aplicar fallbacks en producción)
  const sanitizedInputs = sanitizeInputs(inputs, process.env.NODE_ENV === 'development');

  // 2. Crear factory con inputs sanitizados
  const factory = new SectionFactory(sanitizedInputs);

  // 3. Construir secciones base
  let sections = factory.buildAllSections();

  // 4. Aplicar preset hooks (eliminaciones automáticas, inserciones, etc.)
  sections = applyPresetHooks(sanitizedInputs, sections);

  return {
    inputs: sanitizedInputs,
    sections,
  };
}

/**
 * Export de utilidad para acceder directamente al contenido procesado
 * Útil para debugging o acceso directo
 */
export function getProcessedContent(inputs: ContentInputs) {
  return processContent(inputs);
}

