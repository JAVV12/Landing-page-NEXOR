import { Section } from './types';

/**
 * Preset de secciones por defecto para landing pages
 * Las secciones se generan dinámicamente basadas en los inputs
 */
export const defaultSections: Omit<Section, 'id'>[] = [
  // Hero siempre presente
  {
    type: 'hero',
    title: '', // Se llena desde offer.promiseH1
    background: 'default',
  },
  // Social proof después del hero
  {
    type: 'social-proof',
    title: 'Historias Reales de Transformación',
    background: 'muted',
  },
  // Stats se inserta automáticamente si existen (por presetHooks)
  // Cards con soluciones
  {
    type: 'cards',
    title: 'Las 3 Soluciones Principales',
    subtitle: 'Método probado paso a paso',
    background: 'default',
  },
  // Módulos (se elimina automáticamente si no hay módulos)
  {
    type: 'modules',
    title: 'Contenido del Programa',
    background: 'muted',
  },
  // Bonos (se elimina automáticamente si no hay bonos)
  {
    type: 'bonuses',
    title: 'Bonos Exclusivos Incluidos',
    background: 'accent',
  },
  // Pricing siempre presente
  {
    type: 'pricing',
    title: 'Inversión',
    background: 'default',
  },
  // Accordion con objeciones (se elimina automáticamente si no hay objeciones)
  {
    type: 'accordion',
    title: 'Preguntas Frecuentes',
    background: 'muted',
  },
  // Contacto siempre presente
  {
    type: 'contact',
    title: '¿Listo para Comenzar?',
    background: 'accent',
  },
  // Footer siempre presente
  {
    type: 'footer',
    title: '',
    background: 'default',
  },
];

