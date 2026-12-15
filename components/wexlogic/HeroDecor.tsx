// Decorative layer for the yellow hero: bold shapes, a spinning badge, sparkles
// and a giant outlined wordmark. Purely visual, sits above the dot grid and
// below the hero content.

const ROLLING_TEXT = 'CGI ✦ WEB ✦ BRANDING ✦ EVENTS ✦ REELS ✦ '

function Sparkle({ size = 22, color = '#1E293B', className = '', style }: { size?: number; color?: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={`hd-sparkle ${className}`} width={size} height={size} viewBox="0 0 24 24" style={style} aria-hidden="true">
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill={color} stroke="#1E293B" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}

export function HeroDecor() {
  return (
    <div className="hero-decor" aria-hidden="true">
      <style>{`
        .hero-decor { position: absolute; inset: 0; z-index: 2; pointer-events: none; overflow: hidden; }
        .hero-decor > * { position: absolute; }

        @keyframes hdSpin { to { transform: rotate(360deg); } }
        @keyframes hdBob { 0%, 100% { transform: translateY(0) rotate(var(--r, 0deg)); } 50% { transform: translateY(-12px) rotate(var(--r, 0deg)); } }
        @keyframes hdTwinkle { 0%, 100% { transform: scale(1) rotate(0deg); opacity: 1; } 50% { transform: scale(0.6) rotate(45deg); opacity: 0.6; } }
        @keyframes hdWiggle { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }

        /* Big purple sun peeking from the top-right, behind the Services card */
        .hd-sun {
          top: -140px; right: -120px; width: 420px; height: 420px; border-radius: 50%;
          background: #8B5CF6; border: 3px solid #1E293B; box-shadow: 10px 10px 0 #1E293B;
        }
        .hd-sun::after {
          content: ''; position: absolute; inset: 34px; border-radius: 50%;
          border: 3px dashed rgba(255, 255, 255, 0.55);
          animation: hdSpin 40s linear infinite;
        }

        /* Pink half-moon on the left edge */
        .hd-moon {
          left: -70px; top: 76%; width: 150px; height: 150px; border-radius: 50%;
          background: #F472B6; border: 3px solid #1E293B; box-shadow: 6px 6px 0 #1E293B;
        }

        /* Mint pill tilted near the card */
        .hd-pill {
          top: 70%; right: 4%; width: 130px; height: 46px; border-radius: 9999px;
          background: #34D399; border: 3px solid #1E293B; box-shadow: 5px 5px 0 #1E293B;
          --r: -18deg; animation: hdBob 5s ease-in-out infinite;
        }

        /* White triangle sticker */
        .hd-triangle { top: 9%; left: 47%; --r: 12deg; animation: hdBob 6s ease-in-out infinite; }

        /* Rotating text badge between the two columns */
        .hd-badge {
          top: 40%; left: 48%; width: 132px; height: 132px; border-radius: 50%;
          background: #FFFFFF; border: 3px solid #1E293B; box-shadow: 6px 6px 0 #1E293B;
          display: flex; align-items: center; justify-content: center;
        }
        .hd-badge svg.hd-ring { position: absolute; inset: 0; width: 100%; height: 100%; animation: hdSpin 16s linear infinite; }
        .hd-badge-core {
          width: 46px; height: 46px; border-radius: 50%; background: #1E293B; color: #FFD23F;
          display: flex; align-items: center; justify-content: center;
          font-family: var(--font-outfit), system-ui, sans-serif; font-weight: 900; font-size: 20px;
        }

        /* Squiggle and zigzag strokes */
        .hd-squiggle { top: 3%; left: 33%; animation: hdWiggle 4s ease-in-out infinite; transform-origin: center; }
        .hd-zigzag { bottom: 34%; right: 34%; }

        /* Sparkles */
        .hd-sparkle { animation: hdTwinkle 3.2s ease-in-out infinite; }
        .hd-s1 { top: 6%; left: 44%; }
        .hd-s2 { top: 32%; right: 30%; animation-delay: -1.2s; }
        .hd-s3 { top: 15%; left: 22%; animation-delay: -2s; }
        .hd-s4 { top: 22%; right: 3%; animation-delay: -0.6s; }

        /* Giant outlined wordmark along the bottom */
        .hd-word {
          left: 50%; bottom: -3.2vw; transform: translateX(-50%);
          font-family: var(--font-outfit), system-ui, sans-serif; font-weight: 900;
          font-size: 19vw; line-height: 1; letter-spacing: -0.04em; white-space: nowrap;
          color: transparent; -webkit-text-stroke: 2px rgba(30, 41, 59, 0.16);
          user-select: none;
        }

        @media (max-width: 1100px) {
          .hd-badge, .hd-triangle, .hd-zigzag, .hd-squiggle, .hd-s1, .hd-s2 { display: none; }
          .hd-sun { width: 300px; height: 300px; top: -110px; right: -110px; }
        }
        @media (max-width: 640px) {
          .hd-pill, .hd-moon, .hd-s3, .hd-s4 { display: none; }
          .hd-sun { width: 200px; height: 200px; top: -80px; right: -80px; box-shadow: 6px 6px 0 #1E293B; }
          .hd-sun::after { inset: 20px; }
          .hd-word { font-size: 24vw; bottom: -2vw; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-decor *, .hero-decor *::after { animation: none !important; }
        }
      `}</style>

      <div className="hd-sun" />
      <div className="hd-moon" />
      <div className="hd-pill" />

      <svg className="hd-triangle" width="64" height="58" viewBox="0 0 64 58">
        <path d="M32 4 L60 54 L4 54 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
      </svg>

      <div className="hd-badge">
        <svg className="hd-ring" viewBox="0 0 132 132">
          <defs>
            <path id="hd-circle" d="M66,66 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" />
          </defs>
          <text fill="#1E293B" style={{ fontFamily: "var(--font-outfit), system-ui, sans-serif", fontWeight: 800, fontSize: '10.5px', letterSpacing: '1.1px' }}>
            <textPath href="#hd-circle">{ROLLING_TEXT}</textPath>
          </text>
        </svg>
        <span className="hd-badge-core">W</span>
      </div>

      <svg className="hd-squiggle" width="120" height="34" viewBox="0 0 120 34">
        <path d="M4 17 Q 17 2 30 17 T 56 17 T 82 17 T 108 17" fill="none" stroke="#F472B6" strokeWidth="6" strokeLinecap="round" />
        <path d="M4 17 Q 17 2 30 17 T 56 17 T 82 17 T 108 17" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <svg className="hd-zigzag" width="110" height="30" viewBox="0 0 110 30">
        <path d="M4 24 L20 6 L36 24 L52 6 L68 24 L84 6 L100 24" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <Sparkle className="hd-s1" size={26} color="#FFFFFF" />
      <Sparkle className="hd-s2" size={20} color="#8B5CF6" />
      <Sparkle className="hd-s3" size={24} color="#FFFFFF" />
      <Sparkle className="hd-s4" size={30} color="#F472B6" />

      <div className="hd-word">WEXLOGIC</div>
    </div>
  )
}
