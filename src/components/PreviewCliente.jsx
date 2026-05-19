import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  METRICAS_PROYECTADAS,
  CAPTION_PROPUESTO,
  HASHTAGS_PROPUESTOS,
  PERSONAJES,
} from '../data';

const nico = PERSONAJES.find(p => p.id === 'nico');

// ── Calendario (igual que RevisionInterna) ──
const DIAS_SEMANA   = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const DIAS_EN_MES   = 30;
const DIAS_CON_POST = new Set([
  1, 2, 3, 5, 7, 8, 9, 10, 12, 14,
  15, 17, 19, 21, 22, 24, 26, 28, 29, 30,
]);

function buildCeldas() {
  const c = [];
  for (let d = 1; d <= DIAS_EN_MES; d++) c.push(d);
  while (c.length % 7 !== 0) c.push(null);
  return c;
}
const CELDAS = buildCeldas();

// ── Métricas proyectadas ──
const METRICAS = [
  { val: `${METRICAS_PROYECTADAS.engagementRateEsperado}%`, etiq: 'Engagement rate' },
  { val: METRICAS_PROYECTADAS.alcanceEstimado.toLocaleString('es-ES'), etiq: 'Alcance estimado' },
  { val: `${METRICAS_PROYECTADAS.costePorPost}€`, etiq: 'Coste por post' },
  { val: `${METRICAS_PROYECTADAS.roiEstimado}x`, etiq: 'ROI estimado' },
];

export default function PreviewCliente() {
  const navigate  = useNavigate();
  const [feedback, setFeedback] = useState('');

  return (
    <div style={s.root}>

      {/* ── Header ── */}
      <div style={s.header}>
        <div style={s.headerLogo}>
          <span style={s.logoP}>Phantom</span>
          <span style={s.logoA}>Agency</span>
        </div>
        <div style={s.headerCenter}>
          <span style={s.headerTitle}>Preview de campaña</span>
          <span style={s.headerSub}>FitZone Whey Pro · Para aprobación</span>
        </div>
        <span style={s.headerCliente}>FitZone España</span>
      </div>

      {/* ── Cuerpo ── */}
      <div style={s.body}>

        {/* ── Columna izquierda: post + métricas ── */}
        <div style={s.colIzq}>
          <p style={s.secLabel}>Contenido a publicar</p>

          <div style={s.postCard}>

            {/* Cabecera post */}
            <div style={s.postHeader}>
              <img
                src={nico.imagenes.perfil}
                alt="NICO"
                style={s.postAvatar}
                onError={e => { e.target.style.display = 'none'; }}
              />
              <div style={s.postInfo}>
                <span style={s.postNombre}>NICO</span>
                <span style={s.postCuenta}>@nico_phantom · FitZone España</span>
              </div>
            </div>

            {/* Imagen + marca de agua */}
            <div style={s.imgWrap}>
              <img
                src={nico.imagenes.producto}
                alt="FitZone Whey Pro"
                style={s.postImg}
                onError={e => {
                  e.target.style.display = 'none';
                  e.target.parentElement.style.backgroundColor = '#F3E8FF';
                }}
              />
              {/* Marca de agua diagonal */}
              <div style={s.wmOverlay} aria-hidden="true">
                <span style={s.wmTexto}>PHANTOM AGENCY</span>
                <span style={{ ...s.wmTexto, ...s.wmTexto2 }}>PHANTOM AGENCY</span>
              </div>
            </div>

            {/* Caption + hashtags */}
            <div style={s.postBody}>
              <p style={s.captionTexto}>{CAPTION_PROPUESTO}</p>
              <div style={s.hashtags}>
                {HASHTAGS_PROPUESTOS.map(h => (
                  <span key={h} style={s.hashChip}>{h}</span>
                ))}
              </div>
            </div>

          </div>

          {/* Métricas */}
          <p style={{ ...s.secLabel, marginTop: 24 }}>Métricas proyectadas</p>
          <div style={s.metricasGrid}>
            {METRICAS.map(({ val, etiq }) => (
              <div key={etiq} style={s.metricaBox}>
                <span style={s.metricaVal}>{val}</span>
                <span style={s.metricaEtiq}>{etiq}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Columna derecha: calendario + aprobación ── */}
        <div style={s.colDer}>

          {/* Badge revisión */}
          <div style={s.revBadge}>
            <span style={s.revIcono}>📋</span>
            <div style={s.revTextos}>
              <span style={s.revTitulo}>
                Revisión {METRICAS_PROYECTADAS.revisionesIncluidas} de {METRICAS_PROYECTADAS.totalRevisionesIncluidas} incluida
              </span>
              <span style={s.revSub}>Revisiones adicionales: 50€ / unidad</span>
            </div>
          </div>

          {/* Calendario */}
          <div style={s.seccion}>
            <p style={s.secLabel}>Calendario editorial · Junio 2026</p>
            <div style={s.cal}>
              {DIAS_SEMANA.map(d => (
                <div key={d} style={s.calHeader}>{d}</div>
              ))}
              {CELDAS.map((dia, i) => {
                if (dia === null) return <div key={`x-${i}`} />;
                const post = DIAS_CON_POST.has(dia);
                return (
                  <div key={dia} style={{ ...s.calDia, ...(post ? s.calPost : {}) }}>
                    {dia}
                  </div>
                );
              })}
            </div>
            <div style={s.calLey}>
              <span style={s.calLeyDot} />
              <span style={s.calLeyTxt}>20 publicaciones · código NOVA15 incluido</span>
            </div>
          </div>

          {/* Feedback */}
          <div style={s.seccion}>
            <p style={s.secLabel}>Feedback (opcional)</p>
            <textarea
              style={s.textarea}
              rows={4}
              placeholder="¿Algún comentario antes de aprobar?"
              value={feedback}
              onChange={e => setFeedback(e.target.value)}
            />
          </div>

          {/* CTA */}
          <div style={s.ctaWrap}>
            <button style={s.btnAprobar} onClick={() => navigate('/confirmacion')}>
              ✓ Aprobar campaña
            </button>
            <p style={s.ctaAviso}>
              Al aprobar, la campaña se activará en las próximas 24&nbsp;h.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

// ─── Estilos ─────────────────────────────────────────
const s = {
  root: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    fontFamily: 'Inter, sans-serif',
    backgroundColor: '#F8F9FA',
    overflow: 'hidden',
  },

  // Header
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 32px',
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid #E5E7EB',
    flexShrink: 0,
  },
  headerLogo:   { display: 'flex' },
  logoP: { fontSize: 18, fontWeight: 700, color: '#111111', letterSpacing: '-0.5px' },
  logoA: { fontSize: 18, fontWeight: 700, color: '#6B21A8', letterSpacing: '-0.5px' },
  headerCenter: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 },
  headerTitle:  { fontSize: 15, fontWeight: 600, color: '#111111' },
  headerSub:    { fontSize: 12, color: '#9CA3AF' },
  headerCliente: {
    fontSize: 13, fontWeight: 600, color: '#6B21A8',
    backgroundColor: '#F3E8FF', padding: '4px 14px', borderRadius: 999,
  },

  // Body
  body:   { display: 'flex', flex: 1, minHeight: 0 },
  colIzq: {
    flex: '0 0 52%',
    overflowY: 'auto',
    padding: '28px 24px 28px 32px',
    borderRight: '1px solid #E5E7EB',
  },
  colDer: {
    flex: 1,
    overflowY: 'auto',
    padding: '28px 32px 28px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
  },
  secLabel: {
    fontSize: 11, fontWeight: 700, color: '#9CA3AF',
    letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14,
  },
  seccion: { display: 'flex', flexDirection: 'column' },

  // Post card
  postCard: {
    backgroundColor: '#fff',
    border: '1px solid #E5E7EB',
    borderRadius: 16,
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  postHeader: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '14px 16px', borderBottom: '1px solid #F3F4F6',
  },
  postAvatar: {
    width: 38, height: 38, borderRadius: '50%',
    objectFit: 'cover', border: '2px solid #E5E7EB', flexShrink: 0,
  },
  postInfo:   { display: 'flex', flexDirection: 'column', gap: 2 },
  postNombre: { fontSize: 13, fontWeight: 700, color: '#111111' },
  postCuenta: { fontSize: 11, color: '#9CA3AF' },

  // Imagen + watermark
  imgWrap: {
    position: 'relative',
    width: '100%',
    aspectRatio: '1 / 1',
    backgroundColor: '#F3E8FF',
    overflow: 'hidden',
  },
  postImg: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
  wmOverlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
    pointerEvents: 'none',
  },
  wmTexto: {
    fontSize: 22,
    fontWeight: 900,
    color: 'rgba(255,255,255,0.5)',
    transform: 'rotate(-32deg)',
    letterSpacing: '0.2em',
    userSelect: 'none',
    textShadow: '0 1px 6px rgba(0,0,0,0.3)',
    whiteSpace: 'nowrap',
  },
  wmTexto2: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 18,
  },

  postBody: { padding: '16px' },
  captionTexto: { fontSize: 13, lineHeight: 1.65, color: '#111111', marginBottom: 12 },
  hashtags: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  hashChip: {
    fontSize: 12, color: '#6B21A8', backgroundColor: '#F3E8FF',
    padding: '3px 8px', borderRadius: 6, fontWeight: 500,
  },

  // Métricas
  metricasGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
  metricaBox: {
    display: 'flex', flexDirection: 'column', gap: 4,
    padding: '14px 16px',
    backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: 12,
  },
  metricaVal:  { fontSize: 22, fontWeight: 700, color: '#111111', letterSpacing: '-0.5px' },
  metricaEtiq: { fontSize: 11, color: '#9CA3AF' },

  // Badge revisión
  revBadge: {
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '14px 16px',
    backgroundColor: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 12,
  },
  revIcono:  { fontSize: 22 },
  revTextos: { display: 'flex', flexDirection: 'column', gap: 2 },
  revTitulo: { fontSize: 14, fontWeight: 600, color: '#111111' },
  revSub:    { fontSize: 12, color: '#9CA3AF' },

  // Calendario
  cal: {
    display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3, marginBottom: 10,
  },
  calHeader: {
    fontSize: 10, fontWeight: 700, color: '#9CA3AF',
    textAlign: 'center', padding: '4px 0',
  },
  calDia: {
    aspectRatio: '1 / 1',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 10, color: '#9CA3AF', borderRadius: 5, backgroundColor: '#F9FAFB',
  },
  calPost: {
    backgroundColor: '#6B21A8', color: '#fff',
    fontWeight: 600, boxShadow: '0 1px 3px rgba(107,33,168,0.25)',
  },
  calLey: { display: 'flex', alignItems: 'center', gap: 7 },
  calLeyDot: {
    width: 10, height: 10, borderRadius: 3,
    backgroundColor: '#6B21A8', display: 'inline-block', flexShrink: 0,
  },
  calLeyTxt: { fontSize: 12, color: '#6B7280' },

  // Feedback
  textarea: {
    width: '100%',
    border: '1px solid #E5E7EB', borderRadius: 10,
    padding: '12px 14px',
    fontSize: 13, fontFamily: 'Inter, sans-serif', color: '#111111',
    backgroundColor: '#fff', resize: 'vertical', outline: 'none', lineHeight: 1.6,
    boxSizing: 'border-box',
  },

  // CTA
  ctaWrap: { display: 'flex', flexDirection: 'column', gap: 10, marginTop: 'auto' },
  btnAprobar: {
    width: '100%', padding: '15px',
    backgroundColor: '#6B21A8', border: 'none', borderRadius: 12,
    fontSize: 15, fontWeight: 700, color: '#fff', cursor: 'pointer',
  },
  ctaAviso: { fontSize: 11, color: '#9CA3AF', textAlign: 'center', marginTop: -4 },
};
