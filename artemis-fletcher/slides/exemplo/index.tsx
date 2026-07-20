// MEDIUM: framer-motion + css
// FUNCAO: prefab — port exato do deck 03 (validado visualmente nivel pitch real)
// REDUCED-MOTION: framer respeita prefers-reduced + .plus-* @media reduced fallback

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { Deck } from '../../src/lib/pageType';

/**
 * EXEMPLO PREFAB — port direto do deck 03 (skill-generated/plus-deck).
 *
 * Mantém estrutura monolítica: tokens inline, Styles inline, components inline.
 * Diferença vs 03: export shape adaptado pro Fletcher Deck (id/title/pages),
 * removida dependência @open-slide/core (DesignSystem, Page).
 */

// ─── Local palette ────────────────────────────────────────────────────────────
const palette = {
  bg: '#08090a',
  text: '#f7f8f8',
  accent: '#29a56a',
  accentSoft: '#5fd49a',
  accentDim: '#1a6b46',
  surface: '#0e0f12',
  surfaceHi: '#14161a',
  surfaceMax: '#1a1c21',
  textSoft: '#c7c9d1',
  muted: '#6f727c',
  dim: '#3e4048',
  border: 'rgba(255,255,255,0.07)',
  borderBright: 'rgba(255,255,255,0.14)',
  success: '#34d399',
  warning: '#fbbf24',
  error: '#f87171',
  info: '#60a5fa',
};

const font = {
  sans: '"Inter", "SF Pro Display", system-ui, -apple-system, sans-serif',
  display: '"Inter", "SF Pro Display", system-ui, -apple-system, sans-serif',
  mono: '"JetBrains Mono", "SF Mono", ui-monospace, Menlo, monospace',
};

const fill = {
  width: '100%',
  height: '100%',
  background: palette.bg,
  color: palette.text,
  fontFamily: font.sans,
  letterSpacing: '-0.015em',
  overflow: 'hidden',
  position: 'relative' as const,
};

const radius = 16;

// ─── Animations CSS ───────────────────────────────────────────────────────────
const styles = `
  @keyframes plus-fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes plus-fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes plus-scaleIn {
    from { opacity: 0; transform: scale(.94); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes plus-pulse {
    0%, 100% { box-shadow: 0 0 0 0 ${palette.accent}66; }
    50%      { box-shadow: 0 0 0 16px ${palette.accent}00; }
  }
  @keyframes plus-grow {
    from { width: 0; }
    to   { width: var(--w, 100%); }
  }
  @keyframes plus-blink {
    0%, 49%   { opacity: 1; }
    50%, 100% { opacity: 0; }
  }
  @keyframes plus-shimmer {
    0%   { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  .plus-fadeUp { opacity: 0; animation: plus-fadeUp .9s cubic-bezier(.2,.7,.2,1) forwards; }
  .plus-fadeIn { opacity: 0; animation: plus-fadeIn 1.2s ease forwards; }
  .plus-scaleIn { opacity: 0; animation: plus-scaleIn .7s cubic-bezier(.2,.7,.2,1) forwards; }
  .plus-grow { animation: plus-grow 1.4s cubic-bezier(.2,.7,.2,1) forwards; }
  .plus-pulse { animation: plus-pulse 2s ease-in-out infinite; }
  .plus-caret::after {
    content: '';
    display: inline-block;
    width: 0.06em;
    height: 0.9em;
    background: currentColor;
    margin-left: 0.08em;
    vertical-align: baseline;
    animation: plus-blink 1.05s steps(1) infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .plus-fadeUp, .plus-fadeIn, .plus-scaleIn, .plus-grow {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
      width: var(--w, 100%) !important;
    }
    .plus-pulse { animation: none !important; }
  }
`;
const Styles = () => <style>{styles}</style>;

// ─── Shared chrome ────────────────────────────────────────────────────────────
const GridBg = () => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage:
        'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
      backgroundSize: '96px 96px',
      maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 70%)',
      WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 70%)',
    }}
  />
);

const AccentGlow = ({ x = '50%', y = '50%', size = 900, opacity = 0.18 }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: size,
      height: size,
      transform: 'translate(-50%, -50%)',
      background: `radial-gradient(circle, ${palette.accent}${Math.round(opacity * 255).toString(16).padStart(2, '0')} 0%, transparent 60%)`,
      pointerEvents: 'none',
    }}
  />
);

const Eyebrow = ({ children, style, className }: { children: React.ReactNode; style?: React.CSSProperties; className?: string }) => (
  <div
    className={className}
    style={{
      fontFamily: font.mono,
      fontSize: 22,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: palette.muted,
      ...style,
    }}
  >
    {children}
  </div>
);

const PlusLogo = ({ size = 96 }: { size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.22,
      background: `linear-gradient(135deg, ${palette.accent} 0%, ${palette.accentSoft} 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: `0 16px 40px -8px ${palette.accent}55, inset 0 1px 0 rgba(255,255,255,0.2)`,
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none">
      <path d="M12 4v16M4 12h16" stroke="#08090a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  </div>
);

const Pill = ({ children, color = palette.accent, bg }: { children: React.ReactNode; color?: string; bg?: string }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 14px',
      borderRadius: 999,
      background: bg ?? `${color}1f`,
      color,
      fontFamily: font.mono,
      fontSize: 18,
      letterSpacing: '0.05em',
      border: `1px solid ${color}33`,
      whiteSpace: 'nowrap' as const,
    }}
  >
    {children}
  </span>
);

const Card = ({ children, style, className }: { children: React.ReactNode; style?: React.CSSProperties; className?: string }) => (
  <div
    className={className}
    style={{
      background: palette.surface,
      border: `1px solid ${palette.border}`,
      borderRadius: radius,
      padding: 32,
      boxShadow: '0 24px 48px -16px rgba(0,0,0,0.4)',
      ...style,
    }}
  >
    {children}
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 01 — COVER
// ═══════════════════════════════════════════════════════════════════════════════
const Cover = () => (
  <div style={fill}>
    <Styles />
    <GridBg />
    <AccentGlow x="50%" y="40%" size={1100} opacity={0.22} />
    <div
      style={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 80,
        textAlign: 'center',
      }}
    >
      <div className="plus-scaleIn" style={{ marginBottom: 48 }}>
        <PlusLogo size={140} />
      </div>
      <Eyebrow className="plus-fadeUp" style={{ animationDelay: '.2s', marginBottom: 24 }}>
        Plus · Pitch deck
      </Eyebrow>
      <h1
        className="plus-fadeUp"
        style={{
          animationDelay: '.4s',
          fontFamily: font.display,
          fontSize: 168,
          fontWeight: 700,
          letterSpacing: '-0.04em',
          margin: 0,
          lineHeight: 1,
          background: `linear-gradient(180deg, ${palette.text} 0%, ${palette.textSoft} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        IA da Plus
      </h1>
      <p
        className="plus-fadeUp"
        style={{
          animationDelay: '.6s',
          fontFamily: font.display,
          fontSize: 56,
          fontWeight: 500,
          letterSpacing: '-0.02em',
          margin: '32px 0 0',
          color: palette.text,
          maxWidth: 1200,
        }}
      >
        Prospecção com IA <span style={{ color: palette.accent }}>que qualifica</span>.
      </p>
      <p
        className="plus-fadeUp"
        style={{
          animationDelay: '.8s',
          fontSize: 30,
          color: palette.muted,
          margin: '24px 0 0',
          fontFamily: font.mono,
        }}
      >
        CRM multi-workspace · WhatsApp · IA aplicada a vendas
      </p>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 02 — PROBLEM
// ═══════════════════════════════════════════════════════════════════════════════
const Problem = () => {
  const items = [
    { icon: '👥', title: 'SDR não escala', desc: 'Contratar mais gente = custo linear. Receita não acompanha.', tag: 'Custo' },
    { icon: '🚫', title: 'WhatsApp dá ban', desc: 'Sem rotação de números, conta cai. Receita morre junto.', tag: 'Risco' },
    { icon: '💥', title: 'Prompt deploy às cegas', desc: 'Mexe no agente, quebra em produção. Sem teste isolado, sem segurança.', tag: 'Bug' },
  ];
  return (
    <div style={fill}>
      <Styles />
      <GridBg />
      <div style={{ position: 'relative', height: '100%', padding: 80, display: 'flex', flexDirection: 'column' }}>
        <Eyebrow className="plus-fadeUp" style={{ marginBottom: 16 }}>
          O problema
        </Eyebrow>
        <h2
          className="plus-fadeUp"
          style={{
            animationDelay: '.15s',
            fontFamily: font.display,
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            margin: 0,
            lineHeight: 1.05,
          }}
        >
          Prospecção quebra<br />
          <span style={{ color: palette.muted }}>em 3 lugares.</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, marginTop: 'auto' }}>
          {items.map((it, i) => (
            <Card key={it.title} className="plus-fadeUp" style={{ animationDelay: `${0.4 + i * 0.18}s`, padding: 40 }}>
              <div style={{ fontSize: 56, marginBottom: 20 }}>{it.icon}</div>
              <Pill color={palette.error}>{it.tag}</Pill>
              <h3
                style={{
                  fontFamily: font.display,
                  fontSize: 44,
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  margin: '20px 0 12px',
                  color: palette.text,
                }}
              >
                {it.title}
              </h3>
              <p style={{ fontSize: 26, color: palette.textSoft, margin: 0, lineHeight: 1.4 }}>{it.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 03 — SOLUTION
// ═══════════════════════════════════════════════════════════════════════════════
const Solution = () => {
  const pillars = [
    { icon: '🤖', title: 'IA qualifica', desc: '6 cenários A-F. Sabe quem comprar, quem ignorar, quem nutrir.' },
    { icon: '🧪', title: 'Lab seguro', desc: 'Testa draft em isolamento. Promove só quando aprovar.' },
    { icon: '🛡️', title: 'Anti-ban', desc: 'Rotação de números. Saúde monitorada no dashboard.' },
    { icon: '🏢', title: 'Multi-workspace', desc: 'Agência roda 10+ contas isoladas. Sem cross-contamination.' },
  ];
  return (
    <div style={fill}>
      <Styles />
      <GridBg />
      <AccentGlow x="80%" y="20%" size={700} opacity={0.16} />
      <div style={{ position: 'relative', height: '100%', padding: 80, display: 'flex', flexDirection: 'column' }}>
        <Eyebrow className="plus-fadeUp">A solução</Eyebrow>
        <h2
          className="plus-fadeUp"
          style={{
            animationDelay: '.15s',
            fontFamily: font.display,
            fontSize: 88,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            margin: '16px 0 60px',
            lineHeight: 1.05,
            maxWidth: 1500,
          }}
        >
          IA da Plus resolve os 3 —<br />
          <span style={{ color: palette.accent }}>e adiciona um 4º.</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 28 }}>
          {pillars.map((p, i) => (
            <Card key={p.title} className="plus-fadeUp" style={{ animationDelay: `${0.35 + i * 0.12}s`, padding: 36, display: 'flex', gap: 24, alignItems: 'flex-start' }}>
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 16,
                  background: `${palette.accent}1f`,
                  border: `1px solid ${palette.accent}33`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 40,
                  flexShrink: 0,
                }}
              >
                {p.icon}
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: font.display,
                    fontSize: 40,
                    fontWeight: 600,
                    margin: '0 0 8px',
                    color: palette.text,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ fontSize: 24, color: palette.textSoft, margin: 0, lineHeight: 1.4 }}>{p.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 04 — DEMO KANBAN (framer-motion layoutId)
// ═══════════════════════════════════════════════════════════════════════════════
type LeadCard = { id: string; nome: string; tag: string; etapa: number };
const KanbanDemo = () => {
  const etapas = ['Entrada', 'Contatando', 'Em conversa', 'Interesse'];
  const initial: LeadCard[] = [
    { id: 'a', nome: 'Carlos · Indústria SP', tag: 'B', etapa: 0 },
    { id: 'b', nome: 'Marina · Educação RJ', tag: 'D', etapa: 1 },
    { id: 'c', nome: 'João · SaaS B2B', tag: 'B', etapa: 2 },
    { id: 'd', nome: 'Letícia · Varejo', tag: 'A', etapa: 1 },
  ];
  const [leads, setLeads] = useState<LeadCard[]>(initial);

  useEffect(() => {
    let alive = true;
    const cycle = () => {
      const steps = [
        () => setLeads((cur) => cur.map((l) => (l.id === 'a' ? { ...l, etapa: 1 } : l))),
        () => setLeads((cur) => cur.map((l) => (l.id === 'a' ? { ...l, etapa: 2 } : l))),
        () => setLeads((cur) => cur.map((l) => (l.id === 'a' ? { ...l, etapa: 3 } : l))),
        () => setLeads(initial),
      ];
      let i = 0;
      const tick = () => {
        if (!alive) return;
        steps[i]();
        i = (i + 1) % steps.length;
        setTimeout(tick, 1600);
      };
      setTimeout(tick, 1200);
    };
    cycle();
    return () => {
      alive = false;
    };
  }, []);

  const tagColor = (t: string) =>
    ({ A: palette.muted, B: palette.success, C: palette.error, D: palette.warning, E: palette.info, F: palette.dim } as Record<string, string>)[t] ??
    palette.muted;

  return (
    <div style={fill}>
      <Styles />
      <GridBg />
      <div style={{ position: 'relative', height: '100%', padding: 64, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 32 }}>
          <div>
            <Eyebrow style={{ marginBottom: 12 }}>Demo · Funil em tempo real</Eyebrow>
            <h2
              style={{
                fontFamily: font.display,
                fontSize: 72,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                margin: 0,
                lineHeight: 1,
              }}
            >
              Lead avança de etapa.<br />
              <span style={{ color: palette.accent }}>IA continua trabalhando.</span>
            </h2>
          </div>
          <Pill color={palette.success}>● live · realtime supabase</Pill>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, flex: 1 }}>
          {etapas.map((etapa, idx) => (
            <Card key={etapa} style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12, background: palette.surfaceHi }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: font.mono, fontSize: 18, color: palette.muted, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  {etapa}
                </span>
                <span
                  style={{
                    fontFamily: font.mono,
                    fontSize: 16,
                    color: palette.textSoft,
                    background: palette.surface,
                    padding: '2px 10px',
                    borderRadius: 6,
                  }}
                >
                  {leads.filter((l) => l.etapa === idx).length}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minHeight: 280 }}>
                <AnimatePresence>
                  {leads
                    .filter((l) => l.etapa === idx)
                    .map((lead) => (
                      <motion.div
                        key={lead.id}
                        layoutId={lead.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                        style={{
                          background: palette.surface,
                          border: `1px solid ${palette.border}`,
                          borderRadius: 12,
                          padding: 16,
                          boxShadow: '0 8px 16px -8px rgba(0,0,0,0.4)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                          <span
                            style={{
                              width: 24,
                              height: 24,
                              borderRadius: 6,
                              background: `${tagColor(lead.tag)}33`,
                              color: tagColor(lead.tag),
                              fontFamily: font.mono,
                              fontSize: 14,
                              fontWeight: 700,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {lead.tag}
                          </span>
                          <span style={{ fontSize: 12, color: palette.muted }}>● ativo</span>
                        </div>
                        <div style={{ fontSize: 18, color: palette.text, fontWeight: 500, lineHeight: 1.3 }}>{lead.nome}</div>
                      </motion.div>
                    ))}
                </AnimatePresence>
              </div>
            </Card>
          ))}
        </div>
        <p style={{ marginTop: 24, fontSize: 22, color: palette.muted, fontFamily: font.mono }}>
          Carlos avança Entrada → Contatando → Em conversa → Interesse · IA pilota em background
        </p>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDE 05 — DEMO CONVERSA (framer-motion stagger)
// ═══════════════════════════════════════════════════════════════════════════════
type Msg = { de: 'lead' | 'ia'; txt: string; t: string };
const ConversaDemo = () => {
  const mensagens: Msg[] = [
    { de: 'lead', txt: 'Oi, vi vocês indicados. Já uso outro fornecedor mas tô tendo problema.', t: '14:21' },
    { de: 'ia', txt: 'Posso ajudar. O que tá travando hoje?', t: '14:21' },
    { de: 'lead', txt: 'Suporte demora 2 dias pra responder. Já perdi 2 entregas.', t: '14:23' },
    { de: 'ia', txt: 'Sacanagem. A gente responde em <30min e tem SLA por contrato. Quer agendar 20min com nosso comercial?', t: '14:23' },
  ];
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      if (i > mensagens.length + 1) {
        setVisible(0);
        i = 0;
      } else {
        setVisible(i);
      }
    }, 1300);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={fill}>
      <Styles />
      <GridBg />
      <div style={{ position: 'relative', height: '100%', padding: 64, display: 'grid', gridTemplateColumns: '1fr 720px', gap: 48 }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Eyebrow style={{ marginBottom: 16 }}>Demo · Conversa em contexto</Eyebrow>
          <h2
            style={{
              fontFamily: font.display,
              fontSize: 80,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            IA responde<br />
            <span style={{ color: palette.accent }}>com contexto.</span>
          </h2>
          <p style={{ fontSize: 28, color: palette.textSoft, marginTop: 32, lineHeight: 1.5, maxWidth: 600 }}>
            Detecta cenário, pega objeção real, responde com fato concreto. Encaminha pra humano só quando vale.
          </p>
          <div style={{ marginTop: 40, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Pill color={palette.success}>Cenário detectado: B</Pill>
            <Pill color={palette.warning}>Objeção: SLA suporte</Pill>
            <Pill color={palette.info}>Próximo: handoff comercial</Pill>
          </div>
        </div>
        <Card style={{ padding: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden', height: 800 }}>
          <div
            style={{
              padding: '20px 28px',
              borderBottom: `1px solid ${palette.border}`,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: palette.surfaceHi,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: palette.accent,
                color: palette.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 16,
              }}
            >
              C
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 600 }}>Carlos · Indústria SP</div>
              <div style={{ fontSize: 14, color: palette.muted, fontFamily: font.mono }}>+55 11 9XXXX-9821 · WhatsApp</div>
            </div>
            <Pill color={palette.success}>● online</Pill>
          </div>
          <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column', gap: 14, overflow: 'hidden' }}>
            <AnimatePresence>
              {mensagens.slice(0, visible).map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
                  style={{ alignSelf: m.de === 'lead' ? 'flex-start' : 'flex-end', maxWidth: '78%' }}
                >
                  <div
                    style={{
                      background: m.de === 'lead' ? palette.surfaceHi : palette.accent,
                      color: m.de === 'lead' ? palette.text : palette.bg,
                      padding: '14px 18px',
                      borderRadius: 16,
                      borderBottomRightRadius: m.de === 'ia' ? 4 : 16,
                      borderBottomLeftRadius: m.de === 'lead' ? 4 : 16,
                      fontSize: 19,
                      lineHeight: 1.4,
                    }}
                  >
                    {m.txt}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: palette.muted,
                      marginTop: 4,
                      fontFamily: font.mono,
                      textAlign: m.de === 'lead' ? 'left' : 'right',
                    }}
                  >
                    {m.t} {m.de === 'ia' && '· IA Plus'}
                  </div>
                </motion.div>
              ))}
              {visible > 0 && visible <= mensagens.length && mensagens[visible - 1].de === 'lead' && (
                <motion.div
                  key="typing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ alignSelf: 'flex-end', display: 'flex', gap: 6, padding: '12px 16px' }}
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: palette.muted,
                        animation: `plus-blink 1.4s ${i * 0.2}s infinite`,
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Card>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// EXPORT — Deck shape Fletcher.
// ═══════════════════════════════════════════════════════════════════════════════
const deck: Deck = {
  id: 'exemplo',
  title: 'IA da Plus — Pitch deck',
  pages: [
    { id: 'cover', render: Cover, meta: { title: 'Cover', medium: 'css', funcao: 'reveal' } },
    { id: 'problema', render: Problem, meta: { title: 'Problema', medium: 'css', funcao: 'foco stagger' } },
    { id: 'solucao', render: Solution, meta: { title: 'Solução', medium: 'css', funcao: 'reveal stagger' } },
    { id: 'kanban', render: KanbanDemo, meta: { title: 'Demo · Kanban', medium: 'framer-motion', funcao: 'causalidade espacial' } },
    { id: 'conversa', render: ConversaDemo, meta: { title: 'Demo · Conversa', medium: 'framer-motion', funcao: 'reveal sequencial' } },
  ],
};

export default deck;
