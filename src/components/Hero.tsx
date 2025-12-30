import { inputs } from '@/content/inputs';

export default function Hero() {
  return (
    <section
      className="relative bg-primary-gradient text-cyber-white py-20 px-4 overflow-hidden"
      aria-labelledby="hero-heading"
      role="banner"
    >
      {/* Background Pattern - Optimizado con clases CSS */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2 bg-tertiary"></div>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 bg-tertiary-light"></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Brand */}
        <div className="mb-6" role="banner">
          <h2 className="text-lg font-semibold mb-2 text-neon-red glow-red" id="brand-name">
            {inputs.brandName}
          </h2>
          <p className="text-xl font-medium text-secondary" aria-label="Tagline de la marca">
            {inputs.tagline}
          </p>
        </div>

        {/* Main Headline */}
        <h1
          id="hero-heading"
          className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-secondary glow-white"
        >
          {inputs.h1Promise}
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl mb-8 leading-relaxed text-secondary opacity-90" aria-describedby="hero-heading">
          {inputs.subPromise}
        </p>

        {/* CTA Button - Optimizado con clases CSS */}
        <div className="mb-12">
          <a
            href={inputs.plans[0].ctaHref}
            className="inline-block font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl bg-neon-gradient text-secondary border-neon focus:ring-2 focus:ring-tertiary focus:ring-offset-2 focus:ring-offset-primary"
            aria-label={`${inputs.plans[0].ctaLabel} - Enlace principal de llamada a acción`}
            role="button"
          >
            {inputs.plans[0].ctaLabel}
          </a>
        </div>

        {/* Stats - Optimizado con mejor accesibilidad */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto" role="region" aria-labelledby="stats-heading">
          <h2 id="stats-heading" className="sr-only">Estadísticas de resultados</h2>
          {inputs.stats.map((stat, index) => (
            <div
              key={`stat-${index}`}
              className="text-center"
              role="text"
              aria-label={`${stat.value} ${stat.label}`}
            >
              <div className="text-3xl md:text-4xl font-bold mb-2 text-neon-red glow-red" aria-hidden="true">
                {stat.value}
              </div>
              <div className="text-secondary opacity-80" aria-hidden="true">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
