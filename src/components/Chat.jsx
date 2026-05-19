import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { GUION_CHAT, PANEL_SPECS, PANEL_SPECS_VALORES, PERSONAJES } from '../data';

const TYPING_SPEED = 15; // ms por carácter

let keySeq = 0;
const nextKey = () => `m-${++keySeq}`;

// ─── Detección de soporte STT ────────────────────
const SOPORTA_STT = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
const SRClass = SOPORTA_STT
  ? (window.SpeechRecognition || window.webkitSpeechRecognition)
  : null;

export default function Chat() {
  const navigate = useNavigate();

  // Estado de conversación
  const [mensajes, setMensajes]         = useState([]);
  const [textoTyping, setTextoTyping]   = useState('');
  const [isTyping, setIsTyping]         = useState(false);
  const [paso, setPaso]                 = useState(0);
  const [esperando, setEsperando]       = useState(false);
  const [completados, setCompletados]   = useState(0);
  const [imagenSubida, setImagenSubida] = useState(false);

  // Estado de voz
  const [micActivo,   setMicActivo]   = useState(false);
  const [isHablando,  setIsHablando]  = useState(false);

  // Refs
  const intervalRef    = useRef(null);
  const bottomRef      = useRef(null);
  const recogRef       = useRef(null);
  const voicesRef      = useRef([]);
  const safetyTimerRef = useRef(null);

  // ── Scroll al fondo ──────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mensajes, textoTyping, esperando]);

  // ── Cargar voces TTS ─────────────────────────────
  useEffect(() => {
    const load = () => {
      voicesRef.current = window.speechSynthesis?.getVoices() || [];
    };
    load();
    window.speechSynthesis?.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis?.removeEventListener('voiceschanged', load);
  }, []);

  // ── Limpieza al desmontar ─────────────────────────
  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(safetyTimerRef.current);
      window.speechSynthesis?.cancel();
      try { recogRef.current?.stop(); } catch (_) {}
    };
  }, []);

  // ─────────────────────────────────────────────────
  // TTS: hablar un texto con voz española
  // ─────────────────────────────────────────────────
  const speakMessage = useCallback((texto, onEnd) => {
    if (!window.speechSynthesis) { onEnd?.(); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang   = 'es-ES';
    u.rate   = 0.93;
    u.pitch  = 1.1;
    u.volume = 1;
    const voz =
      voicesRef.current.find(v => v.lang.startsWith('es') && v.localService) ||
      voicesRef.current.find(v => v.lang.startsWith('es'));
    if (voz) u.voice = voz;
    setIsHablando(true);
    u.onend   = () => { setIsHablando(false); onEnd?.(); };
    u.onerror = () => { setIsHablando(false); onEnd?.(); };
    window.speechSynthesis.speak(u);
  }, []);

  // ─────────────────────────────────────────────────
  // STT: iniciar reconocimiento de voz
  // ─────────────────────────────────────────────────
  const detenerMic = useCallback(() => {
    try { recogRef.current?.stop(); } catch (_) {}
    recogRef.current = null;
    setMicActivo(false);
  }, []);

  const iniciarMic = useCallback((onResultado) => {
    if (!SOPORTA_STT || !SRClass) return;
    detenerMic();
    const recog = new SRClass();
    recog.lang            = 'es-ES';
    recog.continuous      = false;
    recog.interimResults  = false;
    recog.maxAlternatives = 1;
    recog.onstart  = () => setMicActivo(true);
    recog.onend    = () => setMicActivo(false);
    recog.onerror  = () => setMicActivo(false);
    recog.onresult = (e) => {
      const t = e.results[0]?.[0]?.transcript;
      if (t) onResultado(t);
    };
    recogRef.current = recog;
    try { recog.start(); } catch (_) {}
  }, [detenerMic]);

  // ─────────────────────────────────────────────────
  // Typing: anima el texto de la IA carácter a carácter
  // ─────────────────────────────────────────────────
  const typeMessage = useCallback((texto, onDone) => {
    clearInterval(intervalRef.current);
    setTextoTyping('');
    setIsTyping(true);
    let i = 0;
    intervalRef.current = setInterval(() => {
      i++;
      setTextoTyping(texto.slice(0, i));
      if (i >= texto.length) {
        clearInterval(intervalRef.current);
        setTextoTyping('');
        setIsTyping(false);
        setMensajes(prev => [...prev, { tipo: 'ia', texto, key: nextKey() }]);
        onDone?.();
      }
    }, TYPING_SPEED);
  }, []);

  // ─────────────────────────────────────────────────
  // Iniciar intercambio N (IA habla + tipea)
  // ─────────────────────────────────────────────────
  const iniciarPaso = useCallback((idx) => {
    if (idx >= GUION_CHAT.length) return;
    const ex = GUION_CHAT[idx];

    let typingDone = false;
    let ttsDone    = false;
    let resuelto   = false;

    const checkDone = () => {
      if (resuelto || !typingDone || !ttsDone) return;
      resuelto = true;
      clearTimeout(safetyTimerRef.current);
      if (ex.transicion) {
        setTimeout(() => navigate('/transicion'), 1000);
        return;
      }
      setEsperando(true); // mic y botón solo aparecen cuando TTS ha terminado
    };

    // Seguridad: si TTS nunca llama onEnd, desbloquear tras 25 s
    safetyTimerRef.current = setTimeout(() => {
      ttsDone = true;
      checkDone();
    }, 25000);

    // Typing y TTS corren en paralelo; checkDone espera a los dos
    typeMessage(ex.ia, () => { typingDone = true; checkDone(); });
    speakMessage(ex.ia, () => { ttsDone   = true; checkDone(); });
  }, [typeMessage, speakMessage, navigate]);

  // Primer intercambio al montar
  useEffect(() => {
    const t = setTimeout(() => iniciarPaso(0), 400);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ─────────────────────────────────────────────────
  // Avanzar al siguiente intercambio
  // ─────────────────────────────────────────────────
  const avanzar = useCallback((pasoIdx, textoCliente) => {
    window.speechSynthesis?.cancel();
    setIsHablando(false);
    detenerMic();
    const ex = GUION_CHAT[pasoIdx];
    setEsperando(false);
    if (textoCliente) {
      setMensajes(prev => [
        ...prev,
        { tipo: 'cliente', texto: textoCliente, key: nextKey() },
      ]);
    }
    setCompletados(ex.id);
    const sig = pasoIdx + 1;
    setPaso(sig);
    if (sig < GUION_CHAT.length) {
      setTimeout(() => iniciarPaso(sig), 700);
    }
  }, [iniciarPaso, detenerMic]);

  // ─────────────────────────────────────────────────
  // Auto-activar micrófono cuando la IA termina de hablar
  // ─────────────────────────────────────────────────
  useEffect(() => {
    if (!esperando) { detenerMic(); return; }
    const exActual = GUION_CHAT[Math.min(paso, GUION_CHAT.length - 1)];
    if (exActual.mostrarSubidaImagen) return; // mic no aplica para upload
    const t = setTimeout(() => {
      iniciarMic(() => avanzar(paso, GUION_CHAT[paso].cliente));
    }, 600);
    return () => { clearTimeout(t); detenerMic(); };
  }, [esperando, paso]); // eslint-disable-line react-hooks/exhaustive-deps

  // ─────────────────────────────────────────────────
  // Handlers de interacción manual
  // ─────────────────────────────────────────────────
  const handleClienteResponde = () => {
    if (!esperando) return;
    avanzar(paso, GUION_CHAT[paso].cliente);
  };

  const handleImagenSubida = (e) => {
    const file = e.target.files?.[0];
    if (!file || !esperando) return;
    setImagenSubida(true);
    avanzar(5, `📎 ${file.name}`);
  };

  // ─────────────────────────────────────────────────
  // Derivados del estado actual
  // ─────────────────────────────────────────────────
  const ex             = GUION_CHAT[Math.min(paso, GUION_CHAT.length - 1)];
  const mostrarBoton   = esperando && !!ex.cliente && !ex.mostrarSubidaImagen;
  const mostrarUpload  = esperando && !!ex.mostrarSubidaImagen && !imagenSubida;
  const mostrarPersonajes = esperando && !!ex.mostrarPersonajes;
  const panelHL        = !!(esperando && ex.mostrarResumen);

  // ─────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────
  return (
    <div style={s.root}>

      {/* ── Barra superior ── */}
      <div style={s.topBar}>
        <div style={s.topLogo}>
          <span style={s.topLogoP}>Phantom</span>
          <span style={s.topLogoA}>Agency</span>
        </div>
        <span style={s.topTitle}>Nueva campaña</span>
        <div style={s.topRight} />
      </div>

      {/* ── Dos columnas ── */}
      <div style={s.body}>

        {/* ── Chat ── */}
        <div style={s.chatCol}>

          {/* Cabecera ARIA */}
          <div style={s.chatHeader}>
            <div style={s.ariaAvatarWrap}>
              <div style={s.ariaAvatar}>AR</div>
              <span style={s.ariaDot} />
            </div>
            <div style={s.ariaInfo}>
              <span style={s.ariaName}>ARIA</span>
              <span style={s.ariaSub}>Asistente de campaña · Phantom Agency</span>
            </div>
            <div style={s.ariaOnline}>
              <span style={s.ariaOnlineDot} />
              En línea
            </div>
          </div>

          {/* Mensajes */}
          <div style={s.msgArea}>

            {mensajes.map(m => (
              <div key={m.key} style={m.tipo === 'ia' ? s.rowIA : s.rowCliente}>
                {m.tipo === 'ia' && <div style={s.miniAvatar}>AR</div>}
                <div style={{
                  ...(m.tipo === 'ia' ? s.bubbleIA : s.bubbleCliente),
                  animation: 'fadeIn 0.2s ease',
                }}>
                  {m.texto}
                </div>
              </div>
            ))}

            {/* Typing en tiempo real */}
            {isTyping && (
              <div style={s.rowIA}>
                <div style={s.miniAvatar}>AR</div>
                <div style={s.bubbleIA}>
                  {textoTyping}
                  <span style={s.cursor}>▋</span>
                </div>
              </div>
            )}

            {/* Galería de personajes (intercambio 5) */}
            {mostrarPersonajes && (
              <div style={s.galeria}>
                {PERSONAJES.map(p => (
                  <div key={p.id}
                    style={p.id === 'nico'
                      ? { ...s.personajeCard, ...s.personajeCardSel }
                      : s.personajeCard}
                  >
                    {p.id === 'nico' && <span style={s.badgeRec}>★ Recomendado</span>}
                    <img
                      src={p.imagenes.perfil}
                      alt={p.nombre}
                      style={s.personajeImg}
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                    <div style={s.personajeNombre}>{p.nombre}</div>
                    <div style={s.personajeNicho}>{p.nicho}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Zona de upload (intercambio 6) */}
            {mostrarUpload && (
              <div style={s.uploadZone}>
                <input
                  type="file"
                  id="file-upload"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleImagenSubida}
                />
                <label htmlFor="file-upload" style={s.uploadLabel}>
                  <span style={{ fontSize: 32 }}>📎</span>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>
                    Subir imagen del producto
                  </span>
                  <span style={s.uploadSub}>Haz clic para seleccionar · PNG, JPG</span>
                </label>
              </div>
            )}

            {/* Botón de respuesta pre-programada (fallback si no hay mic) */}
            {mostrarBoton && (
              <div style={s.btnClienteWrap}>
                <span style={s.btnClienteHint}>
                  {SOPORTA_STT ? 'Habla o pulsa para responder' : 'Pulsa para responder'}
                </span>
                <button style={s.btnCliente} onClick={handleClienteResponde}>
                  {ex.cliente}
                </button>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* ── Barra de voz / estado ── */}
          <div style={s.micBar}>
            {isTyping && (
              <span style={s.ariaTipando}>ARIA está escribiendo...</span>
            )}
            {!isTyping && isHablando && !esperando && (
              <span style={s.ariaHablando}>🔊 ARIA está hablando...</span>
            )}

            {esperando && !ex.mostrarSubidaImagen && (
              micActivo ? (
                <div style={s.micEscuchando}>
                  <span style={{ fontSize: 18, animation: 'pulse 1s ease-in-out infinite', display: 'inline-block' }}>
                    🎤
                  </span>
                  <span style={s.micTexto}>Escuchando… puedes hablar ahora</span>
                  <div style={s.micOndaWrap}>
                    <span style={s.micOnda} />
                  </div>
                </div>
              ) : SOPORTA_STT ? (
                <button
                  style={s.micBtnReinicio}
                  onClick={() => iniciarMic(() => avanzar(paso, GUION_CHAT[paso].cliente))}
                >
                  🎤 Volver a escuchar
                </button>
              ) : null
            )}
          </div>

        </div>

        {/* ── Panel de especificaciones ── */}
        <div style={{ ...s.specPanel, ...(panelHL ? s.specPanelHL : {}) }}>
          <div style={s.specTitle}>Especificaciones</div>

          <div style={s.specList}>
            {PANEL_SPECS.map(spec => {
              const activo = spec.activoEn <= completados;
              return (
                <div key={spec.id} style={s.specRow}>
                  <span style={{ ...s.specLabel, ...(activo ? s.specLabelAct : {}) }}>
                    {spec.label}
                  </span>
                  <span style={{ ...s.specVal, ...(activo ? s.specValAct : {}) }}>
                    {activo ? PANEL_SPECS_VALORES[spec.id] : '—'}
                  </span>
                </div>
              );
            })}
          </div>

          {panelHL && (
            <div style={s.resumenBadge}>✓ Resumen completo — listo para aprobar</div>
          )}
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
    backgroundColor: 'var(--color-bg)',
  },

  // Top bar
  topBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 28px',
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid #E5E7EB',
    flexShrink: 0,
    position: 'relative',
  },
  topLogo: { display: 'flex' },
  topLogoP: { fontSize: 16, fontWeight: 700, color: '#111111', letterSpacing: '-0.4px' },
  topLogoA: { fontSize: 16, fontWeight: 700, color: '#6B21A8', letterSpacing: '-0.4px' },
  topTitle: {
    fontSize: 14,
    fontWeight: 500,
    color: '#4B5563',
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
  },
  topRight: { width: 120 },

  // Layout principal
  body: { display: 'flex', flex: 1, minHeight: 0 },

  // Columna chat
  chatCol: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    borderRight: '1px solid #E5E7EB',
    minWidth: 0,
  },
  chatHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '16px 28px',
    borderBottom: '1px solid #E5E7EB',
    flexShrink: 0,
  },
  ariaAvatarWrap: { position: 'relative', flexShrink: 0 },
  ariaAvatar: {
    width: 44, height: 44,
    borderRadius: '50%',
    backgroundColor: '#6B21A8',
    color: '#fff',
    fontSize: 12, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    letterSpacing: '0.5px',
  },
  ariaDot: {
    position: 'absolute', bottom: 1, right: 1,
    width: 10, height: 10,
    borderRadius: '50%',
    backgroundColor: '#22C55E',
    border: '2px solid #fff',
    display: 'block',
  },
  ariaInfo: { display: 'flex', flexDirection: 'column', gap: 2, flex: 1 },
  ariaName: { fontSize: 15, fontWeight: 600, color: '#111111' },
  ariaSub:  { fontSize: 12, color: '#9CA3AF' },
  ariaOnline: {
    display: 'flex', alignItems: 'center', gap: 6,
    fontSize: 12, color: '#16A34A', fontWeight: 500,
  },
  ariaOnlineDot: {
    width: 7, height: 7, borderRadius: '50%',
    backgroundColor: '#22C55E', display: 'inline-block',
  },

  // Mensajes
  msgArea: {
    flex: 1,
    overflowY: 'auto',
    padding: '28px 28px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  rowIA: {
    display: 'flex', alignItems: 'flex-start', gap: 10,
    maxWidth: '78%', alignSelf: 'flex-start',
  },
  rowCliente: {
    display: 'flex', justifyContent: 'flex-end',
    maxWidth: '78%', alignSelf: 'flex-end',
  },
  miniAvatar: {
    width: 30, height: 30, borderRadius: '50%',
    backgroundColor: '#6B21A8', color: '#fff',
    fontSize: 9, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0, marginTop: 2,
  },
  bubbleIA: {
    backgroundColor: '#F3E8FF', color: '#111111',
    padding: '12px 16px',
    borderRadius: '4px 16px 16px 16px',
    fontSize: 14, lineHeight: 1.65, wordBreak: 'break-word',
  },
  bubbleCliente: {
    backgroundColor: '#111111', color: '#FFFFFF',
    padding: '12px 16px',
    borderRadius: '16px 4px 16px 16px',
    fontSize: 14, lineHeight: 1.65, wordBreak: 'break-word',
  },
  cursor: {
    display: 'inline-block', marginLeft: 1,
    animation: 'blink 0.7s step-end infinite',
    color: '#6B21A8',
  },

  // Galería personajes
  galeria: {
    display: 'flex', gap: 12,
    padding: '8px 0 4px 40px',
    flexWrap: 'wrap',
    animation: 'fadeIn 0.3s ease',
  },
  personajeCard: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
    padding: '14px 16px',
    border: '2px solid #E5E7EB', borderRadius: 14,
    backgroundColor: '#FFFFFF', minWidth: 110,
    position: 'relative', opacity: 0.55,
  },
  personajeCardSel: {
    border: '2px solid #6B21A8', backgroundColor: '#F9F5FF',
    opacity: 1, boxShadow: '0 0 0 3px #EDE9FE',
  },
  personajeImg: {
    width: 60, height: 60, borderRadius: '50%',
    objectFit: 'cover', border: '2px solid #E5E7EB',
    backgroundColor: '#F3E8FF',
  },
  personajeNombre: { fontSize: 13, fontWeight: 700, color: '#111111' },
  personajeNicho:  { fontSize: 10, color: '#9CA3AF', textAlign: 'center' },
  badgeRec: {
    position: 'absolute', top: -9,
    backgroundColor: '#6B21A8', color: '#fff',
    fontSize: 9, fontWeight: 700,
    padding: '2px 8px', borderRadius: 999, whiteSpace: 'nowrap',
  },

  // Upload
  uploadZone: {
    border: '2px dashed #6B21A8', borderRadius: 14,
    padding: '24px', marginLeft: 40, cursor: 'pointer',
    animation: 'fadeIn 0.3s ease', backgroundColor: '#FDFAFF',
  },
  uploadLabel: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    gap: 8, cursor: 'pointer', userSelect: 'none',
  },
  uploadSub: { fontSize: 12, color: '#9CA3AF' },

  // Botón respuesta cliente
  btnClienteWrap: {
    display: 'flex', flexDirection: 'column', alignItems: 'flex-end',
    gap: 5, alignSelf: 'flex-end', maxWidth: '72%',
    animation: 'fadeIn 0.25s ease',
  },
  btnClienteHint: { fontSize: 11, color: '#9CA3AF', fontStyle: 'italic' },
  btnCliente: {
    backgroundColor: '#F9F5FF', color: '#6B21A8',
    border: '2px solid #6B21A8',
    borderRadius: '16px 4px 16px 16px',
    padding: '12px 18px', fontSize: 14, fontWeight: 500,
    cursor: 'pointer', textAlign: 'left', lineHeight: 1.55,
  },

  // Barra de voz
  micBar: {
    flexShrink: 0,
    padding: '12px 28px',
    borderTop: '1px solid #E5E7EB',
    backgroundColor: '#FAFAFA',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    minHeight: 54, gap: 12,
  },
  ariaTipando:  { fontSize: 12, color: '#9CA3AF', fontStyle: 'italic' },
  ariaHablando: { fontSize: 12, color: '#6B21A8', fontStyle: 'italic', fontWeight: 500 },
  micEscuchando: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '8px 20px',
    backgroundColor: '#FEF2F2', border: '1px solid #FECACA',
    borderRadius: 999, position: 'relative',
  },
  micTexto: { fontSize: 13, fontWeight: 500, color: '#DC2626' },
  micOndaWrap: { position: 'relative', width: 20, height: 20 },
  micOnda: {
    position: 'absolute',
    top: '50%', left: '50%',
    transform: 'translate(-50%,-50%)',
    borderRadius: '50%',
    backgroundColor: 'rgba(220,38,38,0.25)',
    animation: 'onda 1.2s ease-out infinite',
    display: 'block',
  },
  micBtnReinicio: {
    background: 'none', border: '1px solid #D1D5DB',
    borderRadius: 999, padding: '7px 18px',
    fontSize: 13, color: '#4B5563', cursor: 'pointer',
  },

  // Panel specs
  specPanel: {
    width: 340, flexShrink: 0,
    backgroundColor: 'var(--color-bg)',
    borderLeft: '1px solid #E5E7EB',
    padding: '28px 22px', overflowY: 'auto',
    transition: 'border-color 0.3s, box-shadow 0.3s',
  },
  specPanelHL: {
    borderLeft: '2px solid #6B21A8',
    boxShadow: '-4px 0 16px rgba(107,33,168,0.08)',
  },
  specTitle: {
    fontSize: 11, fontWeight: 700, color: '#9CA3AF',
    letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 18,
  },
  specList: { display: 'flex', flexDirection: 'column' },
  specRow: {
    display: 'flex', flexDirection: 'column', gap: 3,
    padding: '10px 0', borderBottom: '1px solid #E5E7EB',
  },
  specLabel: {
    fontSize: 10, fontWeight: 600, color: '#D1D5DB',
    textTransform: 'uppercase', letterSpacing: '0.06em',
    transition: 'color 0.3s',
  },
  specLabelAct: { color: '#6B21A8' },
  specVal: { fontSize: 13, color: '#D1D5DB', fontWeight: 400, transition: 'color 0.3s' },
  specValAct: { color: '#111111', fontWeight: 500 },
  resumenBadge: {
    marginTop: 18,
    backgroundColor: '#DCFCE7', color: '#166534',
    fontSize: 12, fontWeight: 600,
    padding: '10px 14px', borderRadius: 10, textAlign: 'center',
    animation: 'fadeIn 0.3s ease',
  },
};
