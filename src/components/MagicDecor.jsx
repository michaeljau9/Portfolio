/* Drifting broom, wand and sparkles behind the hall. Pointer-events none. */
export default function MagicDecor() {
  return (
    <div className="magic-decor" aria-hidden="true">
      <svg className="magic-decor__item magic-decor__broom magic-decor__broom--a" viewBox="0 0 300 120" fill="none">
        <defs>
          <linearGradient id="mg-broom-bristle" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e0bd76" />
            <stop offset="55%" stopColor="#a67c3a" />
            <stop offset="100%" stopColor="#6a4a24" />
          </linearGradient>
          <linearGradient id="mg-broom-wood" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8a5a2a" />
            <stop offset="100%" stopColor="#4e2e12" />
          </linearGradient>
        </defs>
        <rect x="10" y="52" width="178" height="14" rx="7" fill="url(#mg-broom-wood)" stroke="#3e240e" strokeWidth="1.2" />
        <rect x="176" y="44" width="16" height="30" rx="4" fill="#c4893a" stroke="#7a5420" strokeWidth="1.2" />
        <path d="M 190 44 C 224 30 262 34 292 52 C 276 60 276 62 292 70 C 262 88 224 92 190 78 Z" fill="url(#mg-broom-bristle)" stroke="#6a4a24" strokeWidth="1.4" />
        <path d="M 198 48 C 228 42 256 44 280 52 M 198 60 C 230 58 262 60 288 61 M 198 74 C 228 78 256 80 282 70" stroke="#7a5a2a" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
        <circle cx="190" cy="59" r="19" fill="none" stroke="#c4893a" strokeWidth="1.4" opacity="0.7" />
      </svg>

      <svg className="magic-decor__item magic-decor__wand magic-decor__wand--a" viewBox="0 0 220 220" fill="none">
        <defs>
          <linearGradient id="mg-wand-wood" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3e240e" />
            <stop offset="60%" stopColor="#7a4c22" />
            <stop offset="100%" stopColor="#b98a3c" />
          </linearGradient>
          <radialGradient id="mg-wand-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe9a8" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f0b95a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f0b95a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="152" cy="72" r="50" fill="url(#mg-wand-glow)" className="magic-decor__glow" />
        <path d="M 26 196 L 150 72" stroke="url(#mg-wand-wood)" strokeWidth="9" strokeLinecap="round" />
        <path d="M 138 84 L 150 72" stroke="#f7e2a8" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <path d="M 150 72 L 158 46 L 176 60 L 152 68 L 166 86 Z" fill="#f7e2a8" stroke="#b98a3c" strokeWidth="1.4" strokeLinejoin="round" />
        <path className="magic-decor__spark" d="M 176 28 l 3 9 l 9 3 l -9 3 l -3 9 l -3 -9 l -9 -3 l 9 -3 z" fill="#fff3c9" />
      </svg>

      <svg className="magic-decor__item magic-decor__sparkles magic-decor__sparkles--a" viewBox="0 0 200 160" fill="none">
        <path className="magic-decor__spark magic-decor__spark--1" d="M 40 30 l 2.4 7.2 l 7.2 2.4 l -7.2 2.4 l -2.4 7.2 l -2.4 -7.2 l -7.2 -2.4 l 7.2 -2.4 z" fill="#f7e2a8" />
        <path className="magic-decor__spark magic-decor__spark--2" d="M 120 88 l 3.4 10.2 l 10.2 3.4 l -10.2 3.4 l -3.4 10.2 l -3.4 -10.2 l -10.2 -3.4 l 10.2 -3.4 z" fill="#ffe9a8" />
        <circle className="magic-decor__spark magic-decor__spark--3" cx="160" cy="40" r="4" fill="#f7e2a8" />
        <circle className="magic-decor__spark magic-decor__spark--4" cx="76" cy="120" r="2.6" fill="#ffe9a8" />
      </svg>

      <svg className="magic-decor__item magic-decor__broom magic-decor__broom--b" viewBox="0 0 300 120" fill="none">
        <rect x="10" y="52" width="178" height="14" rx="7" fill="url(#mg-broom-wood)" stroke="#3e240e" strokeWidth="1.2" />
        <rect x="176" y="44" width="16" height="30" rx="4" fill="#c4893a" stroke="#7a5420" strokeWidth="1.2" />
        <path d="M 190 44 C 224 30 262 34 292 52 C 276 60 276 62 292 70 C 262 88 224 92 190 78 Z" fill="url(#mg-broom-bristle)" stroke="#6a4a24" strokeWidth="1.4" />
        <path d="M 198 48 C 228 42 256 44 280 52 M 198 60 C 230 58 262 60 288 61 M 198 74 C 228 78 256 80 282 70" stroke="#7a5a2a" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      </svg>

      <svg className="magic-decor__item magic-decor__wand magic-decor__wand--b" viewBox="0 0 220 220" fill="none">
        <circle cx="152" cy="72" r="50" fill="url(#mg-wand-glow)" className="magic-decor__glow" />
        <path d="M 26 196 L 150 72" stroke="url(#mg-wand-wood)" strokeWidth="9" strokeLinecap="round" />
        <path d="M 150 72 L 158 46 L 176 60 L 152 68 L 166 86 Z" fill="#f7e2a8" stroke="#b98a3c" strokeWidth="1.4" strokeLinejoin="round" />
        <path className="magic-decor__spark" d="M 176 28 l 3 9 l 9 3 l -9 3 l -3 9 l -3 -9 l -9 -3 l 9 -3 z" fill="#fff3c9" />
      </svg>

      <svg className="magic-decor__item magic-decor__sparkles magic-decor__sparkles--b" viewBox="0 0 200 160" fill="none">
        <path className="magic-decor__spark magic-decor__spark--1" d="M 28 104 l 2 6 l 6 2 l -6 2 l -2 6 l -2 -6 l -6 -2 l 6 -2 z" fill="#ffe9a8" opacity="0.85" />
        <circle className="magic-decor__spark magic-decor__spark--3" cx="150" cy="118" r="3" fill="#f7e2a8" />
      </svg>
    </div>
  );
}
