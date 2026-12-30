import { motion } from "motion/react";

const BIRD_DURATION_S = 4.4;

export { BIRD_DURATION_S };

/* Rounded cartoon wing feather (runs along +x from the shoulder origin). */
const WING_FEATHER =
  "M 0 0 C 30 -18 86 -24 134 -20 C 158 -18 162 -4 140 6 C 96 16 40 12 0 6 Z";

/* Near wing: 4 rounded primaries fanning up from the back (like the reference cartoon wing). */
const NEAR_PRIMARIES = [
  { r: -88, s: 0.72 },
  { r: -78, s: 0.9 },
  { r: -66, s: 1 },
  { r: -54, s: 0.84 },
];

const NEAR_COVERTS = [
  { r: -80, s: 0.42 },
  { r: -66, s: 0.48 },
];

/* Far wing: darker, slightly smaller, peeking behind the near wing. */
const FAR_PRIMARIES = [
  { r: -84, s: 0.66 },
  { r: -74, s: 0.82 },
  { r: -62, s: 0.88 },
];

const FLAP_T = {
  duration: 0.4,
  repeat: Infinity,
  ease: [0.4, 0, 0.6, 1],
  times: [0, 0.25, 0.5, 0.75, 1],
};

const NEAR_FLAP_ACTIVE = {
  rotate: [-8, 4, 16, 4, -8],
  scaleY: [1, 0.96, 0.86, 0.96, 1],
};

const FAR_FLAP_ACTIVE = {
  rotate: [-6, 4, 14, 4, -6],
  scaleY: [0.96, 0.92, 0.84, 0.92, 0.96],
};

function WingFeathers({ fill, shaft = "#b8a184", primaries, coverts }) {
  return (
    <>
      {primaries.map((f) => (
        <g key={`p${f.r}`} transform={`rotate(${f.r}) scale(${f.s})`}>
          <path d={WING_FEATHER} fill={fill} stroke="#8a7868" strokeWidth="1.4" strokeLinejoin="round" />
          <path
            d="M 8 2 C 48 -4 96 -6 132 -4"
            stroke={shaft}
            strokeWidth="1.2"
            opacity="0.5"
            fill="none"
          />
        </g>
      ))}
      {coverts?.map((f) => (
        <g key={`c${f.r}`} transform={`rotate(${f.r}) scale(${f.s})`}>
          <path d={WING_FEATHER} fill="#d9c8aa" stroke="#8a7868" strokeWidth="1.2" />
        </g>
      ))}
    </>
  );
}

function buildFlight() {
  const w = typeof window !== "undefined" ? window.innerWidth : 1280;
  const h = typeof window !== "undefined" ? window.innerHeight : 800;
  return {
    opacity: [0, 1, 1, 1, 1, 0],
    x: [-(w * 0.5 + 280), -w * 0.26, -40, 0, w * 0.08, w * 0.5 + 320],
    y: [h * 0.1, h * 0.04, -h * 0.04, -h * 0.06, -h * 0.02, h * 0.12],
    rotate: [-14, -6, 2, 0, 8, 16],
    transition: {
      duration: BIRD_DURATION_S,
      ease: [0.22, 0.04, 0.18, 1],
      times: [0, 0.12, 0.34, 0.52, 0.72, 1],
    },
  };
}

function offscreenState() {
  const w = typeof window !== "undefined" ? window.innerWidth : 1280;
  return { opacity: 0, x: -(w * 0.5 + 280), y: 0, rotate: -14 };
}

const WING_ORIGIN_STYLE = { transformBox: "fill-box", transformOrigin: "0px 100%" };

export default function CourierBird({ active }) {
  return (
    <motion.div
      className="letter-intro__bird"
      aria-hidden="true"
      initial={offscreenState()}
      animate={active ? buildFlight() : { ...offscreenState(), transition: { duration: 0.25 } }}
    >
      <motion.div
        className="letter-intro__bird-body"
        animate={active ? { y: [0, -9, 0, -6, 0] } : { y: 0 }}
        transition={
          active
            ? { duration: 0.4, repeat: Infinity, ease: [0.4, 0, 0.6, 1], times: [0, 0.25, 0.5, 0.75, 1] }
            : { duration: 0.2 }
        }
      >
        <svg className="letter-intro__bird-svg" viewBox="0 0 400 300" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cb-wing-near" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c9b596" />
              <stop offset="45%" stopColor="#f3ecdf" />
              <stop offset="100%" stopColor="#bda88a" />
            </linearGradient>
            <linearGradient id="cb-wing-far" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#977f62" />
              <stop offset="55%" stopColor="#cbb89a" />
              <stop offset="100%" stopColor="#8a7254" />
            </linearGradient>
            <linearGradient id="cb-plumage" x1="20%" y1="0%" x2="70%" y2="100%">
              <stop offset="0%" stopColor="#f3ebdd" />
              <stop offset="60%" stopColor="#d8c7ab" />
              <stop offset="100%" stopColor="#9c8870" />
            </linearGradient>
            <linearGradient id="cb-head" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f6eee0" />
              <stop offset="100%" stopColor="#d2c1a4" />
            </linearGradient>
            <linearGradient id="cb-kraft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ecd8b4" />
              <stop offset="100%" stopColor="#c4a070" />
            </linearGradient>
          </defs>

          {/* Far wing — darker, behind everything, slightly left of the near wing */}
          <g transform="translate(190 156)">
            <motion.g
              className="cb-wing cb-wing--far"
              style={WING_ORIGIN_STYLE}
              animate={active ? FAR_FLAP_ACTIVE : { rotate: 0, scaleY: 0.96 }}
              transition={active ? { ...FLAP_T, delay: 0.06 } : { duration: 0.2 }}
            >
              <rect x="0" y="0" width="0.6" height="0.6" fill="#000" opacity="0" />
              <g transform="scale(0.94)">
                <WingFeathers fill="url(#cb-wing-far)" shaft="#8a7254" primaries={FAR_PRIMARIES} />
              </g>
            </motion.g>
          </g>

          {/* Tail — three rounded feathers pointing left */}
          <g transform="translate(138 190)">
            <g transform="rotate(168) scale(0.58)">
              <path d={WING_FEATHER} fill="#cbb695" stroke="#8a7868" strokeWidth="1.3" />
            </g>
            <g transform="rotate(180) scale(0.66)">
              <path d={WING_FEATHER} fill="#d9c8a8" stroke="#8a7868" strokeWidth="1.3" />
            </g>
            <g transform="rotate(192) scale(0.56)">
              <path d={WING_FEATHER} fill="#c2ad8b" stroke="#8a7868" strokeWidth="1.3" />
            </g>
          </g>

          {/* Feet */}
          <g stroke="#c8783c" strokeWidth="3.2" strokeLinecap="round" fill="none">
            <path d="M210 220 L206 236" />
            <path d="M206 236 L198 240 M206 236 L210 243 M206 236 L214 238" />
            <path d="M238 222 L234 238" />
            <path d="M234 238 L226 242 M234 238 L238 245 M234 238 L242 240" />
          </g>

          {/* Body */}
          <ellipse cx="202" cy="186" rx="60" ry="37" fill="url(#cb-plumage)" transform="rotate(-8 202 186)" />
          <ellipse cx="224" cy="199" rx="34" ry="20" fill="#f6eee0" opacity="0.55" />

          {/* Near wing — the big raised wing on the back, like the cartoon ref */}
          <g transform="translate(206 162)">
            <motion.g
              className="cb-wing cb-wing--near"
              style={WING_ORIGIN_STYLE}
              animate={active ? NEAR_FLAP_ACTIVE : { rotate: 0, scaleY: 1 }}
              transition={active ? FLAP_T : { duration: 0.2 }}
            >
              <rect x="0" y="0" width="0.6" height="0.6" fill="#000" opacity="0" />
              <WingFeathers
                fill="url(#cb-wing-near)"
                shaft="#b8a184"
                primaries={NEAR_PRIMARIES}
                coverts={NEAR_COVERTS}
              />
            </motion.g>
          </g>

          {/* Head */}
          <circle cx="262" cy="146" r="31" fill="url(#cb-head)" />
          <path
            d="M238 128 C 244 118 256 113 270 115"
            stroke="#8a7660"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />

          {/* Eye */}
          <ellipse cx="272" cy="136" rx="12.5" ry="14" fill="#fffaf0" stroke="#5a4634" strokeWidth="2" />
          <circle cx="277" cy="139" r="7" fill="#1f1812" />
          <circle cx="279.4" cy="136.4" r="2.4" fill="#ffffff" />
          <circle cx="274.6" cy="142" r="1.1" fill="#ffffff" opacity="0.85" />

          {/* Beak */}
          <path d="M288 140 L334 148 L292 156 Q 295 148 288 140 Z" fill="#e3a43e" stroke="#9a6a24" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M292 156 L322 153 L297 164 Z" fill="#d08e2c" stroke="#9a6a24" strokeWidth="1.1" strokeLinejoin="round" />

          {/* Sealed letter held in the beak */}
          <g className="letter-intro__bird-letter" transform="rotate(-7 344 150)">
            <rect x="322" y="134" width="42" height="30" rx="3" fill="url(#cb-kraft)" stroke="#a88858" strokeWidth="1.1" />
            <path d="M329 144 H348 M329 150 H341" stroke="#9a7848" strokeWidth="1" strokeLinecap="round" />
            <circle cx="352" cy="141" r="6.2" fill="#8b2020" opacity="0.95" />
            <text x="352" y="143.5" textAnchor="middle" fontSize="6" fontWeight="700" fill="#f0dcc0" fontFamily="serif">
              M
            </text>
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
}
