import { ReactNode } from 'react';
import { Container } from './Container';

interface SectionProps {
  children: ReactNode;
  background?: 'default' | 'muted' | 'accent';
  className?: string;
  id?: string;
}

export function Section({ children, background = 'default', className = '', id }: SectionProps) {
  const backgroundClasses = {
    default: 'bg-background',
    muted: 'bg-muted',
    accent: 'bg-accent',
  };

  return (
    <section
      id={id}
      className={`py-16 sm:py-20 lg:py-24 ${backgroundClasses[background]} ${className}`}
    >
      <Container>
        {children}
      </Container>
    </section>
  );
}

