import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CAMPANAS_ACTIVAS, PERSONAJES } from '../data';

const nico = PERSONAJES.find(p => p.id === 'nico');

const NAV_ITEMS = [
  { label: 'Campañas',      activo: true  },
  { label: 'Historial',     activo: false },
  { label: 'Facturación',   activo: false },
  { label: 'Configuración', activo: false },
];

function tendencia(actual, anterior) {
  const diff = actual - anterior;
  const pct = Math.abs((diff / anterior) * 100).toFixed(1);
  return { sube: diff >= 0, pct };
}

function Flecha({ sube }) {
  return (
    <svg
      width="12" height="12" viewBox="0 0 12 12" fill="none"
      style={{ display: 'inline', marginRight: 2 }}
    >
      {sube
        ? <path d="M6 10V2M6 2L2 6M6 2L10 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        : <path d="M6 2v8M6 10L2 6M6 10L10 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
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
  const pct = Math.round((publicados / total) * 100);
  return (
    <div style={s.barraWrapper}>
      <div style={s.barraHeader}>
        <span style={s.barraLabel}>Posts publicados</span>
        <span style={s.barraCount}>
          <strong style={{ color: 'var(--color-black)' }}>{publicados}</strong>
          <span style={{ color: 'var(--color-gray-400)' }}> / {total}</span>
        </span>
      </div>
      <div style={s.barraTrack}>
        <div style={{ ...s.barraFill, width: `${pct}%` }} />
      </div>
    </div>
  );
}

function TarjetaCampana({ campana }) {
  const tendEng = tendencia(campana.engagementRate, campana.engagementRateAnterior);
  const tendAlc = tendencia(campana.alcance, campana.alcanceAnterior);
  const conAlerta = Boolean(campana.alerta);

  return (
    <div style={s.tarjeta}>
      {/* Cabecera */}
      <div style={s.tarjetaHeader}>
        <div style={s.avatarWrapper}>
          <img
            src={nico.imagenes.perfil}
            alt="NICO"
            style={s.avatar}
            onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
          />
          <div style={{ ...s.avatarFallback, display: 'none' }}>N</div>
        </div>
        <div style={s.tarjetaTitulo}>
          <h3 style={s.campañaNombre}>{campana.nombre}</h3>
          <span style={s.campañaPersonaje}>{campana.personaje} · {campana.cliente}</span>
        </div>
        <div style={s.badgesCol}>
          <span style={s.badgeActiva}>✓ Activa</span>
          {conAlerta && <span style={s.badgeAlerta}>⚠️ Engagement bajo</span>}
        </div>
      </div>

      {/* Métricas 2×2 */}
      <div style={s.metricasGrid}>
        <MetricaBox
          valor={`${campana.engagementRate}%`}
          etiqueta="Engagement rate"
          tendenciaData={tendEng}
          colorValor={conAlerta ? '#DC2626' : undefined}
        />
        <MetricaBox
          valor={campana.alcance.toLocaleString('es-ES')}
          etiqueta="Alcance"
          tendenciaData={tendAlc}
          colorValor={conAlerta ? '#EA580C' : undefined}
        />
        <MetricaBox
          valor={`${campana.costeMensual.toLocaleString('es-ES')}€`}
          etiqueta="Coste mensual"
          tendenciaData={{ sube: true, pct: '0.0' }}
        />
        <MetricaBox
          valor={`${campana.roiEstimado}x`}
          etiqueta="ROI estimado"
          tendenciaData={tendEng}
        />
      </div>

      {/* Barra de progreso */}
      <BarraProgreso publicados={campana.postsPublicados} total={campana.postsTotal} />

      {/* Pie */}
      <div style={s.tarjetaFooter}>
        <div style={s.footerIzq}>
          <span style={s.inicioTexto}>Iniciada {campana.inicioHace}</span>
          <span style={s.proximaPublicacion}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle', color: 'var(--color-gray-400)' }}>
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

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={s.root}>
      {/* ── Sidebar ── */}
      <aside style={s.sidebar}>
        <div style={s.logoWrapper}>
          <span style={s.logoPhantom}>Phantom</span>
          <span style={s.logoAgency}>Agency</span>
        </div>
        <nav style={s.nav}>
          {NAV_ITEMS.map(item => (
            <div
              key={item.label}
              style={{
                ...s.navItem,
                ...(item.activo ? s.navItemActivo : s.navItemInactivo),
              }}
            >
              {item.label}
            </div>
          ))}
        </nav>
      </aside>

      {/* ── Main ── */}
      <main style={s.main}>
        <div style={s.header}>
          <div>
            <h1 style={s.saludo}>Bienvenido, Carlos</h1>
            <p style={s.subtitulo}>FitZone España</p>
          </div>
          <div style={s.headerDerecha}>
            <button style={s.btnNotif} aria-label="Notificaciones">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span style={s.notifBadge}>2</span>
            </button>
            <button style={s.btnNuevaCampana} onClick={() => navigate('/chat')}>
              + Nueva campaña
            </button>
          </div>
        </div>

        <div style={s.seccionTitulo}>
          <h2 style={s.seccionH2}>Campañas activas</h2>
          <span style={s.seccionCount}>{CAMPANAS_ACTIVAS.length}</span>
        </div>

        <div style={s.tarjetasGrid}>
          {CAMPANAS_ACTIVAS.map(c => (
            <TarjetaCampana key={c.id} campana={c} />
          ))}
        </div>
      </main>
    </div>
  );
}

// ─── Estilos ───────────────────────────────────
const s = {
  root: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: 'var(--color-bg)',
    fontFamily: 'Inter, sans-serif',
  },

  // Sidebar
  sidebar: {
    width: 220,
    minHeight: '100vh',
    backgroundColor: 'var(--color-white)',
    borderRight: '1px solid var(--color-gray-200)',
    display: 'flex',
    flexDirection: 'column',
    padding: '32px 0',
    flexShrink: 0,
  },
  logoWrapper: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: 1,
    paddingLeft: 24,
    marginBottom: 40,
  },
  logoPhantom: {
    fontSize: 20,
    fontWeight: 700,
    color: 'var(--color-black)',
    letterSpacing: '-0.5px',
  },
  logoAgency: {
    fontSize: 20,
    fontWeight: 700,
    color: 'var(--color-purple)',
    letterSpacing: '-0.5px',
  },
  nav: { display: 'flex', flexDirection: 'column', gap: 4 },
  navItem: {
    padding: '10px 24px',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    borderRadius: '0 8px 8px 0',
    marginRight: 12,
  },
  navItemActivo: { backgroundColor: '#F3E8FF', color: 'var(--color-purple)' },
  navItemInactivo: { color: 'var(--color-gray-600)', opacity: 0.4 },

  // Main
  main: { flex: 1, padding: '40px 48px', overflowY: 'auto' },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 40,
  },
  saludo: {
    fontSize: 28,
    fontWeight: 700,
    color: 'var(--color-black)',
    marginBottom: 4,
  },
  subtitulo: { fontSize: 14, color: 'var(--color-gray-400)' },
  headerDerecha: { display: 'flex', alignItems: 'center', gap: 16 },
  btnNotif: {
    position: 'relative',
    background: 'none',
    border: '1px solid var(--color-gray-200)',
    borderRadius: 10,
    padding: '8px 10px',
    cursor: 'pointer',
    color: 'var(--color-gray-600)',
    display: 'flex',
    alignItems: 'center',
  },
  notifBadge: {
    position: 'absolute',
    top: -6, right: -6,
    backgroundColor: 'var(--color-purple)',
    color: '#fff',
    fontSize: 10,
    fontWeight: 700,
    borderRadius: 999,
    minWidth: 18,
    height: 18,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 4px',
  },
  btnNuevaCampana: {
    backgroundColor: 'var(--color-purple)',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    padding: '12px 22px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
  },

  // Sección
  seccionTitulo: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 },
  seccionH2: { fontSize: 16, fontWeight: 600, color: 'var(--color-black)' },
  seccionCount: {
    backgroundColor: 'var(--color-gray-200)',
    color: 'var(--color-gray-600)',
    fontSize: 12,
    fontWeight: 600,
    borderRadius: 999,
    padding: '2px 8px',
  },

  // Grid de tarjetas
  tarjetasGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))',
    gap: 24,
  },
  tarjeta: {
    backgroundColor: 'var(--color-white)',
    borderRadius: 16,
    border: '1px solid var(--color-gray-200)',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    padding: 28,
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
  },

  // Cabecera de tarjeta
  tarjetaHeader: { display: 'flex', alignItems: 'flex-start', gap: 14 },
  avatarWrapper: { flexShrink: 0 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid var(--color-gray-200)',
  },
  avatarFallback: {
    width: 52,
    height: 52,
    borderRadius: '50%',
    backgroundColor: '#F3E8FF',
    color: 'var(--color-purple)',
    fontSize: 20,
    fontWeight: 700,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tarjetaTitulo: { flex: 1 },
  campañaNombre: { fontSize: 17, fontWeight: 600, color: 'var(--color-black)', marginBottom: 4 },
  campañaPersonaje: { fontSize: 13, color: 'var(--color-gray-400)' },
  badgesCol: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 },
  badgeActiva: {
    backgroundColor: '#DCFCE7',
    color: '#166534',
    fontSize: 11,
    fontWeight: 600,
    padding: '3px 10px',
    borderRadius: 999,
  },
  badgeAlerta: {
    backgroundColor: '#FEE2E2',
    color: '#991B1B',
    fontSize: 11,
    fontWeight: 600,
    padding: '3px 10px',
    borderRadius: 999,
  },

  // Métricas
  metricasGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  metricaBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    padding: '12px 14px',
    backgroundColor: 'var(--color-bg)',
    borderRadius: 10,
  },
  metricaFila: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  metricaValor: {
    fontSize: 22,
    fontWeight: 700,
    color: 'var(--color-black)',
    letterSpacing: '-0.5px',
  },
  tendenciaChip: {
    fontSize: 11,
    fontWeight: 600,
    borderRadius: 999,
    padding: '2px 7px',
    display: 'flex',
    alignItems: 'center',
    gap: 1,
  },
  metricaEtiqueta: { fontSize: 12, color: 'var(--color-gray-400)' },

  // Barra de progreso
  barraWrapper: { display: 'flex', flexDirection: 'column', gap: 8 },
  barraHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  barraLabel: { fontSize: 12, color: 'var(--color-gray-400)', fontWeight: 500 },
  barraCount: { fontSize: 13 },
  barraTrack: {
    height: 6,
    backgroundColor: 'var(--color-gray-200)',
    borderRadius: 999,
    overflow: 'hidden',
  },
  barraFill: {
    height: '100%',
    backgroundColor: 'var(--color-purple)',
    borderRadius: 999,
    transition: 'width 0.3s ease',
  },

  // Pie de tarjeta
  tarjetaFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTop: '1px solid var(--color-gray-200)',
    paddingTop: 16,
  },
  footerIzq: { display: 'flex', flexDirection: 'column', gap: 5 },
  inicioTexto: { fontSize: 12, color: 'var(--color-gray-400)' },
  proximaPublicacion: { fontSize: 12, color: 'var(--color-gray-600)' },
  btnDetalle: {
    background: 'none',
    border: '1px solid var(--color-gray-200)',
    borderRadius: 8,
    padding: '7px 16px',
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--color-gray-600)',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
};
