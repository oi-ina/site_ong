// Composicao Remotion — video animado de introducao tocado na landing page.
// Duracao: ~15 segundos a 30fps = 450 frames.
// Renderizado pelo @remotion/player em loop, sem precisar pre-renderizar arquivo.
//
// Ina: este eh um componente React puro, mas usa hooks especiais do Remotion
// (useCurrentFrame, interpolate, spring) pra criar a animacao quadro-a-quadro.

import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

export const INTRO_DURATION = 450; // frames
export const INTRO_FPS = 30;
export const INTRO_WIDTH = 1280;
export const INTRO_HEIGHT = 720;

// ----------------------------------------------------------------
// Helpers visuais
// ----------------------------------------------------------------

function Chromosome({ x, y, scale = 1, hue = 'violet', rotate = 0, delay = 0 }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 14 } });
  const breath = Math.sin((frame / fps) * 1.6) * 4;
  const colors = {
    violet: ['#8e6bff', '#4520a8'],
    coral: ['#fb7185', '#e0496a'],
  }[hue];

  return (
    <g transform={`translate(${x} ${y + breath}) scale(${enter * scale}) rotate(${rotate})`}>
      <defs>
        <linearGradient id={`chr-${hue}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={colors[0]} />
          <stop offset="1" stopColor={colors[1]} />
        </linearGradient>
      </defs>
      {/* duas cromatides cruzadas — forma classica do X */}
      <path d="M -40 -70 Q -10 -20 -40 30 Q -55 50 -45 70" stroke={`url(#chr-${hue})`} strokeWidth="22" strokeLinecap="round" fill="none" />
      <path d="M  40 -70 Q  10 -20  40 30 Q  55 50  45 70" stroke={`url(#chr-${hue})`} strokeWidth="22" strokeLinecap="round" fill="none" />
      {/* centromero */}
      <ellipse cx="0" cy="0" rx="38" ry="10" fill={colors[1]} opacity="0.5" />
    </g>
  );
}

// estrelinhas pulsantes — particulas de fundo
function Particles({ count = 24 }) {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const items = Array.from({ length: count }, (_, i) => {
    const seed = i * 73;
    const x = (seed * 1.3) % width;
    const y = (seed * 0.7) % height;
    const pulse = 0.4 + 0.6 * Math.abs(Math.sin((frame / fps + i) * 1.2));
    return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill="white" opacity={pulse * 0.18} />;
  });
  return <g>{items}</g>;
}

// ----------------------------------------------------------------
// Cena 1: Logo + chromosomos pairam
// ----------------------------------------------------------------

function SceneOpening() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const slideUp = interpolate(frame, [0, 24], [30, 0], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [85, 110], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(at 50% 30%, #1c0d4a, #0e0c1d 70%)' }}>
      <svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
        <Particles count={36} />
        <Chromosome x={520} y={360} scale={1.4} hue="violet" rotate={-8} delay={4} />
        <Chromosome x={760} y={360} scale={1.4} hue="coral" rotate={8} delay={12} />
      </svg>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 110, opacity, transform: `translateY(${slideUp}px)` }}>
        <div style={{ color: 'white', fontFamily: '"DM Serif Display", serif', fontSize: 78, letterSpacing: -1 }}>
          X Fragil
        </div>
        <div style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter, sans-serif', fontSize: 16, letterSpacing: 6, textTransform: 'uppercase', marginTop: 6 }}>
          Plataforma de triagem clinica
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ----------------------------------------------------------------
// Cena 2: Definicao breve
// ----------------------------------------------------------------

function SceneDefinition({ localStart = 0 }) {
  const frame = useCurrentFrame() - localStart;
  const fadeIn = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [85, 110], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = Math.max(0, Math.min(fadeIn, fadeOut));
  const slide = interpolate(frame, [0, 20], [16, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(at 30% 70%, #321878, #0e0c1d 75%)' }}>
      <svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
        <Particles count={24} />
        <Chromosome x={1000} y={360} scale={1.8} hue="violet" rotate={-6} delay={0} />
      </svg>
      <AbsoluteFill style={{ padding: 90, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', maxWidth: 740, opacity, transform: `translateY(${slide}px)` }}>
        <div style={{ color: '#fb7185', fontFamily: 'Inter, sans-serif', fontSize: 13, letterSpacing: 6, textTransform: 'uppercase' }}>
          Sobre a sindrome
        </div>
        <div style={{ color: 'white', fontFamily: '"DM Serif Display", serif', fontSize: 54, lineHeight: 1.05, marginTop: 16, letterSpacing: -0.5 }}>
          Causa mais herdada<br/>de deficiencia intelectual.
        </div>
        <div style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'Inter, sans-serif', fontSize: 20, lineHeight: 1.4, marginTop: 18 }}>
          Frequentemente confundida com autismo, raramente diagnosticada com precisao.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ----------------------------------------------------------------
// Cena 3: Tres pilares
// ----------------------------------------------------------------

function PillarCard({ title, body, accent, delay }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 12 } });
  const opacity = interpolate(frame - delay, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{
      flex: 1, opacity, transform: `translateY(${(1 - enter) * 30}px)`,
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(6px)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: 24,
      padding: '32px 28px',
    }}>
      <div style={{ width: 44, height: 44, borderRadius: 14, background: accent, marginBottom: 18 }} />
      <div style={{ color: 'white', fontFamily: '"DM Serif Display", serif', fontSize: 30, letterSpacing: -0.5 }}>{title}</div>
      <div style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter, sans-serif', fontSize: 16, lineHeight: 1.45, marginTop: 12 }}>{body}</div>
    </div>
  );
}

function ScenePillars({ localStart = 0 }) {
  const frame = useCurrentFrame() - localStart;
  const fadeIn = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [110, 135], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = Math.max(0, Math.min(fadeIn, fadeOut));

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(at 80% 20%, #4520a8, #0e0c1d 78%)', padding: 80 }}>
      <svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
        <Particles count={20} />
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
            delay={localStart + 20}
            accent="linear-gradient(135deg,#fb7185,#e0496a)"
            title="Escore ponderado"
            body="Sintomas pesados pelo sexo do paciente — porque X Fragil afeta meninos e meninas de forma distinta."
          />
          <PillarCard
            delay={localStart + 32}
            accent="linear-gradient(135deg,#fbbf24,#f59e0b)"
            title="Encaminhamento racional"
            body="Fotos, videos e historico orientam a ONG a indicar quem mais precisa do teste genetico."
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ----------------------------------------------------------------
// Cena 4: Call to action
// ----------------------------------------------------------------

function SceneCTA({ localStart = 0 }) {
  const frame = useCurrentFrame() - localStart;
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 16 } });
  const opacity = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(at 50% 50%, #572ad6, #0e0c1d 80%)' }}>
      <svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
        <Particles count={30} />
        <Chromosome x={300} y={400} scale={1.2} hue="violet" rotate={-12} delay={0} />
        <Chromosome x={980} y={320} scale={1.1} hue="coral" rotate={14} delay={6} />
      </svg>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity, transform: `translateY(${(1 - enter) * 18}px)` }}>
        <div style={{ color: 'white', fontFamily: '"DM Serif Display", serif', fontSize: 78, letterSpacing: -1.5, textAlign: 'center', lineHeight: 1 }}>
          Comece a triagem<br/>em minutos.
        </div>
        <div style={{
          marginTop: 36,
          background: 'white', color: '#0e0c1d',
          fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 600,
          padding: '16px 30px', borderRadius: 999,
          boxShadow: '0 20px 60px rgba(141,107,255,0.4)',
        }}>
          xfragil.org   →   /entrar
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ----------------------------------------------------------------
// Composicao final — encadeia as cenas via Sequence
// ----------------------------------------------------------------

export default function IntroVideo() {
  return (
    <AbsoluteFill style={{ background: '#0e0c1d' }}>
      <Sequence from={0} durationInFrames={120}>
        <SceneOpening />
      </Sequence>
      <Sequence from={110} durationInFrames={130}>
        <SceneDefinition localStart={110} />
      </Sequence>
      <Sequence from={230} durationInFrames={150}>
        <ScenePillars localStart={230} />
      </Sequence>
      <Sequence from={370} durationInFrames={80}>
        <SceneCTA localStart={370} />
      </Sequence>
    </AbsoluteFill>
  );
}
