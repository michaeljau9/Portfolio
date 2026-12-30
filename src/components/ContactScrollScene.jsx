/* One feather quill: feather vane + rachis + calamus, pointing "up" in local space
   (tip at top, origin at the bottom of the shaft). */
function FeatherQuill() {
  return (
    <g className="contact-scroll-quill-feather">
      <path
        d="M0 -300
           C 20 -282 38 -246 44 -204
           C 49 -168 47 -128 38 -96
           C 30 -68 16 -48 2 -38
           L 0 -44
           L -2 -38
           C -16 -52 -28 -74 -34 -104
           C -40 -142 -36 -184 -24 -222
           C -14 -254 -5 -286 0 -300 Z"
        fill="url(#scroll-feather-grad)"
        stroke="#7a5840"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M 2 -270 L 20 -260 M 3 -244 L 34 -229 M 3 -218 L 42 -200 M 3 -192 L 45 -172 M 3 -164 L 44 -143 M 3 -136 L 40 -115 M 3 -108 L 32 -88 M 2 -80 L 22 -64"
        stroke="#a88868"
        strokeWidth="0.8"
        opacity="0.5"
      />
      <path
        d="M -1 -258 L -19 -244 M -2 -232 L -29 -214 M -2 -204 L -35 -186 M -2 -176 L -37 -156 M -2 -148 L -34 -128 M -2 -120 L -28 -101 M -2 -92 L -20 -76"
        stroke="#a88868"
        strokeWidth="0.8"
        opacity="0.45"
      />
      <path d="M 0 -40 C -1.5 -110 -1.5 -220 0 -300" stroke="#6e5236" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <path d="M -2.4 -42 L 2.4 -42 L 1.5 0 L -1.5 0 Z" fill="#4a3524" />
    </g>
  );
}

function Finial({ x, y, flip }) {
  return (
    <g transform={`translate(${x} ${y}) ${flip ? "scale(-1 1)" : ""}`}>
      <rect x="-2" y="-15" width="16" height="30" rx="4" fill="url(#scroll-brass)" stroke="#7a5a24" strokeWidth="1.2" />
      <ellipse cx="22" cy="0" rx="11" ry="18" fill="url(#scroll-brass)" stroke="#7a5a24" strokeWidth="1.2" />
      <ellipse cx="38" cy="0" rx="5" ry="8" fill="url(#scroll-brass)" stroke="#7a5a24" strokeWidth="1.1" />
      <path d="M 9 -9 V 9" stroke="rgba(255,235,190,0.45)" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function CompactFeather({ flip }) {
  return (
    <g transform={`translate(300 548) rotate(${flip ? -30 : 30}) scale(${flip ? 0.4 : 0.42})`}>
      <FeatherQuill />
    </g>
  );
}

function MiniFinial({ x, y, flip }) {
  return (
    <g transform={`translate(${x} ${y}) ${flip ? "scale(-1 1)" : ""}`}>
      <rect x="-1" y="-8" width="9" height="16" rx="2.5" fill="url(#m-scroll-brass)" stroke="#7a5a24" strokeWidth="1" />
      <ellipse cx="14" cy="0" rx="7" ry="11" fill="url(#m-scroll-brass)" stroke="#7a5a24" strokeWidth="1" />
    </g>
  );
}

/* Compact scroll for narrow screens. viewBox 400×660.
   Top rod y 40–58, bottom rod y 552–570 (closed: sits right under the top rod → travel -494).
   Parchment stays put and is revealed by a clip that grows from under the top rod;
   the bottom rod group (rod + finials + wax seal + ribbons) slides down with --c-open. */
function CompactScroll({ children }) {
  return (
    <div
      className="contact-scroll-scene contact-scroll-scene--compact reveal"
      aria-label="Contact invitation on an unfurled scroll"
    >
      <div className="contact-scroll-stage">
        <div className="contact-scroll-prop contact-scroll-prop--compact">
          <svg
            className="contact-scroll-svg contact-scroll-svg--compact"
            viewBox="0 0 400 660"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="m-scroll-parchment" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbf4e4" />
                <stop offset="50%" stopColor="#f3e6cc" />
                <stop offset="100%" stopColor="#e3cfa9" />
              </linearGradient>
              <linearGradient id="m-scroll-shade-l" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(120,88,44,0.22)" />
                <stop offset="100%" stopColor="rgba(120,88,44,0)" />
              </linearGradient>
              <linearGradient id="m-scroll-shade-r" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="rgba(120,88,44,0.22)" />
                <stop offset="100%" stopColor="rgba(120,88,44,0)" />
              </linearGradient>
              <linearGradient id="m-scroll-wood" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#a06a34" />
                <stop offset="45%" stopColor="#7a4c22" />
                <stop offset="100%" stopColor="#4e2e12" />
              </linearGradient>
              <linearGradient id="m-scroll-brass" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e6c37c" />
                <stop offset="50%" stopColor="#b98a3c" />
                <stop offset="100%" stopColor="#7a5420" />
              </linearGradient>
              <linearGradient id="m-scroll-wax" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="#b63224" />
                <stop offset="100%" stopColor="#6e1712" />
              </linearGradient>
              <linearGradient id="m-scroll-ribbon" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#b23a2a" />
                <stop offset="100%" stopColor="#7c1f16" />
              </linearGradient>
              <linearGradient id="scroll-feather-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fffef8" />
                <stop offset="35%" stopColor="#f0e6d4" />
                <stop offset="72%" stopColor="#c8a878" />
                <stop offset="100%" stopColor="#6a4a30" />
              </linearGradient>
              {/* Parchment reveal: from under the top rod (y 58) down to the bottom rod (y 58 + 494·c) */}
              <clipPath id="m-scroll-reveal-clip" clipPathUnits="userSpaceOnUse">
                <rect className="scroll-reveal-clip-rect" x="0" y="58" width="400" height="494" />
              </clipPath>
              {/* Bottom rod + seal + ribbons: from the top rod (y 38) to the ribbon tips (y 154 + 494·c) */}
              <clipPath id="m-scroll-bottom-clip" clipPathUnits="userSpaceOnUse">
                <rect className="scroll-open-clip-rect" x="0" y="38" width="400" height="610" />
              </clipPath>
            </defs>

            {/* Parchment sheet with wavy edges (x 40–364, y 56–572) — revealed from the top */}
            <g clipPath="url(#m-scroll-reveal-clip)">
              <path
                d="M 40 62 C 70 56 130 60 200 56 C 280 52 330 58 362 60 L 364 76
                   C 368 150 356 224 360 300 C 364 380 352 450 358 548 L 352 572
                   C 300 564 260 570 200 566 C 140 562 90 570 44 572 L 38 554
                   C 44 480 36 400 40 330 C 44 260 34 170 40 76 Z"
                fill="url(#m-scroll-parchment)"
                stroke="#b99b6a"
                strokeWidth="1.2"
              />
              <rect x="40" y="64" width="22" height="500" fill="url(#m-scroll-shade-l)" />
              <rect x="338" y="64" width="22" height="500" fill="url(#m-scroll-shade-r)" />
              <path
                d="M 70 132 C 150 126 260 126 330 132 M 70 250 C 150 244 260 246 330 252 M 70 400 C 150 394 260 396 330 402 M 70 494 C 150 488 260 488 330 494"
                stroke="#d6c19b"
                strokeWidth="1.6"
                opacity="0.5"
                strokeLinecap="round"
              />
            </g>

            {/* Bottom rod + ribbons + wax seal — slides down as the scroll opens */}
            <g clipPath="url(#m-scroll-bottom-clip)">
              <g className="scroll-ribbon-group">
                <path d="M 184 574 L 166 624 L 180 617 L 190 640 L 200 578 Z" fill="url(#m-scroll-ribbon)" stroke="#5e140e" strokeWidth="1" />
                <path d="M 208 576 L 200 640 L 212 632 L 224 648 L 228 578 Z" fill="url(#m-scroll-ribbon)" stroke="#5e140e" strokeWidth="1" />
              </g>
              <g className="scroll-rod-group">
                <rect x="30" y="552" width="340" height="18" rx="9" fill="url(#m-scroll-wood)" stroke="#4e2e12" strokeWidth="1.2" />
                <path d="M 40 558 H 358" stroke="rgba(255,225,180,0.22)" strokeWidth="2.6" strokeLinecap="round" />
                <MiniFinial x={29} y={561} flip={false} />
                <MiniFinial x={371} y={561} flip />
                <g transform="translate(200 574)">
                  <circle cx="0" cy="0" r="15" fill="url(#m-scroll-wax)" stroke="#5a120e" strokeWidth="1.6" />
                  <circle cx="0" cy="0" r="11" fill="none" stroke="rgba(255,190,160,0.35)" strokeWidth="1.2" />
                  <path
                    d="M 0 -6.5 L 2 -2.2 L 6.6 -2.2 L 3 0.8 L 4.4 5.4 L 0 2.9 L -4.4 5.4 L -3 0.8 L -6.6 -2.2 L -2 -2.2 Z"
                    fill="none"
                    stroke="#f3c9a8"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </g>
              </g>
            </g>

            {/* Top rod — stays fixed on top */}
            <g className="scroll-fixed-group">
              <rect x="30" y="40" width="340" height="18" rx="9" fill="url(#m-scroll-wood)" stroke="#4e2e12" strokeWidth="1.2" />
              <path d="M 40 46 H 358" stroke="rgba(255,225,180,0.3)" strokeWidth="2.6" strokeLinecap="round" />
              <MiniFinial x={29} y={49} flip={false} />
              <MiniFinial x={371} y={49} flip />
            </g>

            {/* Feather quill resting at the lower right, over the parchment edge */}
            <g className="contact-scroll-quill-wrap">
              <CompactFeather />
            </g>
          </svg>
        </div>
        <div className="contact-scroll-copy contact-scroll-copy--compact">{children}</div>
      </div>
    </div>
  );
}

/* Portrait parchment scroll. viewBox 800×1000.
   Top rod y 76–106, bottom rod y 862–892 (closed: flush under the top rod → travel -756).
   Parchment stays put and is revealed by a clip growing from under the top rod;
   the bottom rod group (rod + finials + wax seal + ribbons) slides down with --c-open.
   The copy sits in a single centered vertical column over the parchment. */
export default function ContactScrollScene({ children, compact = false }) {
  if (compact) return <CompactScroll>{children}</CompactScroll>;
  return (
    <div className="contact-scroll-scene reveal" aria-label="Contact invitation on an unfurled scroll">
      <div className="contact-scroll-stage">
        <div className="contact-scroll-prop">
          <svg
            className="contact-scroll-svg"
            viewBox="0 0 800 1000"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="scroll-parchment" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbf4e4" />
                <stop offset="50%" stopColor="#f3e6cc" />
                <stop offset="100%" stopColor="#e3cfa9" />
              </linearGradient>
              <linearGradient id="scroll-shade-l" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(120,88,44,0.22)" />
                <stop offset="100%" stopColor="rgba(120,88,44,0)" />
              </linearGradient>
              <linearGradient id="scroll-shade-r" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="rgba(120,88,44,0.22)" />
                <stop offset="100%" stopColor="rgba(120,88,44,0)" />
              </linearGradient>
              <linearGradient id="scroll-wood" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#a06a34" />
                <stop offset="45%" stopColor="#7a4c22" />
                <stop offset="100%" stopColor="#4e2e12" />
              </linearGradient>
              <linearGradient id="scroll-wood-r" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8a5a2a" />
                <stop offset="100%" stopColor="#3e240e" />
              </linearGradient>
              <linearGradient id="scroll-brass" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e6c37c" />
                <stop offset="50%" stopColor="#b98a3c" />
                <stop offset="100%" stopColor="#7a5420" />
              </linearGradient>
              <linearGradient id="scroll-wax" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="#b63224" />
                <stop offset="100%" stopColor="#6e1712" />
              </linearGradient>
              <linearGradient id="scroll-ribbon" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#b23a2a" />
                <stop offset="100%" stopColor="#7c1f16" />
              </linearGradient>
              <linearGradient id="scroll-feather-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fffef8" />
                <stop offset="35%" stopColor="#f0e6d4" />
                <stop offset="72%" stopColor="#c8a878" />
                <stop offset="100%" stopColor="#6a4a30" />
              </linearGradient>
              <filter id="scroll-drop" x="-15%" y="-15%" width="130%" height="140%">
                <feDropShadow dx="0" dy="22" stdDeviation="18" floodColor="#000" floodOpacity="0.5" />
              </filter>
              {/* Parchment reveal: from under the top rod (y 106) down to the bottom rod (y 106 + 756·c) */}
              <clipPath id="scroll-reveal-clip" clipPathUnits="userSpaceOnUse">
                <rect className="scroll-reveal-clip-rect" x="0" y="106" width="800" height="756" />
              </clipPath>
              {/* Bottom rod + seal + ribbons: from the top rod (y 74) to the ribbon tips (y 238 + 756·c) */}
              <clipPath id="scroll-bottom-clip" clipPathUnits="userSpaceOnUse">
                <rect className="scroll-open-clip-rect" x="0" y="74" width="800" height="920" />
              </clipPath>
            </defs>

            <g filter="url(#scroll-drop)">
              {/* Parchment sheet with wavy edges (x 96–706, y 100–886) — revealed from the top */}
              <g clipPath="url(#scroll-reveal-clip)">
                <path
                  d="M 96 116
                     C 130 106 168 110 200 104
                     C 290 96 420 98 520 104
                     C 590 108 640 104 702 112
                     L 708 130
                     C 714 252 700 372 706 492
                     C 712 612 698 742 704 860
                     L 696 884
                     C 640 874 590 882 520 876
                     C 420 870 290 872 200 880
                     C 164 884 128 878 100 886
                     L 92 868
                     C 98 760 84 640 92 520
                     C 100 400 86 260 94 130 Z"
                  fill="url(#scroll-parchment)"
                  stroke="#b99b6a"
                  strokeWidth="1.4"
                />
                <rect x="94" y="118" width="46" height="748" fill="url(#scroll-shade-l)" />
                <rect x="660" y="118" width="46" height="748" fill="url(#scroll-shade-r)" />
                <path
                  d="M 150 196 C 260 188 420 190 560 198 M 150 380 C 250 372 430 374 570 382 M 150 600 C 260 592 430 594 560 602 M 150 760 C 250 752 430 754 570 762"
                  stroke="#d6c19b"
                  strokeWidth="2"
                  opacity="0.5"
                  strokeLinecap="round"
                />
              </g>

              {/* Bottom rod + ribbons + wax seal — slides down as the scroll opens */}
              <g clipPath="url(#scroll-bottom-clip)">
                <g className="scroll-ribbon-group">
                  <path d="M 362 894 L 340 958 L 360 948 L 374 980 L 392 900 Z" fill="url(#scroll-ribbon)" stroke="#5e140e" strokeWidth="1" />
                  <path d="M 412 896 L 398 982 L 418 970 L 436 994 L 444 900 Z" fill="url(#scroll-ribbon)" stroke="#5e140e" strokeWidth="1" />
                </g>
                <g className="scroll-rod-group">
                  <rect x="88" y="862" width="624" height="30" rx="15" fill="url(#scroll-wood-r)" stroke="#3e240e" strokeWidth="1.4" />
                  <path d="M 100 869 H 700" stroke="rgba(255,225,180,0.22)" strokeWidth="4" strokeLinecap="round" />
                  <Finial x={86} y={877} flip={false} />
                  <Finial x={714} y={877} flip />
                  <g transform="translate(400 894)">
                    <circle cx="0" cy="0" r="27" fill="url(#scroll-wax)" stroke="#5a120e" strokeWidth="2" />
                    <circle cx="0" cy="0" r="20" fill="none" stroke="rgba(255,190,160,0.35)" strokeWidth="1.6" />
                    <path
                      d="M 0 -12 L 3.6 -4 L 12 -4 L 5.4 1.6 L 8 10 L 0 5.4 L -8 10 L -5.4 1.6 L -12 -4 L -3.6 -4 Z"
                      fill="none"
                      stroke="#f3c9a8"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              </g>

              {/* Top rod — stays fixed on top */}
              <g className="scroll-fixed-group">
                <rect x="88" y="76" width="624" height="30" rx="15" fill="url(#scroll-wood)" stroke="#4e2e12" strokeWidth="1.4" />
                <path d="M 100 83 H 700" stroke="rgba(255,225,180,0.3)" strokeWidth="4" strokeLinecap="round" />
                <Finial x={86} y={91} flip={false} />
                <Finial x={714} y={91} flip />
              </g>
            </g>

            {/* Feather quill resting at the lower right, over the parchment edge */}
            <g className="contact-scroll-quill-wrap" transform="translate(700 884) rotate(34) scale(0.66)">
              <FeatherQuill />
            </g>
          </svg>
        </div>
        <div className="contact-scroll-copy">{children}</div>
      </div>
    </div>
  );
}