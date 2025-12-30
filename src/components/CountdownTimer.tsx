'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { OptimizedImage } from '@/components/ui';

export default function CountdownTimer() {
  // 16 minutos = 16 * 60 segundos = 960 segundos
  const [timeLeft, setTimeLeft] = useState(16 * 60);

  // Memoizar cálculos para evitar recálculos innecesarios
  const { minutes, seconds, isExpired } = useMemo(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const isExpired = timeLeft <= 0;
    return { minutes, seconds, isExpired };
  }, [timeLeft]);

  // Memoizar función de formateo
  const formatTime = useCallback((num: number) => num.toString().padStart(2, '0'), []);

  // Optimizar useEffect: solo crear intervalo una vez
  useEffect(() => {
    if (isExpired) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1;
        return newTime <= 0 ? 0 : newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isExpired]); // Solo depende de isExpired, no de timeLeft

  // El manejo de errores ahora está en OptimizedImage

  if (isExpired) {
    return (
      <div className="bg-red-600 text-white text-center py-2 px-4 font-bold animate-pulse">
        ¡Tiempo agotado!
      </div>
    );
  }

  return (
    <div className="text-white py-4 px-6 shadow-lg bg-cyber-gradient">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Lado izquierdo: Contador */}
        <div className="flex items-center gap-4">
          <svg className="w-6 h-6 flex-shrink-0 text-neon-red" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="12,6 12,12 16,14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-cyber-white">Tiempo restante:</span>
            <div className="flex items-center gap-1" role="timer" aria-live="polite" aria-label={`Tiempo restante: ${minutes} minutos y ${seconds} segundos`}>
              {/* Minutos */}
              <div className="bg-primary-light rounded px-2 py-1 min-w-[40px] text-center border border-tertiary-dark">
                <span className="font-bold text-xl text-secondary">{formatTime(minutes)}</span>
              </div>
              <span className="text-xl font-bold text-cyber-white">:</span>
              {/* Segundos */}
              <div className="bg-primary-light rounded px-2 py-1 min-w-[40px] text-center border border-tertiary-dark">
                <span className="font-bold text-xl text-secondary">{formatTime(seconds)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lado derecho: Logo y texto */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <h2 className="text-xl font-bold mb-1 text-cyber-white">Adquiere Autoliderazgo</h2>
            <p className="text-sm opacity-90 text-secondary">¡No pierdas esta oportunidad única!</p>
          </div>

          <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center overflow-hidden flex-shrink-0 border border-tertiary-dark">
            <OptimizedImage
              src="https://drive.google.com/thumbnail?id=1RLNZ4O91bBtbIr2fAqBUjpt4eKpVgiqU&sz=s256"
              alt="Logo Autoliderazgo"
              className="w-12 h-12 object-contain"
              fallbackSrc="https://drive.google.com/uc?export=view&id=1RLNZ4O91bBtbIr2fAqBUjpt4eKpVgiqU"
              placeholder="AL"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
