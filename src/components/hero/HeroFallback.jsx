import styles from './HeroFallback.module.css';

/**
 * Dimensional isometric fallback mirroring the provisional 3D "Ascending Precision"
 * Three.js scene. Rendered automatically for reduced-motion preferences, unsupported
 * WebGL, low-power/save-data devices, WebGL errors, or while the 3D chunk lazy-loads.
 */
export function HeroFallback() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <svg
        viewBox="0 0 580 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.svg}
      >
        <defs>
          <radialGradient id="hf-aura" cx="54%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
            <stop offset="46%" stopColor="#2676B5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#06142F" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hf-indigo-f" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#3730A3" />
          </linearGradient>
          <linearGradient id="hf-indigo-s" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4338CA" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
          <linearGradient id="hf-ice-f" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6F1F8" />
            <stop offset="48%" stopColor="#94C1E2" />
            <stop offset="100%" stopColor="#2676B5" />
          </linearGradient>
          <linearGradient id="hf-ice-s" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6EA3CD" />
            <stop offset="100%" stopColor="#123960" />
          </linearGradient>
          <linearGradient id="hf-sky-f" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#1B5D94" />
          </linearGradient>
          <linearGradient id="hf-sky-s" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E4A7C" />
            <stop offset="100%" stopColor="#072244" />
          </linearGradient>
          <linearGradient id="hf-teal-f" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2DD4BF" />
            <stop offset="100%" stopColor="#0F766E" />
          </linearGradient>
          <linearGradient id="hf-teal-s" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0D635D" />
            <stop offset="100%" stopColor="#063132" />
          </linearGradient>
          <linearGradient id="hf-amber-f" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id="hf-amber-s" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#92400E" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>
          <linearGradient id="hf-slash" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="48%" stopColor="#FEFEFE" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient id="hf-slash-edge" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#81B3D8" />
            <stop offset="100%" stopColor="#BDD3EA" />
          </linearGradient>
          <linearGradient id="hf-cyan-trail" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="52%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Ambient radial light */}
        <circle cx="300" cy="248" r="232" fill="url(#hf-aura)" />

        {/* Architectural perspective orbit rings */}
        <ellipse
          cx="298"
          cy="252"
          rx="222"
          ry="88"
          transform="rotate(-22 298 252)"
          stroke="#81B3D8"
          strokeOpacity="0.28"
          strokeWidth="1.25"
        />
        <ellipse
          cx="298"
          cy="252"
          rx="178"
          ry="66"
          transform="rotate(14 298 252)"
          stroke="#38BDF8"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeDasharray="6 9"
          className={styles.ringSpin}
        />

        {/* Grounded glass isometric base plinth */}
        <path
          d="M96 356L302 268L482 346L276 434L96 356Z"
          fill="#0B2252"
          fillOpacity="0.72"
          stroke="#81B3D8"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <path
          d="M96 356L276 434V448L96 370V356Z"
          fill="#06142F"
          fillOpacity="0.82"
          stroke="#38BDF8"
          strokeOpacity="0.16"
        />
        <path
          d="M276 434L482 346V360L276 448V434Z"
          fill="#091E49"
          fillOpacity="0.82"
          stroke="#81B3D8"
          strokeOpacity="0.2"
        />

        {/* Extruded 3D prisms (echoing LS monogram & 6 confirmed service categories) */}
        <g>
          {/* 1. Rear indigo prism */}
          <g className={styles.prismFloat} style={{ '--f-dur': '5.1s', '--f-delay': '0s' }}>
            <path d="M108 176L124 166H168L152 176H108Z" fill="#C7D2FE" fillOpacity="0.85" />
            <path d="M152 176L168 166V304L152 314V176Z" fill="url(#hf-indigo-s)" />
            <rect x="108" y="176" width="44" height="138" rx="4" fill="url(#hf-indigo-f)" stroke="#C7D2FE" strokeOpacity="0.38" />
          </g>

          {/* 2. Tall left glacier-to-cerulean L-pillar */}
          <g className={styles.prismFloat} style={{ '--f-dur': '4.6s', '--f-delay': '-0.9s' }}>
            <path d="M170 118L192 104H248L226 118H170Z" fill="#F2F8FC" />
            <path d="M226 118L248 104V306L226 320V118Z" fill="url(#hf-ice-s)" />
            <rect x="170" y="118" width="56" height="202" rx="5" fill="url(#hf-ice-f)" stroke="#FFFFFF" strokeOpacity="0.52" />
          </g>

          {/* 3. Upper center sky-blue block */}
          <g className={styles.prismFloat} style={{ '--f-dur': '5.4s', '--f-delay': '-1.8s' }}>
            <path d="M254 102L276 88H352L330 102H254Z" fill="#BAE6FD" />
            <path d="M330 102L352 88V200L330 214V102Z" fill="url(#hf-sky-s)" />
            <rect x="254" y="102" width="76" height="112" rx="5" fill="url(#hf-sky-f)" stroke="#E0F2FE" strokeOpacity="0.45" />
          </g>

          {/* 4. Lower center operational teal prism */}
          <g className={styles.prismFloat} style={{ '--f-dur': '4.9s', '--f-delay': '-2.5s' }}>
            <path d="M258 236L280 222H348L326 236H258Z" fill="#99F6E4" />
            <path d="M326 236L348 222V344L326 358V236Z" fill="url(#hf-teal-s)" />
            <rect x="258" y="236" width="68" height="122" rx="5" fill="url(#hf-teal-f)" stroke="#CCFBF1" strokeOpacity="0.42" />
          </g>

          {/* 5. Right cobalt S-pillar */}
          <g className={styles.prismFloat} style={{ '--f-dur': '5.2s', '--f-delay': '-3.1s' }}>
            <path d="M356 154L378 140H436L414 154H356Z" fill="#93C5FD" />
            <path d="M414 154L436 140V336L414 350V154Z" fill="url(#hf-sky-s)" />
            <rect x="356" y="154" width="58" height="196" rx="5" fill="url(#hf-sky-f)" stroke="#BAE6FD" strokeOpacity="0.48" />
          </g>

          {/* 6. Warm amber accent module */}
          <g className={styles.prismFloat} style={{ '--f-dur': '4.4s', '--f-delay': '-1.3s' }}>
            <path d="M442 208L458 198H494L478 208H442Z" fill="#FDE68A" />
            <path d="M478 208L494 198V296L478 306V208Z" fill="url(#hf-amber-s)" />
            <rect x="442" y="208" width="36" height="98" rx="4" fill="url(#hf-amber-f)" stroke="#FEF3C7" strokeOpacity="0.52" />
          </g>
        </g>

        {/* Grounded base horizontal tie-bar */}
        <path d="M168 354L190 340H434L412 354H168Z" fill="#81B3D8" fillOpacity="0.55" />
        <rect x="168" y="354" width="244" height="16" rx="4" fill="#1C588E" fillOpacity="0.9" stroke="#BAE6FD" strokeOpacity="0.32" />

        {/* Companion glowing sky-to-amber vector line + running pulse */}
        <path
          d="M74 394L496 150"
          stroke="url(#hf-cyan-trail)"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M74 394L496 150"
          pathLength="100"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          className={styles.trailRunner}
        />

        {/* Signature 3D-extruded ascending white wedge slash (LS logo homage) */}
        <g className={styles.slashFloat}>
          <path
            d="M58 381L434 139C449 129 468 140 468 157C468 166 463 174 455 178L67 390C60 393 52 385 58 381Z"
            fill="url(#hf-slash-edge)"
          />
          <path
            d="M54 374L430 131C445 121 464 132 464 149C464 158 459 166 451 170L63 383C56 386 48 378 54 374Z"
            fill="url(#hf-slash)"
          />
        </g>

        {/* Precision glowing system nodes */}
        <circle cx="130" cy="314" r="5" fill="#38BDF8" className={styles.nodeTwinkle} style={{ '--n-delay': '0s' }} />
        <circle cx="198" cy="111" r="4.5" fill="#FFFFFF" className={styles.nodeTwinkle} style={{ '--n-delay': '-0.7s' }} />
        <circle cx="386" cy="147" r="5" fill="#2DD4BF" className={styles.nodeTwinkle} style={{ '--n-delay': '-1.4s' }} />
        <circle cx="496" cy="150" r="5" fill="#FBBF24" className={styles.nodeTwinkle} style={{ '--n-delay': '-2.1s' }} />
        <circle cx="294" cy="95" r="4" fill="#818CF8" className={styles.nodeTwinkle} style={{ '--n-delay': '-2.7s' }} />
      </svg>
    </div>
  );
}
