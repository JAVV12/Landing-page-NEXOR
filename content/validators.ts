import { ContentInputs } from './types';

export interface ValidationError {
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
}

const PLACEHOLDER_BRAND: ContentInputs['brand'] = {
  name: 'Nombre de Marca',
  tagline: 'Tagline de la marca',
};

const PLACEHOLDER_OFFER: ContentInputs['offer'] = {
  promiseH1: 'Título principal de la oferta',
  promiseH2: 'Subtítulo de la oferta',
  timeframe: 'Tiempo de implementación',
};

const PLACEHOLDER_PAIN: ContentInputs['pains'][0] = {
  title: 'Problema principal',
  description: 'Descripción del problema que resuelves',
};

const PLACEHOLDER_PLAN: ContentInputs['plans'][0] = {
  name: 'Nombre del Plan',
  price: '$0',
  features: ['Característica 1', 'Característica 2'],
  cta: 'Call to Action',
};

const PLACEHOLDER_CONTACT: ContentInputs['contact'][0] = {
  type: 'whatsapp',
  label: 'Contacto',
  value: 'Información de contacto',
};

const PLACEHOLDER_SEO: ContentInputs['seo'] = {
  title: 'Título SEO',
  description: 'Descripción SEO',
};

export function validateInputs(inputs: ContentInputs): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  // Validaciones críticas
  if (!inputs.brand?.name?.trim()) {
    errors.push({
      field: 'brand.name',
      message: 'El nombre de la marca es obligatorio',
      severity: 'error',
    });
  }

  if (!inputs.offer?.promiseH1?.trim()) {
    errors.push({
      field: 'offer.promiseH1',
      message: 'El promise H1 es obligatorio',
      severity: 'error',
    });
  }

  if (!inputs.pains?.length || inputs.pains.length === 0) {
    errors.push({
      field: 'pains',
      message: 'Debe haber al menos un problema/pain',
      severity: 'error',
    });
  }

  if (!inputs.plans?.length || inputs.plans.length === 0) {
    errors.push({
      field: 'plans',
      message: 'Debe haber al menos un plan de pricing',
      severity: 'error',
    });
  }

  if (!inputs.contact?.length || inputs.contact.length === 0) {
    errors.push({
      field: 'contact',
      message: 'Debe haber al menos un canal de contacto',
      severity: 'error',
    });
  }

  if (!inputs.seo?.title?.trim() || !inputs.seo?.description?.trim()) {
    errors.push({
      field: 'seo',
      message: 'SEO title y description son obligatorios',
      severity: 'error',
    });
  }

  // Validaciones opcionales que generan warnings
  if (!inputs.modules?.length) {
    warnings.push({
      field: 'modules',
      message: 'No hay módulos definidos - la sección modules será eliminada automáticamente',
      severity: 'warning',
    });
  }

  if (!inputs.bonuses?.length) {
    warnings.push({
      field: 'bonuses',
      message: 'No hay bonos definidos - la sección bonuses será eliminada automáticamente',
      severity: 'warning',
    });
  }

  if (!inputs.objections?.length) {
    warnings.push({
      field: 'objections',
      message: 'No hay objeciones definidas - la sección accordion será eliminada automáticamente',
      severity: 'warning',
    });
  }

  if (!inputs.stats?.length) {
    warnings.push({
      field: 'stats',
      message: 'No hay estadísticas definidas - la sección stats no será incluida',
      severity: 'warning',
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

export function sanitizeInputs(inputs: ContentInputs, isDevelopment: boolean = false): ContentInputs {
  const validation = validateInputs(inputs);

  if (isDevelopment && !validation.isValid) {
    const errorMessages = validation.errors.map(err => `${err.field}: ${err.message}`);
    throw new Error(`Errores de validación en modo desarrollo:\n${errorMessages.join('\n')}`);
  }

  // En producción, aplicar fallbacks silenciosos
  const sanitized: ContentInputs = { ...inputs };

  // Aplicar fallbacks para errores críticos
  if (!sanitized.brand?.name?.trim()) {
    console.warn('Usando placeholder para brand.name');
    sanitized.brand = { ...sanitized.brand, ...PLACEHOLDER_BRAND };
  }

  if (!sanitized.offer?.promiseH1?.trim()) {
    console.warn('Usando placeholder para offer.promiseH1');
    sanitized.offer = { ...sanitized.offer, ...PLACEHOLDER_OFFER };
  }

  if (!sanitized.pains?.length) {
    console.warn('Usando placeholder para pains');
    sanitized.pains = [PLACEHOLDER_PAIN];
  }

  if (!sanitized.plans?.length) {
    console.warn('Usando placeholder para plans');
    sanitized.plans = [PLACEHOLDER_PLAN];
  }

  if (!sanitized.contact?.length) {
    console.warn('Usando placeholder para contact');
    sanitized.contact = [PLACEHOLDER_CONTACT];
  }

  if (!sanitized.seo?.title?.trim() || !sanitized.seo?.description?.trim()) {
    console.warn('Usando placeholder para seo');
    sanitized.seo = { ...sanitized.seo, ...PLACEHOLDER_SEO };
  }

  return sanitized;
}

