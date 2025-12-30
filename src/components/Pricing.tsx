import { inputs } from '@/content/inputs';

export default function Pricing() {
  const plan = inputs.plans[0]; // Solo hay un plan según planCount: 1

  return (
    <section
      className="py-20 px-4 bg-secondary"
      aria-labelledby="pricing-heading"
      role="region"
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <h2
            id="pricing-heading"
            className="text-3xl md:text-4xl font-bold mb-4 text-primary"
          >
            Una Inversión en tu Futuro Líder
          </h2>
          <p className="text-xl leading-relaxed text-primary opacity-80">
            El precio de no cambiar es mucho más alto que el costo de este programa.
            Esta es tu oportunidad de romper el ciclo.
          </p>
        </div>

        {/* Single Column Pricing */}
        <div
          className="rounded-2xl shadow-2xl overflow-hidden border-2 bg-secondary border-tertiary"
          role="region"
          aria-labelledby="plan-title"
        >
          {/* Header */}
          <div className="bg-tertiary-gradient text-white p-8 text-center">
            <h3 id="plan-title" className="text-2xl font-bold mb-2">{plan.title}</h3>
            <div
              className="text-4xl font-bold mb-2 glow-white"
              aria-label={`Precio: ${plan.price}`}
            >
              {plan.price}
            </div>
            <p className="text-sm text-secondary opacity-90">{plan.note}</p>
          </div>

          {/* Benefits */}
          <div className="p-8">
            <ul
              className="space-y-4 mb-8"
              role="list"
              aria-label="Beneficios incluidos en el plan"
            >
              {plan.bullets.map((bullet, index) => (
                <li
                  key={`benefit-${index}`}
                  className="flex items-start"
                  role="listitem"
                >
                  <svg
                    className="w-6 h-6 mr-3 mt-0.5 flex-shrink-0 text-neon-red"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="leading-relaxed text-primary">{bullet}</span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="text-center">
              <a
                href={plan.ctaHref}
                className="inline-block font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full bg-neon-gradient text-secondary border-neon focus:ring-2 focus:ring-tertiary focus:ring-offset-2 focus:ring-offset-primary"
                aria-label={`${plan.ctaLabel} - Botón principal de compra`}
                role="button"
              >
                {plan.ctaLabel}
              </a>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-8" role="complementary" aria-labelledby="additional-info">
          <p
            id="additional-info"
            className="text-sm text-primary opacity-70"
          >
            *La Sesión de Claridad Gratuita es obligatoria antes de comenzar.
            Sin compromiso, solo para validar que somos la opción correcta para ti.
          </p>
        </div>
      </div>
    </section>
  );
}
