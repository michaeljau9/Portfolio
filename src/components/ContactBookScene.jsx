/* One feather quill: feather vane + rachis + calamus, pointing "up" in local space (tip at top).
   Origin (0,0) is the bottom of the shaft (the nib end that touches the page). */
function FeatherQuill() {
  return (
    <g className="contact-book-quill-feather">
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
        fill="url(#feather-grad)"
        stroke="#7a5840"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      {/* Barbs: right side then left side, angled toward the tip */}
      <path d="M 2 -270 L 20 -260 M 3 -244 L 34 -229 M 3 -218 L 42 -200 M 3 -192 L 45 -172 M 3 -164 L 44 -143 M 3 -136 L 40 -115 M 3 -108 L 32 -88 M 2 -80 L 22 -64" stroke="#a88868" strokeWidth="0.8" opacity="0.5" />
      <path d="M -1 -258 L -19 -244 M -2 -232 L -29 -214 M -2 -204 L -35 -186 M -2 -176 L -37 -156 M -2 -148 L -34 -128 M -2 -120 L -28 -101 M -2 -92 L -20 -76" stroke="#a88868" strokeWidth="0.8" opacity="0.45" />
      {/* Rachis */}
      <path d="M 0 -40 C -1.5 -110 -1.5 -220 0 -300" stroke="#6e5236" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {/* Calamus / shaft */}
      <path d="M -2.4 -42 L 2.4 -42 L 1.5 0 L -1.5 0 Z" fill="#4a3524" />
    </g>
  );
}

export default function ContactBookScene({ children }) {
  return (
    <div className="contact-book-scene reveal" aria-label="Contact invitation in an open book">
      <div className="contact-book-stage">
        <div className="contact-book-prop">
          <svg
            className="contact-book-svg"
            viewBox="0 0 800 520"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="bk-leather-l" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5a3c28" />
                <stop offset="45%" stopColor="#6f4a32" />
                <stop offset="100%" stopColor="#3a2518" />
              </linearGradient>
              <linearGradient id="bk-leather-r" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6a4630" />
                <stop offset="100%" stopColor="#33201a" />
              </linearGradient>
              <linearGradient id="bk-page-l" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbf5e9" />
                <stop offset="100%" stopColor="#ead9be" />
              </linearGradient>
              <linearGradient id="bk-page-r" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f7eedc" />
                <stop offset="100%" stopColor="#e0cdad" />
              </linearGradient>
              <linearGradient id="bk-spine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1a1008" />
                <stop offset="45%" stopColor="#4a3020" />
                <stop offset="55%" stopColor="#6a4a33" />
                <stop offset="100%" stopColor="#1a1008" />
              </linearGradient>
              <filter id="bk-drop" x="-10%" y="-10%" width="120%" height="130%">
                <feDropShadow dx="0" dy="24" stdDeviation="20" floodColor="#000" floodOpacity="0.55" />
              </filter>
              <linearGradient id="feather-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fffef8" />
                <stop offset="35%" stopColor="#f0e6d4" />
                <stop offset="72%" stopColor="#c8a878" />
                <stop offset="100%" stopColor="#6a4a30" />
              </linearGradient>
            </defs>

            <g filter="url(#bk-drop)">
              {/* Leather cover: slightly larger than the pages, rounded outer corners */}
              <path
                d="M40 70 C40 54 52 42 68 42 H388 C404 42 416 54 416 70 V462 C416 480 402 494 384 494 H64 C50 494 40 486 40 474 Z"
                fill="url(#bk-leather-l)"
              />
              <path
                d="M384 42 H732 C748 42 760 54 760 70 V462 C760 480 746 494 728 494 H392 C376 494 364 482 364 466 V70 C364 54 376 42 392 42 Z"
                fill="url(#bk-leather-r)"
              />

              {/* Page block: stacked edges peeking under the top pages */}
              <path d="M74 92 H352 V456 H74 Z" fill="#d9c5a2" />
              <path d="M71 89 H349 V453 H71 Z" fill="#e6d5b6" />
              <path d="M67 85 H345 V449 H67 Z" fill="#f1e4cc" />
              <path d="M418 85 H700 V449 H418 Z" fill="#e6d5b6" />
              <path d="M415 89 H697 V453 H415 Z" fill="#efe0c4" />
              <path d="M411 93 H693 V457 H411 Z" fill="#e9d7b8" />

              {/* Top sheets */}
              <path d="M64 84 H342 V446 H64 Z" fill="url(#bk-page-l)" stroke="#c7b48f" strokeWidth="1.2" />
              <path d="M418 84 H706 V446 H418 Z" fill="url(#bk-page-r)" stroke="#c7b48f" strokeWidth="1.2" />

              {/* Spine / gutter shading */}
              <path d="M356 46 C 372 46 382 56 382 70 V466 C 382 482 372 492 356 492 Z" fill="url(#bk-spine)" />
              <path d="M388 46 C 372 46 362 56 362 70 V466 C 362 482 372 492 388 492 Z" fill="url(#bk-spine)" opacity="0.75" />
              <path d="M340 82 V442" stroke="rgba(70, 45, 25, 0.22)" strokeWidth="7" strokeLinecap="round" />
              <path d="M420 82 V442" stroke="rgba(70, 45, 25, 0.22)" strokeWidth="7" strokeLinecap="round" />

              {/* Page rules on the left page */}
              <path d="M88 128 H316 M88 154 H300 M88 180 H286" stroke="#d8c8b0" strokeWidth="2" strokeLinecap="round" opacity="0.45" />

              {/* Ribbon bookmark hanging over the bottom edge */}
              <path d="M520 446 L520 504 L533 496 L546 504 L546 446 Z" fill="#a85a2c" opacity="0.95" />
              <path d="M520 446 L520 504 L526 500 L526 446 Z" fill="#7a3c1c" opacity="0.5" />
            </g>

            {/* Feather quill resting at the lower right corner of the right page */}
            <g transform="translate(628, 448) rotate(50) scale(0.46)">
              <FeatherQuill />
            </g>
          </svg>
        </div>
        <div className="contact-book-copy">{children}</div>
      </div>
    </div>
  );
}