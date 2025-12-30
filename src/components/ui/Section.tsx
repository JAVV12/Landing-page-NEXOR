import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Container from './Container';

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  background?: 'default' | 'dark' | 'gradient' | 'none';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  id?: string;
}

/**
 * Componente Section base para secciones de página
 * Incluye Container integrado y opciones de background/padding
 */
export default function Section({
  children,
  className,
  containerSize = 'lg',
  background = 'default',
  padding = 'lg',
  id
}: SectionProps) {
  const backgroundClasses = {
    default: 'bg-cyber-dark',
    dark: 'bg-primary',
    gradient: 'bg-cyber-gradient',
    none: ''
  };

  const paddingClasses = {
    sm: 'py-8',
    md: 'py-12',
    lg: 'py-16',
    xl: 'py-20'
  };

  return (
    <section
      id={id}
      className={cn(
        backgroundClasses[background],
        paddingClasses[padding],
        className
      )}
    >
      <Container size={containerSize}>
        {children}
      </Container>
    </section>
  );
}
