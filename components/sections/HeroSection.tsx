'use client';

import { HeroSection as HeroSectionType } from '../../content/types';
import { Section } from '../ui/Section';
import { Button } from '../ui/Button';
import { useEffect, useState } from 'react';

interface HeroSectionProps {
  section: HeroSectionType;
}

export function HeroSection({ section }: HeroSectionProps) {
  const { offer, pains, cta } = section;
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60); // 24 horas en segundos

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Section id={section.id} background={section.background}>
      <div className="max-w-6xl mx-auto px-4">
        {/* SECCIÓN SUPERIOR: EL GANCHO Y LA PROMESA */}
        <div className="text-center mb-12">
          {/* Cuenta Regresiva */}
          <div className="bg-red-600 text-white px-8 py-4 rounded-2xl mb-8 inline-block animate-pulse">
            <span className="text-2xl font-black">¡Esta Oferta Termina en Menos de 24 Horas!</span>
            <div className="text-4xl font-black mt-2">{formatTime(timeLeft)}</div>
          </div>

          {/* LOGO */}
          <div className="mb-8">
            <h1 className="text-4xl font-black text-red-600 mb-2">JONATHAN TORO</h1>
            <p className="text-lg text-gray-600">Mentor de Negocios</p>
          </div>

          {/* CLAIM PRINCIPAL */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-8 leading-tight uppercase">
            {offer.promiseH1}
          </h2>

          {/* Título Beneficio Principal */}
          <h3 className="text-2xl sm:text-3xl font-black text-red-600 mb-6">
            {offer.promiseH2}
          </h3>

          {/* Descripción Concisa */}
          <p className="text-xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            Este es el sistema de 3 módulos de implementación inmediata que te obliga a romper tu identidad limitante,
            detener la hemorragia de capital y asegurar un ingreso predecible sin trabajar un minuto extra.
          </p>

          {/* Formación */}
          <div className="bg-blue-100 text-blue-800 px-6 py-3 rounded-xl inline-block mb-8">
            <span className="font-bold">FORMACIÓN 100% EN LÍNEA</span>
            <span className="ml-2">💻</span>
          </div>

          {/* LLAMADA A LA ACCIÓN */}
          <div className="mb-12">
            <Button
              variant="secondary"
              size="lg"
              href="#pricing"
              className="text-xl px-12 py-6 font-black uppercase tracking-wide shadow-2xl hover:shadow-red-500/50 transform hover:scale-110 transition-all duration-300 animate-bounce"
            >
              QUIERO LIBERAR MI FLUJO DE CAJA
            </Button>
          </div>

          {/* VIDEO VSL-VENTA */}
          <div className="mb-16">
            <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&disablekb=1&iv_load_policy=3&fs=0"
                title="Video Sales Letter - Las 3 Fórmulas Prohibidas"
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* SECCIÓN: EL PROBLEMA (Confrontación y Dolor) */}
        <div className="mb-16">
          <h3 className="text-4xl font-black text-center text-foreground mb-12 uppercase">
            El Caos que te Mantiene en la Pobreza del Alto Volumen
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Problema 1 */}
            <div className="bg-gradient-to-br from-red-500 to-red-700 p-8 rounded-2xl text-white shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">💸</span>
                <h4 className="text-2xl font-black uppercase">A HEMORRAGIA SILENCIOSA</h4>
              </div>
              <p className="text-lg leading-relaxed">
                Facturas alto, pero el dinero se esfuma en gastos que no ves. Tienes un problema de Cash Flow, no de ventas.
              </p>
            </div>

            {/* Problema 2 */}
            <div className="bg-gradient-to-br from-red-600 to-red-800 p-8 rounded-2xl text-white shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">🧠</span>
                <h4 className="text-2xl font-black uppercase">LA CÁRCEL DEL EGO</h4>
              </div>
              <p className="text-lg leading-relaxed">
                Tu mentalidad te obliga a competir por ser el más barato. Tu identidad de valor no te permite cobrar precios Premium.
              </p>
            </div>

            {/* Problema 3 */}
            <div className="bg-gradient-to-br from-red-700 to-red-900 p-8 rounded-2xl text-white shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">⏰</span>
                <h4 className="text-2xl font-black uppercase">LA ESCLAVITUD 24/7</h4>
              </div>
              <p className="text-lg leading-relaxed">
                Tu negocio depende 100% de que tú estés presente. Si paras, tu ingreso para.
              </p>
            </div>

            {/* Problema 4 */}
            <div className="bg-gradient-to-br from-red-800 to-black p-8 rounded-2xl text-white shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">📊</span>
                <h4 className="text-2xl font-black uppercase">INESTABILIDAD CRÓNICA</h4>
              </div>
              <p className="text-lg leading-relaxed">
                Vendes un mes, te vas a cero el siguiente. La falta de un sistema predictivo te impide escalar y te condena a la operación manual.
              </p>
            </div>
          </div>

          {/* RECUERDA */}
          <div className="mt-12 bg-red-100 border-l-4 border-red-500 p-6 rounded-r-xl">
            <p className="text-red-800 font-bold text-lg">
              Advertencia: Si no detienes esta hemorragia, tu negocio seguirá dejando de ganar entre $30,000 y $50,000 USD al año.
            </p>
          </div>
        </div>

        {/* SECCIÓN: LA SOLUCIÓN Y EL RESULTADO */}
        <div className="mb-16 text-center">
          <h3 className="text-4xl font-black text-foreground mb-8 uppercase">
            ¿Cómo Romper de Raíz el Estancamiento?
          </h3>

          <p className="text-2xl font-bold text-red-600 mb-8">
            Con el Método Néxor y la Intervención de las 3 Fórmulas Prohibidas.
          </p>

          {/* Gráfica/Data */}
          <div className="bg-blue-50 p-6 rounded-2xl mb-8 max-w-2xl mx-auto">
            <p className="text-blue-800 font-bold text-lg">
              El 90% de los empresarios tienen estancamiento por la falta de estrategia de flujo de caja.
            </p>
          </div>

          {/* Explicar lo que la solución le permitirá */}
          <h4 className="text-3xl font-black text-green-600 mb-8">
            Tu Nuevo Estatus: De Esclavo de tu Nómina a Dueño de un Negocio que te Paga el DOBLE
          </h4>

          {/* 3 Puntos */}
          <div className="grid md:grid-cols-1 gap-6 max-w-4xl mx-auto">
            <div className="bg-green-50 p-6 rounded-xl border-l-4 border-green-500">
              <h5 className="text-xl font-bold text-green-800 mb-2">Autoridad Inequívoca</h5>
              <p className="text-green-700">Tendrás el poder de subir tus precios HOY, sin miedo a perder clientes.</p>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
              <h5 className="text-xl font-bold text-blue-800 mb-2">Flujo de Caja Predictivo</h5>
              <p className="text-blue-700">Obligarás a tu negocio a pagarte un margen doble y a dejar de operar con caos.</p>
            </div>

            <div className="bg-purple-50 p-6 rounded-xl border-l-4 border-purple-500">
              <h5 className="text-xl font-bold text-purple-800 mb-2">Libertad de Operación</h5>
              <p className="text-purple-700">Instalarás un sistema 24/7 que te permitirá enfocarte en la Estrategia NEXOR y la escala.</p>
            </div>
          </div>
        </div>

        {/* SECCIÓN: JUSTIFICACIÓN DE LA SOLUCIÓN */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-black text-foreground mb-6 uppercase">
              La Solución es Vital porque es la Única Vía hacia los Millones
            </h3>

            {/* Foto protagonista */}
            <div className="w-32 h-32 bg-gradient-to-br from-red-500 to-red-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-xl">
              <span className="text-6xl text-white">👨‍💼</span>
            </div>

            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
              El resultado de millones es inaccesible si no quiebras la identidad [Fórmula #1] y detienes la hemorragia [Fórmula #2].
              Las Fórmulas son la intervención estratégica que convierte el esfuerzo en riqueza predecible.
            </p>

            <h4 className="text-3xl font-black text-red-600 mb-6">
              PRESENTAMOS: "Las 3 Fórmulas Prohibidas para Liberar tu Flujo de Caja"
            </h4>

            <p className="text-lg text-gray-600 mb-8">
              Curso grabado de 3 módulos de implementación inmediata, con Workbooks y Plantillas listas para usar.
              Es la hoja de ruta NEXOR para dueños de negocio que quieren la liquidez y la libertad.
            </p>

            <p className="text-2xl font-black text-yellow-600 bg-yellow-50 p-4 rounded-xl inline-block">
              Estas son las 3 Palancas de Control que te Darán el Dominio Total
            </p>
          </div>
        </div>

        {/* CTA FINAL */}
        <div className="text-center">
          <Button
            variant="secondary"
            size="lg"
            href="#pricing"
            className="text-2xl px-16 py-8 font-black uppercase tracking-wide shadow-2xl hover:shadow-red-500/50 transform hover:scale-110 transition-all duration-300 animate-pulse"
          >
            ¡Sí, Quiero mi Libertad Financiera por $47 USD y Romper mi Estancamiento!
          </Button>
        </div>
      </div>
    </Section>
  );
}