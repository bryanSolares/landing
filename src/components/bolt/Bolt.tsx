import type { ReactNode } from 'react';

export type BoltPose = 'wave' | 'probe' | 'wrench' | 'ok' | 'error';

/** Whether the user asked the system for less motion. */
export const reducedMotion = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Line art: ink is `currentColor` (the `.bolt` class sets it to --foreground), the fill is the page
// background, and the accents are theme tokens, so the mark follows light, dark and Auto.
const BG = 'var(--background)';
const AMB = 'var(--brand)';
const TEAL = 'var(--db)';
const MUT = 'var(--muted-foreground)';
const OK = 'var(--ok)';
const INK = 'currentColor';

type Mood = 'happy' | 'focus' | 'wink' | 'error';

const goggles = (tilt: number) => (
  <g transform={`rotate(${tilt} 60 30)`}>
    <path d="M25 42 Q60 18 95 42" fill="none" stroke={AMB} strokeWidth="2.4" />
    <path d="M57 30 H63" />
    <circle cx="47" cy="30" r="9.5" />
    <circle cx="73" cy="30" r="9.5" />
    <path d="M42 27 A5.5 5.5 0 0 1 47 24 M68 27 A5.5 5.5 0 0 1 73 24" fill="none" stroke={TEAL} strokeWidth="1.6" />
  </g>
);

const eye = (x: number, y: number) => <circle cx={x} cy={y} r="2.8" fill={INK} stroke="none" />;
const brow = (d: string) => <path d={d} fill="none" strokeWidth="1.6" />;

/** The head: ears, hair tuft, face mask, eyes, mouth and the lab goggles. */
function Face({ mood }: { mood: Mood }) {
  return (
    <>
      <circle cx="22" cy="62" r="13" />
      <path d="M23 55 A7 7 0 0 0 23 69" fill="none" />
      <circle cx="98" cy="62" r="13" />
      <path d="M97 55 A7 7 0 0 1 97 69" fill="none" />
      <circle cx="60" cy="58" r="36" />
      {mood === 'error' ? (
        <path d="M50 24 l3 -9 l3 7 l3 -10 l3 9 l3 -6 l3 9" fill="none" />
      ) : (
        <path d="M51 24 Q54 13 60 20 Q64 10 70 22" fill="none" />
      )}
      <path d="M60 46 C52 33 31 35 32 54 C32 62 36 66 37 70 C35 85 46 94 60 94 C74 94 85 85 83 70 C84 66 88 62 88 54 C89 35 68 33 60 46 Z" />
      {mood === 'wink' && (
        <>
          {eye(49, 58)}
          <path d="M67 58 Q71 55 75 58" fill="none" />
          {brow('M44 50 Q49 47 54 50')}
        </>
      )}
      {mood === 'error' && (
        <>
          {eye(49, 60)}
          {eye(71, 60)}
          {brow('M43 50 L54 53 M77 50 L66 53')}
        </>
      )}
      {mood === 'focus' && (
        <>
          {eye(49, 59)}
          {eye(71, 59)}
          {brow('M44 51 H54 M66 50 H76')}
        </>
      )}
      {mood === 'happy' && (
        <>
          {eye(49, 58)}
          {eye(71, 58)}
          {brow('M44 50 Q49 47 54 50 M66 50 Q71 47 76 50')}
        </>
      )}
      <circle cx="57" cy="72" r="1" fill={INK} stroke="none" />
      <circle cx="63" cy="72" r="1" fill={INK} stroke="none" />
      {mood === 'error' ? (
        <path d="M52 84 Q60 80 68 84" fill="none" />
      ) : mood === 'focus' ? (
        <path d="M52 82 Q58 84 68 80" fill="none" />
      ) : (
        <path d="M51 80 Q60 87 69 80" fill="none" />
      )}
      {goggles(mood === 'error' ? -12 : 0)}
    </>
  );
}

const tube = (d: string, w = 10) => (
  <>
    <path d={d} fill="none" stroke={INK} strokeWidth={w} />
    <path d={d} fill="none" stroke={BG} strokeWidth={w - 4} />
  </>
);
const arm = (d: string, hx: number, hy: number) => (
  <>
    {tube(d)}
    <circle cx={hx} cy={hy} r="5.5" />
  </>
);

const REST = arm('M56 120 Q44 134 52 148', 52, 148);

const POSES: Record<BoltPose, { mood: Mood; limbs: ReactNode; extra: ReactNode }> = {
  wave: {
    mood: 'happy',
    limbs: (
      <>
        {REST}
        <g className="bolt-wave">{arm('M104 118 Q122 104 126 84', 126, 82)}</g>
      </>
    ),
    extra: <path d="M134 74 q4 -4 2 -9 M138 82 q6 -2 6 -7" fill="none" stroke={AMB} strokeWidth="1.6" />,
  },
  probe: {
    mood: 'focus',
    limbs: (
      <>
        {REST}
        {arm('M104 122 Q122 128 130 116', 130, 116)}
      </>
    ),
    extra: (
      <>
        <path d="M133 112 L148 94" fill="none" strokeWidth="2.4" />
        <circle className="bolt-tip" cx="150" cy="91" r="2.6" fill={AMB} stroke="none" />
        <path d="M128 121 C120 150 150 150 146 168" fill="none" stroke={MUT} strokeWidth="1.4" strokeDasharray="3 2" />
        <path className="bolt-spark" d="M154 84 l4 -5 M156 92 l6 -1 M146 83 l1 -6" fill="none" stroke={AMB} strokeWidth="1.6" />
      </>
    ),
  },
  wrench: {
    mood: 'focus',
    limbs: (
      <>
        {REST}
        {arm('M104 122 Q120 126 126 114', 126, 114)}
      </>
    ),
    extra: (
      <g className="bolt-knob">
        <path d="M129 110 L142 95" fill="none" strokeWidth="2.4" />
        <path d="M140 92 a7 7 0 1 0 9 -3 l-4 5 l-4 -2 z" />
      </g>
    ),
  },
  ok: {
    mood: 'wink',
    limbs: (
      <>
        {REST}
        {arm('M104 120 Q122 116 124 98', 124, 98)}
      </>
    ),
    extra: (
      <>
        <path d="M124 92 V86" fill="none" strokeWidth="3" />
        <circle cx="142" cy="78" r="8" fill="none" stroke={OK} strokeOpacity=".35" />
        <circle cx="142" cy="78" r="3.5" fill={OK} stroke="none" />
      </>
    ),
  },
  error: {
    mood: 'error',
    limbs: (
      <>
        {arm('M56 118 Q40 104 38 86', 38, 84)}
        {arm('M104 118 Q120 104 122 86', 122, 84)}
      </>
    ),
    extra: (
      <>
        <circle className="bolt-smoke" cx="72" cy="5" r="4" fill="none" stroke={MUT} strokeWidth="1.4" />
        <circle className="bolt-smoke" cx="80" cy="-3" r="5.5" fill="none" stroke={MUT} strokeWidth="1.4" />
        <circle className="bolt-smoke" cx="90" cy="-9" r="3.5" fill="none" stroke={MUT} strokeWidth="1.4" />
        <path d="M60 6 l3 -6 l-1 5 l4 -4" fill="none" stroke={AMB} strokeWidth="1.8" />
      </>
    ),
  },
};

const LABEL: Record<BoltPose, string> = {
  wave: 'Bolt waving',
  probe: 'Bolt probing a circuit',
  wrench: 'Bolt calibrating with a wrench',
  ok: 'Bolt, all clear',
  error: 'Bolt with a scorched cable',
};

/** Bolt, the engineer monkey, in line art. */
export function Bolt({ pose, size = 130, animated = true }: { pose: BoltPose; size?: number; animated?: boolean }) {
  const { mood, limbs, extra } = POSES[pose];
  const animate = animated && !reducedMotion();
  const back = tube('M106 150 C136 152 142 118 126 110 C116 105 110 118 119 121', 7);
  return (
    <svg
      className={`bolt bolt--${pose}${animate ? ' animate' : ''}`}
      viewBox="0 -14 170 186"
      width={size}
      height={(size * 186) / 170}
      role="img"
      aria-label={LABEL[pose]}
    >
      <g fill={BG} stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {back}
        <ellipse cx="66" cy="163" rx="10" ry="4.5" />
        <ellipse cx="94" cy="163" rx="10" ry="4.5" />
        <ellipse cx="80" cy="132" rx="29" ry="31" />
        <ellipse cx="80" cy="137" rx="17" ry="20" fill="none" stroke={MUT} strokeWidth="1.4" />
        <path d="M52 141 H108 M52 147 H108" fill="none" stroke={AMB} strokeWidth="1.8" />
        <rect x="76" y="139" width="8" height="10" fill={BG} stroke={AMB} strokeWidth="1.6" />
        <path d="M95 147 V138 M100 147 V141" fill="none" stroke={MUT} strokeWidth="1.6" />
        <g transform="translate(20 0)">
          <Face mood={mood} />
        </g>
        {limbs}
        {extra}
      </g>
    </svg>
  );
}
