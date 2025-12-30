import dynamic from 'next/dynamic';
import CountdownTimer from '@/components/CountdownTimer';
import Hero from '@/components/Hero';

// Lazy loading para componentes no críticos (below the fold)
const Problem = dynamic(() => import('@/components/Problem'), {
  loading: () => <div className="py-20 bg-cyber-dark animate-pulse" />
});

const Solution = dynamic(() => import('@/components/Solution'), {
  loading: () => <div className="py-20 bg-cyber-gray animate-pulse" />
});

const Modules = dynamic(() => import('@/components/Modules'), {
  loading: () => <div className="py-20 bg-cyber-dark animate-pulse" />
});

const Testimonial = dynamic(() => import('@/components/Testimonial'), {
  loading: () => <div className="py-20 bg-cyber-gray animate-pulse" />
});

const Pricing = dynamic(() => import('@/components/Pricing'), {
  loading: () => <div className="py-20 bg-cyber-dark animate-pulse" />
});

const Bonuses = dynamic(() => import('@/components/Bonuses'), {
  loading: () => <div className="py-20 bg-cyber-gray animate-pulse" />
});

const Guarantee = dynamic(() => import('@/components/Guarantee'), {
  loading: () => <div className="py-20 bg-cyber-dark animate-pulse" />
});

const FAQ = dynamic(() => import('@/components/FAQ'), {
  loading: () => <div className="py-20 bg-cyber-gray animate-pulse" />
});

const FinalCTA = dynamic(() => import('@/components/FinalCTA'), {
  loading: () => <div className="py-20 bg-cyber-dark animate-pulse" />
});

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Componentes críticos - cargar inmediatamente */}
      <CountdownTimer />
      <Hero />

      {/* Componentes no críticos - lazy loading */}
      <Problem />
      <Solution />
      <Modules />
      <Testimonial />
      <Pricing />
      <Bonuses />
      <Guarantee />
      <FAQ />
      <FinalCTA />
    </main>
  );
}