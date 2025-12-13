import { HeroSection } from '../components/sections/HeroSection';

export default function HomePage() {
  // Solo mostrar el HeroSection para probar
  const mockSection = {
    id: 'hero',
    type: 'hero' as const,
    offer: {
      promiseH1: 'La única razón por la que sigues siendo un esclavo de tu nómina y tu negocio no escala a millones.',
      promiseH2: 'Desbloquea Las 3 Fórmulas Prohibidas (Método NEXOR) para liberar tu flujo de caja en 90 minutos y ver resultados en 7 días.',
      timeframe: 'Implementación en 90 minutos para resultados inmediatos en 7 días.',
    },
    pains: [
      {
        title: 'Flujo de caja irregular',
        description: 'Meses con ingresos volátiles',
      },
    ],
    cta: {
      primary: 'Reservar Mi Plaza Ahora',
      secondary: 'Ver Módulos del Método',
      anchor: '#pricing',
    },
  };

  return (
    <main>
      <HeroSection section={mockSection} />
    </main>
  );
}
