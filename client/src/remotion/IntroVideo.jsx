// Composicao Remotion — video animado de introducao tocado na landing page.
// Duracao: ~15 segundos a 30fps = 450 frames.
//
// Ina: este eh um componente React puro, mas usa hooks especiais do Remotion
// (useCurrentFrame, interpolate, spring) pra criar a animacao quadro-a-quadro.

import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

export const INTRO_DURATION = 450;
export const INTRO_FPS = 30;
export const INTRO_WIDTH = 1280;
export const INTRO_HEIGHT = 720;

// ============================================================
// Cromossomo X — 4 bracos (p-arm curto em cima, q-arm comprido
// embaixo) emergindo de um centromero central. Ao inves de duas
// curvas paralelas (versao antiga, que parecia ")(") agora cada
// braco eh um stroke arredondado que sai do centro para fora.
// ============================================================

function Chromosome({ x, y, scale = 1, hue = 'violet', rotate = 0, delay = 0, glow = true, uid }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 14, mass: 0.9 } });
  const t = frame / fps;
  const breath = Math.sin(t * 1.6 + (x + y) * 0.01) * 2.5;
  const wobble = Math.sin(t * 0.7 + x * 0.01) * 1.8;

  const palette = {
    violet: { hi: '#c4b5fd', mid: '#7c3aed', lo: '#2e1065', glow: '#8e6bff' },
    coral: { hi: '#fecdd3', mid: '#fb7185', lo: '#881337', glow: '#fb7185' },
  }[hue];

  // ID unico para evitar colisao quando ha varios cromossomos no mesmo SVG
  const id = uid || `chr-${hue}-${Math.round(x)}-${Math.round(y)}`;

  return (
    <g transform={`translate(${x} ${y + breath}) scale(${enter * scale}) rotate(${rotate + wobble})`}>
      <defs>
        <radialGradient id={`glow-${id}`}>
          <stop offset="0" stopColor={palette.glow} stopOpacity="0.45" />
          <stop offset="0.55" stopColor={palette.glow} stopOpacity="0.12" />
          <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`arm-${id}`} x1="0" y1="-1" x2="0" y2="1">
          <stop offset="0" stopColor={palette.hi} />
          <stop offset="0.45" stopColor={palette.mid} />
          <stop offset="1" stopColor={palette.lo} />
        </linearGradient>
      </defs>

      {glow && <circle cx="0" cy="0" r="150" fill={`url(#glow-${id})`} />}

      {/* p-arms (curtos, em cima) */}
      <path d="M -2 -10 C -10 -22 -24 -42 -38 -58" stroke={`url(#arm-${id})`} strokeWidth="28" strokeLinecap="round" fill="none" />
      <path d="M  2 -10 C  10 -22  24 -42  38 -58" stroke={`url(#arm-${id})`} strokeWidth="28" strokeLinecap="round" fill="none" />

      {/* q-arms (compridos, embaixo) */}
      <path d="M -2 10 C -12 32 -30 62 -48 88" stroke={`url(#arm-${id})`} strokeWidth="28" strokeLinecap="round" fill="none" />
      <path d="M  2 10 C  12 32  30 62  48 88" stroke={`url(#arm-${id})`} strokeWidth="28" strokeLinecap="round" fill="none" />

      {/* centromero (pinch + faixa clara no meio) */}
      <ellipse cx="0" cy="0" rx="20" ry="9" fill={palette.lo} />
      <ellipse cx="0" cy="-1" rx="14" ry="4" fill={palette.hi} opacity="0.65" />

      {/* highlight superior (cobertura como brilho de gel) */}
      <path d="M -30 -50 C -22 -36 -12 -22 -4 -10" stroke="white" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.5" />
      <path d="M  30 -50 C  22 -36  12 -22  4 -10" stroke="white" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.5" />

      {/* bandeamento sutil (estilo karyotype) */}
      <g opacity="0.18" fill="white">
        <ellipse cx="-25" cy="-40" rx="10" ry="3" transform="rotate(50 -25 -40)" />
        <ellipse cx="25" cy="-40" rx="10" ry="3" transform="rotate(-50 25 -40)" />
        <ellipse cx="-30" cy="40" rx="10" ry="3" transform="rotate(-50 -30 40)" />
        <ellipse cx="30" cy="40" rx="10" ry="3" transform="rotate(50 30 40)" />
        <ellipse cx="-40" cy="70" rx="10" ry="3" transform="rotate(-50 -40 70)" />
        <ellipse cx="40" cy="70" rx="10" ry="3" transform="rotate(50 40 70)" />
      </g>
    </g>
  );
}

// ============================================================
// Fita de DNA (helice dupla) — fundo decorativo para algumas cenas.
// Dois caminhos sinusoidais entrelacados.
// ============================================================

function DnaHelix({ y, length = 1280, amp = 22, phase = 0, opacity = 0.18, color = '#a78bfa' }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const offset = (frame / fps) * 60 + phase;
  const step = 18;
  const pts = [];
  for (let x = -100; x <= length + 100; x += step) {
    pts.push(x);
  }
  const strand = (sign) =>
    pts
      .map((px, i) => {
        const py = y + sign * amp * Math.sin((px + offset) * 0.012);
        return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
      })
      .join(' ');

  // pares de base entre as duas fitas
  const rungs = [];
  for (let x = 0; x <= length; x += 30) {
    const yA = y + amp * Math.sin((x + offset) * 0.012);
    const yB = y - amp * Math.sin((x + offset) * 0.012);
    const a = Math.abs(Math.sin((x + offset) * 0.012));
    if (a > 0.55) {
      rungs.push(<line key={x} x1={x} y1={yA} x2={x} y2={yB} stroke={color} strokeWidth="1.2" opacity={opacity * 0.7} />);
    }
  }

  return (
    <g opacity={opacity}>
      <path d={strand(1)} stroke={color} strokeWidth="2.5" fill="none" />
      <path d={strand(-1)} stroke={color} strokeWidth="2.5" fill="none" />
      {rungs}
    </g>
  );
}

// ============================================================
// Particulas leves
// ============================================================

function Particles({ count = 30, brightness = 0.18 }) {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const seed = i * 73.1;
        const x = (seed * 1.37) % width;
        const y = (seed * 0.91) % height;
        const t = frame / fps + i;
        const drift = Math.sin(t * 0.5) * 6;
        const pulse = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.4));
        return <circle key={i} cx={x + drift} cy={y} r={1.4 + (i % 4) * 0.6} fill="white" opacity={pulse * brightness} />;
      })}
    </g>
  );
}

// ============================================================
// Cena 1 — Abertura: cromossomos entram em cena
// ============================================================

function SceneOpening() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // logo entra por baixo na metade da cena
  const logoFade = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });
  const logoSlide = interpolate(frame, [40, 70], [24, 0], { extrapolateRight: 'clamp' });

  const fadeOut = interpolate(frame, [95, 120], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // cromossomos deslizam horizontalmente ate o centro
  const enterT = spring({ frame: frame - 4, fps, config: { damping: 15 } });
  const xViolet = interpolate(enterT, [0, 1], [-220, 0]);
  const xCoral = interpolate(enterT, [0, 1], [220, 0]);

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(at 50% 40%, #2e1065, #0e0c1d 75%)', opacity: fadeOut }}>
      <svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
        <Particles count={42} brightness={0.22} />
        <DnaHelix y={120} opacity={0.10} color="#c4b5fd" />
        <DnaHelix y={620} opacity={0.10} color="#fda4af" phase={120} />
        <g transform={`translate(${xViolet} 0)`}>
          <Chromosome x={540} y={340} scale={1.5} hue="violet" rotate={-12} delay={0} uid="open-v" />
        </g>
        <g transform={`translate(${xCoral} 0)`}>
          <Chromosome x={740} y={340} scale={1.5} hue="coral" rotate={12} delay={8} uid="open-c" />
        </g>
      </svg>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 90, opacity: logoFade, transform: `translateY(${logoSlide}px)` }}>
        <div style={{ color: 'white', fontFamily: '"DM Serif Display", serif', fontSize: 82, letterSpacing: -1 }}>X Fragil</div>
        <div style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter, sans-serif', fontSize: 16, letterSpacing: 6, textTransform: 'uppercase', marginTop: 6 }}>
          Plataforma de triagem clinica
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ============================================================
// Cena 2 — Definicao breve
// ============================================================

function SceneDefinition({ localStart = 0 }) {
  const frame = useCurrentFrame() - localStart;
  const fadeIn = interpolate(frame, [0, 22], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [95, 120], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = Math.max(0, Math.min(fadeIn, fadeOut));
  const slide = interpolate(frame, [0, 24], [22, 0], { extrapolateRight: 'clamp' });

  // rotacao lenta no cromossomo grande
  const slowSpin = interpolate(frame, [0, 130], [0, 6], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(at 25% 70%, #321878, #0e0c1d 78%)' }}>
      <svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
        <Particles count={28} brightness={0.18} />
        <DnaHelix y={580} opacity={0.10} color="#c4b5fd" />
        <Chromosome x={970} y={360} scale={2.4} hue="violet" rotate={slowSpin - 4} delay={0} uid="def-v" />
      </svg>
      <AbsoluteFill style={{ padding: 90, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', maxWidth: 760, opacity, transform: `translateY(${slide}px)` }}>
        <div style={{ color: '#fb7185', fontFamily: 'Inter, sans-serif', fontSize: 13, letterSpacing: 6, textTransform: 'uppercase' }}>
          Sobre a sindrome
        </div>
        <div style={{ color: 'white', fontFamily: '"DM Serif Display", serif', fontSize: 56, lineHeight: 1.05, marginTop: 16, letterSpacing: -0.5 }}>
          Causa mais herdada<br />de deficiencia intelectual.
        </div>
        <div style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Inter, sans-serif', fontSize: 20, lineHeight: 1.4, marginTop: 20 }}>
          Frequentemente confundida com autismo, raramente diagnosticada com precisao.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ============================================================
// Cena 3 — Tres pilares
// ============================================================

function PillarCard({ title, body, accent, delay }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 13 } });
  const opacity = interpolate(frame - delay, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        flex: 1,
        minWidth: 0, // permite que o flex encolha o card abaixo do seu conteudo minimo
        opacity,
        transform: `translateY(${(1 - enter) * 28}px)`,
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(6px)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: 22,
        padding: '28px 24px',
      }}
    >
      <div style={{ width: 40, height: 40, borderRadius: 12, background: accent, marginBottom: 16 }} />
      <div style={{ color: 'white', fontFamily: '"DM Serif Display", serif', fontSize: 24, letterSpacing: -0.4, lineHeight: 1.1 }}>{title}</div>
      <div style={{ color: 'rgba(255,255,255,0.62)', fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.45, marginTop: 10 }}>{body}</div>
    </div>
  );
}

function ScenePillars({ localStart = 0 }) {
  const frame = useCurrentFrame() - localStart;
  const fadeIn = interpolate(frame, [0, 22], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [125, 150], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = Math.max(0, Math.min(fadeIn, fadeOut));

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(at 85% 15%, #4520a8, #0e0c1d 80%)' }}>
      <svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
        <Particles count={22} brightness={0.16} />
        <DnaHelix y={680} opacity={0.10} color="#c4b5fd" />
        <DnaHelix y={60} opacity={0.10} color="#fda4af" phase={80} />
      </svg>
      <AbsoluteFill style={{ padding: 80, display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity }}>
        <div style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter, sans-serif', fontSize: 13, letterSpacing: 6, textTransform: 'uppercase', marginBottom: 14 }}>
          O que a plataforma faz
        </div>
        <div style={{ color: 'white', fontFamily: '"DM Serif Display", serif', fontSize: 44, letterSpacing: -0.5, marginBottom: 36 }}>
          Triagem, escore e rastreamento.
        </div>
        <div style={{ display: 'flex', gap: 22 }}>
          <PillarCard
            delay={localStart + 8}
            accent="linear-gradient(135deg,#8e6bff,#4520a8)"
            title="Cadastro multiprofissional"
            body="Medicos, pedagogos e equipes multidisciplinares cadastram pacientes e familiares."
          />
          <PillarCard
            delay={localStart + 22}
            accent="linear-gradient(135deg,#fb7185,#e0496a)"
            title="Escore ponderado"
            body="Sintomas pesados pelo sexo do paciente — porque X Fragil afeta meninos e meninas de forma distinta."
          />
          <PillarCard
            delay={localStart + 36}
            accent="linear-gradient(135deg,#fbbf24,#f59e0b)"
            title="Encaminhamento racional"
            body="Fotos, videos e historico orientam a ONG a indicar quem mais precisa do teste genetico."
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ============================================================
// Cena 4 — Call to action
// ============================================================

function SceneCTA({ localStart = 0 }) {
  const frame = useCurrentFrame() - localStart;
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 16 } });
  const opacity = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  // cromossomos orbitando em volta do texto
  const t = (frame / fps) * 0.6;
  const orbitVx = Math.cos(t) * 30;
  const orbitVy = Math.sin(t * 1.3) * 16;
  const orbitCx = Math.cos(t + Math.PI) * 30;
  const orbitCy = Math.sin(t * 1.3 + Math.PI) * 16;

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(at 50% 50%, #572ad6, #0e0c1d 80%)' }}>
      <svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
        <Particles count={34} brightness={0.22} />
        <Chromosome x={270 + orbitVx} y={420 + orbitVy} scale={1.3} hue="violet" rotate={-14} delay={0} uid="cta-v" />
        <Chromosome x={1010 + orbitCx} y={300 + orbitCy} scale={1.2} hue="coral" rotate={18} delay={6} uid="cta-c" />
      </svg>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity, transform: `translateY(${(1 - enter) * 18}px)` }}>
        <div style={{ color: 'white', fontFamily: '"DM Serif Display", serif', fontSize: 78, letterSpacing: -1.5, textAlign: 'center', lineHeight: 1 }}>
          Comece a triagem<br />em minutos.
        </div>
        <div
          style={{
            marginTop: 36,
            background: 'white',
            color: '#0e0c1d',
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            fontWeight: 600,
            padding: '16px 30px',
            borderRadius: 999,
            boxShadow: '0 20px 60px rgba(141,107,255,0.4)',
          }}
        >
          xfragil.org   →   /entrar
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ============================================================
// Composicao final
// ============================================================

export default function IntroVideo() {
  return (
    <AbsoluteFill style={{ background: '#0e0c1d' }}>
      <Sequence from={0} durationInFrames={125}>
        <SceneOpening />
      </Sequence>
      <Sequence from={115} durationInFrames={130}>
        <SceneDefinition localStart={115} />
      </Sequence>
      <Sequence from={235} durationInFrames={160}>
        <ScenePillars localStart={235} />
      </Sequence>
      <Sequence from={385} durationInFrames={75}>
        <SceneCTA localStart={385} />
      </Sequence>
    </AbsoluteFill>
  );
}
