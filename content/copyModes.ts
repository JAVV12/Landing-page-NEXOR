import { CopyMode } from './types';

export interface CopyPack {
  tone: {
    urgent: string;
    exclusive: string;
    guaranteed: string;
    limited: string;
    proven: string;
  };
  cta: {
    primary: string;
    secondary: string;
  };
  sections: {
    hero: {
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
    socialProof: {
      title: string;
    };
    modules: {
      title: string;
    };
    bonuses: {
      title: string;
    };
    pricing: {
      title: string;
      subtitle: string;
    };
    objections: {
      title: string;
    };
    contact: {
      title: string;
      message: string;
    };
  };
}

export const copyPacks: Record<CopyMode, CopyPack> = {
  emocional: {
    tone: {
      urgent: '¡URGENTE!',
      exclusive: 'Exclusivo para visionarios',
      guaranteed: '100% garantizado',
      limited: 'Plazas limitadas',
      proven: 'Probado en miles de casos',
    },
    cta: {
      primary: '¡Quiero Cambiar Mi Vida Ahora!',
      secondary: 'Descubre Más',
    },
    sections: {
      hero: {
        subtitle: '¿Estás cansado de luchar contra la corriente mientras otros nadan con el flujo?',
        ctaPrimary: '¡Libera Tu Flujo de Caja!',
        ctaSecondary: 'Ver Módulos del Método',
      },
      socialProof: {
        title: 'Historias Reales de Transformación',
      },
      modules: {
        title: 'Las 3 Fórmulas Prohibidas',
      },
      bonuses: {
        title: 'Bonos Exclusivos (Valor $2.997)',
      },
      pricing: {
        title: 'Inversión Única',
        subtitle: 'Una sola inversión, transformación permanente',
      },
      objections: {
        title: 'Resolvemos Tus Dudas',
      },
      contact: {
        title: '¿Listo para el Cambio?',
        message: 'Conecta conmigo y comienza tu transformación hoy mismo',
      },
    },
  },
  corporativo: {
    tone: {
      urgent: 'Acción inmediata requerida',
      exclusive: 'Programa exclusivo',
      guaranteed: 'Resultados garantizados',
      limited: 'Capacidad limitada',
      proven: 'Metodología probada',
    },
    cta: {
      primary: 'Iniciar Transformación Empresarial',
      secondary: 'Explorar Metodología',
    },
    sections: {
      hero: {
        subtitle: 'Optimiza tu flujo de caja y escala tu negocio de manera sostenible',
        ctaPrimary: 'Implementar Método NEXOR',
        ctaSecondary: 'Revisar Módulos',
      },
      socialProof: {
        title: 'Casos de Éxito Empresarial',
      },
      modules: {
        title: 'Metodología NEXOR Completa',
      },
      bonuses: {
        title: 'Beneficios Adicionales Incluidos',
      },
      pricing: {
        title: 'Inversión Estratégica',
        subtitle: 'ROI garantizado en los primeros 90 días',
      },
      objections: {
        title: 'Preguntas Frecuentes',
      },
      contact: {
        title: 'Iniciar Consultoría',
        message: 'Agenda tu sesión estratégica gratuita',
      },
    },
  },
  directo: {
    tone: {
      urgent: 'Ahora',
      exclusive: 'Solo para ti',
      guaranteed: 'Garantizado',
      limited: 'Limitado',
      proven: 'Funciona',
    },
    cta: {
      primary: 'Comenzar Ahora',
      secondary: 'Más Información',
    },
    sections: {
      hero: {
        subtitle: 'Soluciona tu problema principal',
        ctaPrimary: 'Empezar',
        ctaSecondary: 'Ver Detalles',
      },
      socialProof: {
        title: 'Resultados',
      },
      modules: {
        title: 'Contenido',
      },
      bonuses: {
        title: 'Extras',
      },
      pricing: {
        title: 'Precio',
        subtitle: 'Valor por tu inversión',
      },
      objections: {
        title: 'Preguntas',
      },
      contact: {
        title: 'Contacto',
        message: 'Hablemos',
      },
    },
  },
};

export function getCopyPack(mode: CopyMode): CopyPack {
  return copyPacks[mode];
}

