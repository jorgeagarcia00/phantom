import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CAPTION_PROPUESTO,
  CAPTION_PROPUESTO_V2,
  HASHTAGS_PROPUESTOS,
  HASHTAGS_PROPUESTOS_V2,
  COSTE_GENERACION,
  PERSONAJES,
} from '../data';

const nico = PERSONAJES.find(p => p.id === 'nico');

const CONTENIDO = {
  v1: {
    imagen:   nico.imagenes.producto,
    caption:  CAPTION_PROPUESTO,
    hashtags: HASHTAGS_PROPUESTOS,
  },
  v2: {
    imagen:   '/assets/nico-producto-v2.png',
    caption:  CAPTION_PROPUESTO_V2,
    hashtags: HASHTAGS_PROPUESTOS_V2,
  },
};

// ── Calendario: junio 2026, empieza lunes, 20 posts ──
const DIAS_SEMANA  = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const DIAS_EN_MES  = 30;
const OFFSET_INICIO = 0; // junio 2026 empieza lunes
const DIAS_CON_POST = new Set([
  1, 2, 3, 5, 7, 8, 9, 10, 12, 14,
  15, 17, 19, 21, 22, 24, 26, 28, 29, 30,
]); // 20 posts

function buildCeldas() {
  const celdas = [];
  for (let i = 0; i < OFFSET_INICIO; i++) celdas.push(null);
  for (let d = 1; d <= DIAS_EN_MES; d++) celdas.push(d);
  while (celdas.length % 7 !== 0) celdas.push(null);
  return celdas;
}

const CELDAS = buildCeldas();

export default function RevisionInterna() {
  const navigate = useNavigate();
  const [version, setVersion]       = useState('v1');
  const [regenerando, setRegenerando] = useState(false);

  const contenido = CONTENIDO[version];

  function handleRechazar() {
    if (regenerando) return;
    setRegenerando(true);
    setTimeout(() => {
      setVersion('v2');
      setRegenerando(false);
    }, 2200);
  }

  return (
    <div style={s.root}>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ── Header interno ── */}
      <div style={s.header}>
        <div style={s.headerIzq}>
          <span style={s.badge}>INTERNO</span>
          <span style={s.headerTitle}>Vista Interna — Phantom Agency</span>
        </div>
        <span style={s.headerSub}>Solo visible para el equipo · No enviado al cliente</span>
      </div>

      {/* ── Cuerpo: dos columnas ── */}
      <div style={s.body}>

        {/* ── Columna izquierda: post generado ── */}
        <div style={s.colIzq}>
          <p style={s.secLabel}>Contenido generado</p>

          <div style={s.postCard}>

            {/* Cabecera del post */}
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
              <span style={s.sinMarcaAgua}>✓ Sin marca de agua</span>
            </div>

            {/* Imagen del post con overlay de regeneración */}
            <div style={s.postImgWrap}>
              <img
                key={contenido.imagen}
                src={contenido.imagen}
                alt="FitZone Whey Pro"
                style={{
                  ...s.postImg,
                  animation: !regenerando && version === 'v2'
                    ? 'fadeInUp 0.4s ease'
                    : 'none',
                  opacity: regenerando ? 0.25 : 1,
                  transition: 'opacity 0.3s ease',
                }}
                onError={e => {
                  e.target.style.display = 'none';
                  e.target.parentElement.style.backgroundColor = '#F3E8FF';
                }}
              />
              {regenerando && (
                <div style={s.overlay}>
                  <div style={s.spinner} />
                  <span style={s.overlayTxt}>Regenerando contenido...</span>
                </div>
              )}
            </div>

            {/* Caption */}
            <div style={s.postCaption}>
              <p
                key={contenido.caption}
                style={{
                  ...s.captionTexto,
                  animation: version === 'v2' && !regenerando
                    ? 'fadeInUp 0.5s ease'
                    : 'none',
                }}
              >
                {contenido.caption}
              </p>
              <div style={s.hashtags}>
                {contenido.hashtags.map(h => (
                  <span
                    key={h}
                    style={{
                      ...s.hashChip,
                      animation: version === 'v2' && !regenerando
                        ? 'fadeInUp 0.5s ease'
                        : 'none',
                    }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* ── Columna derecha ── */}
        <div style={s.colDer}>

          {/* Calendario editorial */}
          <div style={s.seccion}>
            <p style={s.secLabel}>Calendario editorial · Mes 1 — Junio 2026</p>
            <div style={s.cal}>
              {DIAS_SEMANA.map(d => (
                <div key={d} style={s.calDiaSem}>{d}</div>
              ))}
              {CELDAS.map((dia, i) => {
                if (dia === null) return <div key={`e-${i}`} style={s.calVacia} />;
                const tienePost = DIAS_CON_POST.has(dia);
                return (
                  <div
                    key={dia}
                    style={{
                      ...s.calDia,
                      ...(tienePost ? s.calDiaPost : {}),
                    }}
                    title={tienePost ? `Post programado · ${dia} jun` : undefined}
                  >
                    {dia}
                  </div>
                );
              })}
            </div>
            <div style={s.calLeyenda}>
              <span style={s.calLeyDot} />
              <span style={s.calLeyTxt}>20 publicaciones programadas</span>
            </div>
          </div>

          {/* Coste de generación */}
          <div style={s.seccion}>
            <p style={s.secLabel}>Coste de generación IA</p>
            <div style={s.costesGrid}>
              {[
                { val: COSTE_GENERACION.tokensUtilizados, etiq: 'Tokens usados' },
                { val: COSTE_GENERACION.tiempoGeneracion, etiq: 'Tiempo' },
                { val: COSTE_GENERACION.costeEstimado,    etiq: 'Coste estimado' },
              ].map(({ val, etiq }) => (
                <div key={etiq} style={s.costeBox}>
                  <span style={s.costeVal}>{val}</span>
                  <span style={s.costeEtiq}>{etiq}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Botones de acción */}
          <div style={s.botones}>
            <button
              style={{
                ...s.btnRechazar,
                ...(regenerando ? s.btnDisabled : {}),
              }}
              onClick={handleRechazar}
              disabled={regenerando}
            >
              {regenerando
                ? <span style={s.btnSpinnerRow}>
                    <span style={s.btnSpinner} />
                    Regenerando...
                  </span>
                : '↩ Rechazar y regenerar'
              }
            </button>
            <button
              style={{
                ...s.btnAprobar,
                ...(regenerando ? s.btnDisabled : {}),
              }}
              onClick={() => !regenerando && navigate('/preview')}
              disabled={regenerando}
            >
              Aprobar y enviar al cliente →
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

// ─── Estilos ────────────────────────────────────────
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
    backgroundColor: '#6B21A8',
    padding: '14px 32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
  },
  headerIzq: { display: 'flex', alignItems: 'center', gap: 14 },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    color: '#fff',
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.12em',
    padding: '3px 9px',
    borderRadius: 4,
  },
  headerTitle: { fontSize: 15, fontWeight: 600, color: '#fff' },
  headerSub:   { fontSize: 12, color: 'rgba(255,255,255,0.55)' },

  // Body
  body: {
    display: 'flex',
    flex: 1,
    gap: 0,
    minHeight: 0,
  },

  // Columna izquierda
  colIzq: {
    flex: '0 0 52%',
    overflowY: 'auto',
    padding: '28px 24px 28px 32px',
    borderRight: '1px solid #E5E7EB',
  },

  // Columna derecha
  colDer: {
    flex: 1,
    overflowY: 'auto',
    padding: '28px 32px 28px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: 28,
  },

  secLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: '#9CA3AF',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginBottom: 14,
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
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '14px 16px',
    borderBottom: '1px solid #F3F4F6',
  },
  postAvatar: {
    width: 38, height: 38,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #E5E7EB',
    flexShrink: 0,
  },
  postInfo:   { display: 'flex', flexDirection: 'column', gap: 2, flex: 1 },
  postNombre: { fontSize: 13, fontWeight: 700, color: '#111111' },
  postCuenta: { fontSize: 11, color: '#9CA3AF' },
  sinMarcaAgua: {
    fontSize: 10,
    fontWeight: 600,
    color: '#16A34A',
    backgroundColor: '#DCFCE7',
    padding: '3px 8px',
    borderRadius: 4,
    whiteSpace: 'nowrap',
  },

  postImgWrap: {
    width: '100%',
    aspectRatio: '1 / 1',
    backgroundColor: '#F3E8FF',
    overflow: 'hidden',
    position: 'relative',
  },
  postImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },

  // Overlay de regeneración
  overlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    backgroundColor: 'rgba(17,17,17,0.55)',
  },
  spinner: {
    width: 36,
    height: 36,
    border: '3px solid rgba(255,255,255,0.25)',
    borderTopColor: '#fff',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  overlayTxt: {
    fontSize: 13,
    fontWeight: 600,
    color: '#fff',
    letterSpacing: '0.02em',
  },

  postCaption: { padding: '16px' },
  captionTexto: {
    fontSize: 13,
    lineHeight: 1.65,
    color: '#111111',
    marginBottom: 12,
  },
  hashtags: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  hashChip: {
    fontSize: 12,
    color: '#6B21A8',
    backgroundColor: '#F3E8FF',
    padding: '3px 8px',
    borderRadius: 6,
    fontWeight: 500,
  },

  // Calendario
  cal: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: 4,
    marginBottom: 10,
  },
  calDiaSem: {
    fontSize: 10,
    fontWeight: 700,
    color: '#9CA3AF',
    textAlign: 'center',
    padding: '4px 0',
    letterSpacing: '0.05em',
  },
  calVacia: { /* empty slot */ },
  calDia: {
    aspectRatio: '1 / 1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 11,
    fontWeight: 400,
    color: '#9CA3AF',
    borderRadius: 6,
    backgroundColor: '#F9FAFB',
  },
  calDiaPost: {
    backgroundColor: '#6B21A8',
    color: '#fff',
    fontWeight: 600,
    boxShadow: '0 1px 3px rgba(107,33,168,0.3)',
  },
  calLeyenda: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
  },
  calLeyDot: {
    width: 10, height: 10,
    borderRadius: 3,
    backgroundColor: '#6B21A8',
    display: 'inline-block',
    flexShrink: 0,
  },
  calLeyTxt: { fontSize: 12, color: '#6B7280' },

  // Costes
  costesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 10,
  },
  costeBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    padding: '12px 14px',
    backgroundColor: '#fff',
    border: '1px solid #E5E7EB',
    borderRadius: 10,
    alignItems: 'center',
  },
  costeVal:  { fontSize: 18, fontWeight: 700, color: '#111111', letterSpacing: '-0.4px' },
  costeEtiq: { fontSize: 10, color: '#9CA3AF', textAlign: 'center' },

  // Botones
  botones: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginTop: 'auto',
    paddingTop: 8,
  },
  btnRechazar: {
    width: '100%',
    padding: '13px',
    background: 'none',
    border: '1px solid #E5E7EB',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 500,
    color: '#4B5563',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnAprobar: {
    width: '100%',
    padding: '13px',
    backgroundColor: '#6B21A8',
    border: 'none',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 600,
    color: '#fff',
    cursor: 'pointer',
  },
  btnDisabled: {
    opacity: 0.45,
    cursor: 'not-allowed',
  },
  btnSpinnerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  btnSpinner: {
    width: 14,
    height: 14,
    border: '2px solid #D1D5DB',
    borderTopColor: '#6B21A8',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
    flexShrink: 0,
  },
};
