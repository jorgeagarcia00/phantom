import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MENSAJES = [
  'Analizando briefing...',
  'Seleccionando personaje...',
  'Integrando producto...',
  'Creando calendario editorial...',
  'Preparando revisión interna...',
];

const PASO_MS  = 1500;
const TOTAL_MS = MENSAJES.length * PASO_MS; // 7 500 ms

export default function Transicion() {
  const navigate = useNavigate();
  const [idx, setIdx]         = useState(0);
  const [barraOn, setBarraOn] = useState(false);

  useEffect(() => {
    // Inicia la transición CSS de la barra en el siguiente frame
    const tBarra = setTimeout(() => setBarraOn(true), 30);

    // Cicla mensajes cada PASO_MS
    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current >= MENSAJES.length) {
        clearInterval(interval);
        setTimeout(() => navigate('/revision'), 700);
        return;
      }
      setIdx(current);
    }, PASO_MS);

    return () => {
      clearTimeout(tBarra);
      clearInterval(interval);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const porcentaje = Math.round(((idx + 1) / MENSAJES.length) * 100);

  return (
    <div style={s.root}>
      <div style={s.content}>

        {/* ── Logo ── */}
        <div style={s.logoWrap}>
          <div style={s.logo}>
            <span style={s.logoP}>Phantom</span>
            <span style={s.logoA}>Agency</span>
          </div>
          <span style={s.logoSub}>Generación de campaña</span>
        </div>

        {/* ── Spinner ── */}
        <div style={s.spinnerWrap}>
          <div style={s.spinnerRing} />
          <div style={s.spinnerDot} />
        </div>

        {/* ── Mensaje actual ── */}
        <p key={idx} style={s.mensaje}>
          {MENSAJES[idx]}
        </p>

        {/* ── Barra de progreso ── */}
        <div style={s.barraWrap}>
          <div style={s.barraTrack}>
            <div
              style={{
                ...s.barraFill,
                width: barraOn ? '100%' : '0%',
                transition: `width ${TOTAL_MS}ms linear`,
              }}
            />
          </div>
          <span style={s.barraPct}>{porcentaje}%</span>
        </div>

        {/* ── Dots indicadores ── */}
        <div style={s.dots}>
          {MENSAJES.map((m, i) => (
            <div
              key={i}
              title={m}
              style={{
                ...s.dot,
                ...(i < idx  ? s.dotHecho  : {}),
                ...(i === idx ? s.dotActivo : {}),
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

// ─── Estilos ────────────────────────────────────
const s = {
  root: {
    height: '100vh',
    backgroundColor: '#111111',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Inter, sans-serif',
    overflow: 'hidden',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 36,
    width: 440,
  },

  // Logo
  logoWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  logo: { display: 'flex', alignItems: 'baseline', gap: 6 },
  logoP: {
    fontSize: 40,
    fontWeight: 700,
    color: '#FFFFFF',
    letterSpacing: '-1.5px',
  },
  logoA: {
    fontSize: 40,
    fontWeight: 700,
    color: '#6B21A8',
    letterSpacing: '-1.5px',
  },
  logoSub: {
    fontSize: 12,
    fontWeight: 500,
    color: 'rgba(255,255,255,0.3)',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
  },

  // Spinner
  spinnerWrap: {
    position: 'relative',
    width: 56,
    height: 56,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinnerRing: {
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    border: '2px solid rgba(107,33,168,0.2)',
    borderTopColor: '#6B21A8',
    animation: 'spin 1s linear infinite',
  },
  spinnerDot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    backgroundColor: '#6B21A8',
    animation: 'pulse 1.4s ease-in-out infinite',
  },

  // Mensaje
  mensaje: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.65)',
    fontWeight: 400,
    letterSpacing: '0.02em',
    textAlign: 'center',
    animation: 'fadeIn 0.35s ease',
    minHeight: 22,
  },

  // Barra
  barraWrap: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    alignItems: 'center',
  },
  barraTrack: {
    width: '100%',
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 999,
    overflow: 'hidden',
  },
  barraFill: {
    height: '100%',
    backgroundColor: '#7C3AED',
    borderRadius: 999,
    boxShadow: '0 0 8px rgba(124,58,237,0.6)',
  },
  barraPct: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.25)',
    fontVariantNumeric: 'tabular-nums',
  },

  // Dots
  dots: { display: 'flex', gap: 8 },
  dot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    backgroundColor: 'rgba(255,255,255,0.12)',
    transition: 'background-color 0.4s, transform 0.4s',
  },
  dotHecho: { backgroundColor: 'rgba(107,33,168,0.55)' },
  dotActivo: {
    backgroundColor: '#7C3AED',
    transform: 'scale(1.4)',
    boxShadow: '0 0 6px rgba(124,58,237,0.7)',
  },
};
