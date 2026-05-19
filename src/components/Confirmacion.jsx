import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CAMPANAS_ACTIVAS, PERSONAJES } from '../data';

const nico = PERSONAJES.find(p => p.id === 'nico');

const NAV_ITEMS = [
  { label: 'Campañas',      activo: true  },
  { label: 'Historial',     activo: false },
  { label: 'Facturación',   activo: false },
  { label: 'Configuración', activo: false },
];

// ─── Helpers (mismos que Dashboard) ─────────────────
function tendencia(actual, anterior) {
  const diff = actual - anterior;
  const pct  = Math.abs((diff / (anterior || 1)) * 100).toFixed(1);
  return { sube: diff >= 0, pct };
}

function Flecha({ sube }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
      style={{ display: 'inline', marginRight: 2 }}>
      {sube
        ? <path d="M6 10V2M6 2L2 6M6 2L10 6" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round"/>
        : <path d="M6 2v8M6 10L2 6M6 10L10 6" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round"/>
      }
    </svg>
  );
}

function MetricaBox({ valor, etiqueta, tendenciaData, colorValor }) {
  const color = tendenciaData.sube ? '#16A34A' : '#DC2626';
  return (
    <div style={s.metricaBox}>
      <div style={s.metricaFila}>
        <span style={{ ...s.metricaValor, ...(colorValor ? { color: colorValor } : {}) }}>
          {valor}
        </span>
        <span style={{ ...s.tendenciaChip, color, backgroundColor: tendenciaData.sube ? '#DCFCE7' : '#FEE2E2' }}>
          <Flecha sube={tendenciaData.sube} />
          {tendenciaData.pct}%
        </span>
      </div>
      <span style={s.metricaEtiqueta}>{etiqueta}</span>
    </div>
  );
}

function BarraProgreso({ publicados, total }) {
  const pct = total > 0 ? Math.round((publicados / total) * 100) : 0;
  return (
    <div style={s.barraWrapper}>
      <div style={s.barraHeader}>
        <span style={s.barraLabel}>Posts publicados</span>
        <span style={s.barraCount}>
          <strong style={{ color: '#111111' }}>{publicados}</strong>
          <span style={{ color: '#9CA3AF' }}> / {total}</span>
        </span>
      </div>
      <div style={s.barraTrack}>
        <div style={{ ...s.barraFill, width: `${pct}%` }} />
      </div>
    </div>
  );
}

// ─── Tarjeta para campañas existentes ───────────────
function TarjetaCampana({ campana }) {
  const tendEng = tendencia(campana.engagementRate, campana.engagementRateAnterior);
  const tendAlc = tendencia(campana.alcance, campana.alcanceAnterior);
  const conAlerta = Boolean(campana.alerta);

  return (
    <div style={s.tarjeta}>
      <div style={s.tarjetaHeader}>
        <div style={s.avatarWrapper}>
          <img src={nico.imagenes.perfil} alt="NICO" style={s.avatar}
            onError={e => { e.target.style.display = 'none'; }} />
        </div>
        <div style={s.tarjetaTitulo}>
          <h3 style={s.campaNombre}>{campana.nombre}</h3>
          <span style={s.campaPersonaje}>{campana.personaje} · {campana.cliente}</span>
        </div>
        <div style={s.badgesCol}>
          <span style={s.badgeActiva}>✓ Activa</span>
          {conAlerta && <span style={s.badgeAlerta}>⚠️ Engagement bajo</span>}
        </div>
      </div>

      <div style={s.metricasGrid}>
        <MetricaBox valor={`${campana.engagementRate}%`} etiqueta="Engagement rate"
          tendenciaData={tendEng} colorValor={conAlerta ? '#DC2626' : undefined} />
        <MetricaBox valor={campana.alcance.toLocaleString('es-ES')} etiqueta="Alcance"
          tendenciaData={tendAlc} colorValor={conAlerta ? '#EA580C' : undefined} />
        <MetricaBox valor={`${campana.costeMensual.toLocaleString('es-ES')}€`}
          etiqueta="Coste mensual" tendenciaData={{ sube: true, pct: '0.0' }} />
        <MetricaBox valor={`${campana.roiEstimado}x`} etiqueta="ROI estimado"
          tendenciaData={tendEng} />
      </div>

      <BarraProgreso publicados={campana.postsPublicados} total={campana.postsTotal} />

      <div style={s.tarjetaFooter}>
        <div style={s.footerIzq}>
          <span style={s.inicioTexto}>Iniciada {campana.inicioHace}</span>
          <span style={s.proximaPublicacion}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle', color: '#9CA3AF' }}>
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            Próxima publicación: <strong>{campana.proximaPublicacion}</strong>
          </span>
        </div>
        <button style={s.btnDetalle}>Ver detalle</button>
      </div>
    </div>
  );
}

// ─── Tarjeta nueva campaña con métricas animadas ────
function TarjetaNueva() {
  const [eng, setEng] = useState(0);
  const [alc, setAlc] = useState(0);

  useEffect(() => {
    const TARGET_ENG = 0.3;
    const TARGET_ALC = 487;
    const STEPS = 45;
    const MS    = 2200 / STEPS;
    let step = 0;
    let intervalId = null; // declarado aquí para que el cleanup pueda accederlo

    const delay = setTimeout(() => {
      intervalId = setInterval(() => {
        step++;
        const p = step / STEPS;
        setEng(parseFloat((TARGET_ENG * p).toFixed(1)));
        setAlc(Math.round(TARGET_ALC * p));
        if (step >= STEPS) clearInterval(intervalId);
      }, MS);
    }, 900);

    return () => {
      clearTimeout(delay);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  return (
    <div style={{ ...s.tarjeta, ...s.tarjetaNueva }}>

      {/* Banner "NUEVA" dentro de la tarjeta */}
      <div style={s.nuevaBanner}>
        <span style={s.nuevaPulso}>●</span>
        Recién activada · En directo
      </div>

      <div style={s.tarjetaHeader}>
        <div style={s.avatarWrapper}>
          <img src={nico.imagenes.perfil} alt="NICO" style={s.avatar}
            onError={e => { e.target.style.display = 'none'; }} />
        </div>
        <div style={s.tarjetaTitulo}>
          <h3 style={s.campaNombre}>FitZone Whey Pro</h3>
          <span style={s.campaPersonaje}>NICO · FitZone España</span>
        </div>
        <div style={s.badgesCol}>
          <span style={s.badgeNueva}>✓ Recién activada</span>
          <span style={s.badgeNuevaCamp}>NUEVA</span>
        </div>
      </div>

      {/* Métricas animadas */}
      <div style={s.metricasGrid}>

        <div style={s.metricaBox}>
          <div style={s.metricaFila}>
            <span style={s.metricaValor}>{eng}%</span>
            <span style={s.chipEnCurso}>En curso</span>
          </div>
          <span style={s.metricaEtiqueta}>Engagement rate</span>
        </div>

        <div style={s.metricaBox}>
          <div style={s.metricaFila}>
            <span style={s.metricaValor}>{alc.toLocaleString('es-ES')}</span>
            <span style={s.chipEnCurso}>En curso</span>
          </div>
          <span style={s.metricaEtiqueta}>Alcance</span>
        </div>

        <div style={s.metricaBox}>
          <div style={s.metricaFila}>
            <span style={s.metricaValor}>2.000€</span>
          </div>
          <span style={s.metricaEtiqueta}>Coste mensual</span>
        </div>

        <div style={s.metricaBox}>
          <div style={s.metricaFila}>
            <span style={{ ...s.metricaValor, fontSize: 14, color: '#9CA3AF', fontWeight: 500 }}>
              Calculando…
            </span>
          </div>
          <span style={s.metricaEtiqueta}>ROI estimado</span>
        </div>

      </div>

      <BarraProgreso publicados={0} total={20} />

      <div style={s.tarjetaFooter}>
        <div style={s.footerIzq}>
          <span style={s.inicioTexto}>Iniciada hace unos momentos</span>
          <span style={s.proximaPublicacion}>
            Primera publicación programada para mañana
          </span>
        </div>
        <button style={s.btnDetalle}>Ver detalle</button>
      </div>
    </div>
  );
}

// ─── Vista principal Confirmación ───────────────────
export default function Confirmacion() {
  const navigate = useNavigate();
  const [bannerVisible, setBannerVisible] = useState(true);
  const [bannerFading,  setBannerFading]  = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setBannerFading(true),  3800);
    const t2 = setTimeout(() => setBannerVisible(false), 4500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const totalCampanas = CAMPANAS_ACTIVAS.length + 1; // 3

  return (
    <div style={s.rootOuter}>

      {/* ── Banner de éxito ── */}
      {bannerVisible && (
        <div style={{
          ...s.banner,
          ...(bannerFading ? s.bannerFading : {}),
        }}>
          🎉 ¡Campaña aprobada y activada! NICO empieza a trabajar en las próximas horas.
        </div>
      )}

      {/* ── Dashboard layout ── */}
      <div style={s.root}>

        {/* Sidebar */}
        <aside style={s.sidebar}>
          <div style={s.logoWrapper}>
            <span style={s.logoPhantom}>Phantom</span>
            <span style={s.logoAgency}>Agency</span>
          </div>
          <nav style={s.nav}>
            {NAV_ITEMS.map(item => (
              <div key={item.label} style={{
                ...s.navItem,
                ...(item.activo ? s.navItemActivo : s.navItemInactivo),
              }}>
                {item.label}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <main style={s.main}>
          <div style={s.header}>
            <div>
              <h1 style={s.saludo}>Bienvenido, Carlos</h1>
              <p style={s.subtitulo}>FitZone España</p>
            </div>
            <div style={s.headerDerecha}>
              <button style={s.btnNotif} aria-label="Notificaciones">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
                <span style={s.notifBadge}>1</span>
              </button>
              <button style={s.btnNuevaCampana} onClick={() => navigate('/chat')}>
                + Nueva campaña
              </button>
            </div>
          </div>

          <div style={s.seccionTitulo}>
            <h2 style={s.seccionH2}>Campañas activas</h2>
            <span style={s.seccionCount}>{totalCampanas}</span>
          </div>

          <div style={s.tarjetasGrid}>
            {CAMPANAS_ACTIVAS.map(c => (
              <TarjetaCampana key={c.id} campana={c} />
            ))}
            <TarjetaNueva />
          </div>
        </main>

      </div>
    </div>
  );
}

// ─── Estilos ────────────────────────────────────────
const s = {
  rootOuter: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    fontFamily: 'Inter, sans-serif',
    overflow: 'hidden',
  },

  // Banner
  banner: {
    backgroundColor: '#16A34A',
    color: '#fff',
    padding: '14px 32px',
    fontSize: 14,
    fontWeight: 600,
    textAlign: 'center',
    animation: 'slideDown 0.4s ease',
    transition: 'opacity 0.6s ease, max-height 0.5s ease, padding 0.5s ease',
    maxHeight: 56,
    overflow: 'hidden',
    flexShrink: 0,
  },
  bannerFading: {
    opacity: 0,
    maxHeight: 0,
    padding: 0,
  },

  // Layout principal
  root: {
    display: 'flex',
    flex: 1,
    backgroundColor: '#F8F9FA',
    minHeight: 0,
  },

  // Sidebar (idéntico al Dashboard)
  sidebar: {
    width: 220,
    minHeight: '100%',
    backgroundColor: '#FFFFFF',
    borderRight: '1px solid #E5E7EB',
    display: 'flex',
    flexDirection: 'column',
    padding: '32px 0',
    flexShrink: 0,
  },
  logoWrapper: {
    display: 'flex', flexDirection: 'column',
    lineHeight: 1, paddingLeft: 24, marginBottom: 40,
  },
  logoPhantom: { fontSize: 20, fontWeight: 700, color: '#111111', letterSpacing: '-0.5px' },
  logoAgency:  { fontSize: 20, fontWeight: 700, color: '#6B21A8', letterSpacing: '-0.5px' },
  nav:         { display: 'flex', flexDirection: 'column', gap: 4 },
  navItem: {
    padding: '10px 24px', fontSize: 14, fontWeight: 500,
    cursor: 'pointer', borderRadius: '0 8px 8px 0', marginRight: 12,
  },
  navItemActivo:  { backgroundColor: '#F3E8FF', color: '#6B21A8' },
  navItemInactivo:{ color: '#4B5563', opacity: 0.4 },

  // Main
  main:    { flex: 1, padding: '40px 48px', overflowY: 'auto' },
  header:  {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 40,
  },
  saludo:    { fontSize: 28, fontWeight: 700, color: '#111111', marginBottom: 4 },
  subtitulo: { fontSize: 14, color: '#9CA3AF' },
  headerDerecha: { display: 'flex', alignItems: 'center', gap: 16 },
  btnNotif: {
    position: 'relative', background: 'none',
    border: '1px solid #E5E7EB', borderRadius: 10,
    padding: '8px 10px', cursor: 'pointer', color: '#4B5563',
    display: 'flex', alignItems: 'center',
  },
  notifBadge: {
    position: 'absolute', top: -6, right: -6,
    backgroundColor: '#6B21A8', color: '#fff',
    fontSize: 10, fontWeight: 700, borderRadius: 999,
    minWidth: 18, height: 18,
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px',
  },
  btnNuevaCampana: {
    backgroundColor: '#6B21A8', color: '#fff',
    border: 'none', borderRadius: 10,
    padding: '12px 22px', fontSize: 14, fontWeight: 600, cursor: 'pointer',
  },
  seccionTitulo: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 },
  seccionH2:     { fontSize: 16, fontWeight: 600, color: '#111111' },
  seccionCount:  {
    backgroundColor: '#E5E7EB', color: '#4B5563',
    fontSize: 12, fontWeight: 600, borderRadius: 999, padding: '2px 8px',
  },
  tarjetasGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))',
    gap: 24,
  },

  // Tarjeta base
  tarjeta: {
    backgroundColor: '#FFFFFF', borderRadius: 16,
    border: '1px solid #E5E7EB',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    padding: 28, display: 'flex', flexDirection: 'column', gap: 24,
  },
  tarjetaNueva: {
    borderTop: '3px solid #16A34A',
    boxShadow: '0 4px 16px rgba(22,163,74,0.1)',
    animation: 'fadeIn 0.4s ease',
  },

  // Banner interno "en directo"
  nuevaBanner: {
    display: 'flex', alignItems: 'center', gap: 8,
    backgroundColor: '#F0FDF4', color: '#15803D',
    fontSize: 12, fontWeight: 600,
    padding: '7px 12px', borderRadius: 8,
    marginBottom: -8,
  },
  nuevaPulso: {
    fontSize: 8,
    color: '#16A34A',
    animation: 'pulse 1s ease-in-out infinite',
    display: 'inline-block',
  },

  // Cabecera tarjeta
  tarjetaHeader:  { display: 'flex', alignItems: 'flex-start', gap: 14 },
  avatarWrapper:  { flexShrink: 0 },
  avatar: {
    width: 52, height: 52, borderRadius: '50%',
    objectFit: 'cover', border: '2px solid #E5E7EB',
  },
  tarjetaTitulo: { flex: 1 },
  campaNombre:   { fontSize: 17, fontWeight: 600, color: '#111111', marginBottom: 4 },
  campaPersonaje:{ fontSize: 13, color: '#9CA3AF' },
  badgesCol:     { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 },
  badgeActiva: {
    backgroundColor: '#DCFCE7', color: '#166534',
    fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 999,
  },
  badgeAlerta: {
    backgroundColor: '#FEE2E2', color: '#991B1B',
    fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 999,
  },
  badgeNueva: {
    backgroundColor: '#DCFCE7', color: '#166534',
    fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 999,
  },
  badgeNuevaCamp: {
    backgroundColor: '#6B21A8', color: '#fff',
    fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 999,
    letterSpacing: '0.05em',
  },

  // Métricas
  metricasGrid:   { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  metricaBox:     {
    display: 'flex', flexDirection: 'column', gap: 4,
    padding: '12px 14px', backgroundColor: '#F8F9FA', borderRadius: 10,
  },
  metricaFila:    { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  metricaValor:   { fontSize: 22, fontWeight: 700, color: '#111111', letterSpacing: '-0.5px' },
  metricaEtiqueta:{ fontSize: 12, color: '#9CA3AF' },
  tendenciaChip: {
    fontSize: 11, fontWeight: 600, borderRadius: 999,
    padding: '2px 7px', display: 'flex', alignItems: 'center', gap: 1,
  },
  chipEnCurso: {
    fontSize: 11, fontWeight: 600, borderRadius: 999,
    padding: '2px 8px', color: '#9CA3AF', backgroundColor: '#F3F4F6',
  },

  // Barra de progreso
  barraWrapper: { display: 'flex', flexDirection: 'column', gap: 8 },
  barraHeader:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  barraLabel:   { fontSize: 12, color: '#9CA3AF', fontWeight: 500 },
  barraCount:   { fontSize: 13 },
  barraTrack:   {
    height: 6, backgroundColor: '#E5E7EB', borderRadius: 999, overflow: 'hidden',
  },
  barraFill: {
    height: '100%', backgroundColor: '#6B21A8',
    borderRadius: 999, transition: 'width 0.3s ease',
  },

  // Pie tarjeta
  tarjetaFooter: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
    borderTop: '1px solid #E5E7EB', paddingTop: 16,
  },
  footerIzq:         { display: 'flex', flexDirection: 'column', gap: 5 },
  inicioTexto:       { fontSize: 12, color: '#9CA3AF' },
  proximaPublicacion:{ fontSize: 12, color: '#4B5563' },
  btnDetalle: {
    background: 'none', border: '1px solid #E5E7EB',
    borderRadius: 8, padding: '7px 16px',
    fontSize: 13, fontWeight: 500, color: '#4B5563', cursor: 'pointer',
  },
};
