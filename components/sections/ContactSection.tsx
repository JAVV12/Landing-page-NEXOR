import { ContactSection as ContactSectionType } from '../../content/types';
import { Section } from '../ui/Section';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface ContactSectionProps {
  section: ContactSectionType;
}

export function ContactSection({ section }: ContactSectionProps) {
  const { title, message, channels } = section;

  const getChannelIcon = (type: string) => {
    switch (type) {
      case 'whatsapp':
        return '💬';
      case 'instagram':
        return '📷';
      case 'email':
        return '✉️';
      case 'phone':
        return '📞';
      default:
        return '📱';
    }
  };

  return (
    <Section id={section.id} background={section.background}>
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
          {title}
        </h2>

        {message && (
          <p className="text-xl text-muted-foreground mb-12">
            {message}
          </p>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {channels.map((channel, index) => (
            <Card key={index} hover className="p-6">
              <a
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="text-2xl">{getChannelIcon(channel.type)}</span>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {channel.label}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {channel.value}
                  </p>
                </div>
                <svg
                  className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </Card>
          ))}
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 max-w-2xl mx-auto">
          <h3 className="text-xl font-bold text-foreground mb-4">
            ¿Listo para transformar tu negocio?
          </h3>
          <p className="text-muted-foreground mb-6">
            Conecta conmigo directamente y comienza tu viaje hacia el flujo de caja predecible.
          </p>
          <Button variant="primary" size="lg" href={channels[0]?.url || '#'}>
            Comenzar Ahora
          </Button>
        </div>
      </div>
    </Section>
  );
}

