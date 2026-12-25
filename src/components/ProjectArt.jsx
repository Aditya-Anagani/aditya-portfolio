// Bespoke interactive vector artwork for each independent project and coursework build.
// Replaces flat unicode symbols with layered, animated game-dev visual scenes.

export default function ProjectArt({ slug, className = "" }) {
  switch (slug) {
    case "unity-rpg":
      return (
        <svg viewBox="0 0 320 200" className={`project-art-svg art-unity ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="uGlow" cx="50%" cy="52%" r="48%">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="uShield" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e0f9ff" />
              <stop offset="55%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>
          <circle cx="160" cy="100" r="88" fill="url(#uGlow)" />
          {/* Isometric terrain rings */}
          <ellipse cx="160" cy="136" rx="112" ry="30" fill="none" stroke="#e0f9ff" strokeOpacity="0.22" strokeWidth="1.2" />
          <ellipse cx="160" cy="136" rx="74" ry="20" fill="none" stroke="#67e8f9" strokeOpacity="0.38" strokeWidth="1.4" strokeDasharray="6 6" className="art-spin-slow" />
          {/* Orbiting Cinemachine camera arc */}
          <g className="art-orbit">
            <ellipse cx="160" cy="102" rx="92" ry="44" transform="rotate(-14 160 102)" fill="none" stroke="#ffffff" strokeOpacity="0.32" strokeWidth="1.2" />
            <circle cx="248" cy="88" r="5" fill="#ff7a59" />
            <circle cx="248" cy="88" r="10" fill="none" stroke="#ff7a59" strokeOpacity="0.55" strokeWidth="1.2" />
          </g>
          {/* Lock-on targeting reticle */}
          <g className="art-reticle" transform="translate(160 96)">
            <path d="M-38 -26 v-12 h12 M26 -38 h12 v12 M38 26 v12 h-12 M-26 38 h-12 v-12" fill="none" stroke="#e0f9ff" strokeWidth="2.4" strokeLinecap="round" />
            <polygon points="0,-28 24,0 0,28 -24,0" fill="url(#uShield)" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.2" />
            <polygon points="0,-13 11,0 0,13 -11,0" fill="#06202c" opacity="0.55" />
            <circle cx="0" cy="0" r="3.5" fill="#ffffff" />
          </g>
          {/* Floating particles */}
          <circle cx="72" cy="54" r="3" fill="#e0f9ff" className="art-float-1" />
          <circle cx="256" cy="140" r="2.5" fill="#67e8f9" className="art-float-2" />
          <circle cx="102" cy="156" r="2" fill="#ffffff" className="art-float-1" />
        </svg>
      );

    case "unreal-action-rpg":
      return (
        <svg viewBox="0 0 320 200" className={`project-art-svg art-unreal ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="urGlow" cx="52%" cy="48%" r="48%">
              <stop offset="0%" stopColor="#ff7a59" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#0284c7" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0b213d" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="urBlade" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff7a59" />
              <stop offset="50%" stopColor="#ffe4da" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <circle cx="160" cy="100" r="90" fill="url(#urGlow)" />
          {/* Shockwave rings */}
          <circle cx="160" cy="100" r="66" fill="none" stroke="#ffcdb8" strokeOpacity="0.26" strokeWidth="1.2" className="art-pulse" />
          <circle cx="160" cy="100" r="46" fill="none" stroke="#22d3ee" strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="10 6" className="art-spin-reverse" />
          {/* Slash energy arcs */}
          <path d="M84 140 Q150 38 240 68" fill="none" stroke="url(#urBlade)" strokeWidth="4.5" strokeLinecap="round" className="art-slash" />
          <path d="M96 154 Q165 78 238 106" fill="none" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          {/* Stylized action crest */}
          <g transform="translate(160 100)" className="art-crest">
            <polygon points="0,-36 32,-18 32,18 0,36 -32,18 -32,-18" fill="rgba(7,23,42,0.52)" stroke="#ffe4da" strokeOpacity="0.6" strokeWidth="1.8" />
            <path d="M-12 -14 L12 14 M12 -14 L-12 14 M0 -20 L0 20 M-20 0 L20 0" stroke="#ffe4da" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          {/* Embers */}
          <circle cx="222" cy="52" r="3" fill="#ff9c82" className="art-float-1" />
          <circle cx="96" cy="64" r="2.5" fill="#67e8f9" className="art-float-2" />
          <circle cx="240" cy="142" r="2.5" fill="#ffd0bf" className="art-float-1" />
        </svg>
      );

    case "math-maze":
      return (
        <svg viewBox="0 0 320 200" className={`project-art-svg art-maze ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="mzGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#73f2d0" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="160" cy="100" r="88" fill="url(#mzGlow)" />
          {/* Isometric blueprint maze */}
          <g transform="translate(160 100)">
            <rect x="-86" y="-58" width="172" height="116" rx="12" fill="rgba(6,28,32,0.58)" stroke="#73f2d0" strokeOpacity="0.45" strokeWidth="1.5" />
            {/* Grid lines */}
            <g stroke="#73f2d0" strokeOpacity="0.16" strokeWidth="1">
              <line x1="-86" y1="-29" x2="86" y2="-29" />
              <line x1="-86" y1="0" x2="86" y2="0" />
              <line x1="-86" y1="29" x2="86" y2="29" />
              <line x1="-43" y1="-58" x2="-43" y2="58" />
              <line x1="0" y1="-58" x2="0" y2="58" />
              <line x1="43" y1="-58" x2="43" y2="58" />
            </g>
            {/* Maze wall blocks */}
            <rect x="-41" y="-52" width="14" height="50" rx="3" fill="#136f63" stroke="#73f2d0" strokeOpacity="0.45" strokeWidth="1" />
            <rect x="2" y="-22" width="14" height="74" rx="3" fill="#136f63" stroke="#73f2d0" strokeOpacity="0.45" strokeWidth="1" />
            <rect x="44" y="-52" width="14" height="54" rx="3" fill="#136f63" stroke="#73f2d0" strokeOpacity="0.45" strokeWidth="1" />
            {/* Animated shortest-path trace */}
            <path
              d="M-64 38 L-64 -40 L-16 -40 L-16 40 L28 40 L28 -40 L68 -40 L68 38"
              fill="none"
              stroke="#ff7a59"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="12 8"
              className="art-path-flow"
            />
            {/* Start & Goal nodes */}
            <circle cx="-64" cy="38" r="8" fill="#38ea93" stroke="#ffffff" strokeWidth="2" />
            <circle cx="68" cy="38" r="8" fill="#ff7a59" stroke="#ffffff" strokeWidth="2" />
          </g>
        </svg>
      );

    case "shooter-sam":
      return (
        <svg viewBox="0 0 320 200" className={`project-art-svg art-radar ${className}`} aria-hidden="true">
          <circle cx="160" cy="100" r="68" fill="rgba(7,23,42,0.45)" stroke="#67e8f9" strokeOpacity="0.35" strokeWidth="1.4" />
          <circle cx="160" cy="100" r="44" fill="none" stroke="#ff9c82" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="5 5" className="art-spin-slow" />
          <circle cx="160" cy="100" r="20" fill="none" stroke="#e0f9ff" strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="80" y1="100" x2="240" y2="100" stroke="#e0f9ff" strokeOpacity="0.3" strokeWidth="1" />
          <line x1="160" y1="22" x2="160" y2="178" stroke="#e0f9ff" strokeOpacity="0.3" strokeWidth="1" />
          {/* Radar sweep */}
          <path d="M160 100 L160 32 A68 68 0 0 1 224 76 Z" fill="#22d3ee" fillOpacity="0.22" className="art-radar-sweep" />
          <circle cx="160" cy="100" r="5" fill="#ff7a59" />
          <circle cx="204" cy="70" r="4" fill="#38ea93" className="art-pulse" />
          <circle cx="122" cy="126" r="3" fill="#ff9c82" className="art-float-1" />
        </svg>
      );

    case "obstacle-assault":
      return (
        <svg viewBox="0 0 320 200" className={`project-art-svg art-obstacle ${className}`} aria-hidden="true">
          {/* Course jump arc */}
          <path d="M62 124 Q112 52 160 92 Q208 44 254 88" fill="none" stroke="#ff7a59" strokeWidth="2.5" strokeDasharray="6 6" className="art-path-flow" />
          {/* Floating platforms */}
          <g className="art-float-1">
            <rect x="40" y="128" width="56" height="16" rx="5" fill="#0ea5e9" stroke="#e0f9ff" strokeOpacity="0.6" strokeWidth="1.2" />
            <rect x="40" y="138" width="56" height="6" rx="2" fill="#073b66" opacity="0.65" />
          </g>
          <g className="art-float-2">
            <rect x="128" y="96" width="64" height="18" rx="5" fill="#22d3ee" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />
            <rect x="128" y="107" width="64" height="7" rx="2" fill="#073b66" opacity="0.6" />
          </g>
          <g className="art-float-1">
            <rect x="224" y="88" width="56" height="16" rx="5" fill="#38ea93" stroke="#e0f9ff" strokeOpacity="0.6" strokeWidth="1.2" />
          </g>
          {/* Rotating hazard spinner */}
          <g transform="translate(160 150)">
            <g className="art-spin-slow">
              <rect x="-42" y="-5" width="84" height="10" rx="5" fill="#ff7a59" />
              <circle cx="0" cy="0" r="8" fill="#0b213d" stroke="#ffe4da" strokeWidth="2" />
            </g>
          </g>
          {/* Goal diamond */}
          <polygon points="252,58 262,70 252,82 242,70" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.4" className="art-float-2" />
        </svg>
      );

    case "dungeon-escape":
      return (
        <svg viewBox="0 0 320 200" className={`project-art-svg art-dungeon ${className}`} aria-hidden="true">
          <defs>
            <radialGradient id="dgLight" cx="50%" cy="62%" r="42%">
              <stop offset="0%" stopColor="#ff9c82" stopOpacity="0.55" />
              <stop offset="65%" stopColor="#0d9488" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#062024" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="160" cy="112" r="88" fill="url(#dgLight)" />
          {/* Vaulted stone archway */}
          <path d="M98 164 V88 A62 62 0 0 1 222 88 V164 Z" fill="rgba(6,28,32,0.72)" stroke="#73f2d0" strokeOpacity="0.5" strokeWidth="2" />
          <path d="M116 164 V92 A44 44 0 0 1 204 92 V164" fill="none" stroke="#ff9c82" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 5" />
          {/* Steps */}
          <rect x="108" y="156" width="104" height="10" rx="3" fill="#0f5a55" stroke="#73f2d0" strokeOpacity="0.35" strokeWidth="1" />
          {/* Floating relic key */}
          <g transform="translate(160 100)">
            <g className="art-float-1">
              <polygon points="0,-24 18,0 0,24 -18,0" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.6" />
              <polygon points="0,-10 7,0 0,10 -7,0" fill="#0b3a40" />
            </g>
          </g>
          {/* Twin torch glows */}
          <circle cx="80" cy="106" r="6" fill="#ff7a59" className="art-pulse" />
          <circle cx="240" cy="106" r="6" fill="#ff7a59" className="art-pulse" />
        </svg>
      );

    case "battle-blaster":
      return (
        <svg viewBox="0 0 320 200" className={`project-art-svg art-blaster ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="bbTank" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          {/* Twin energy rings */}
          <ellipse cx="160" cy="116" rx="108" ry="26" fill="none" stroke="#22d3ee" strokeOpacity="0.3" strokeWidth="1.4" />
          <circle cx="160" cy="96" r="56" fill="none" stroke="#ff7a59" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="8 6" className="art-spin-reverse" />
          {/* Stylized blaster turret */}
          <g transform="translate(160 106)">
            <g className="art-float-2">
              <rect x="-42" y="0" width="84" height="28" rx="8" fill="#0b213d" stroke="#67e8f9" strokeWidth="2" />
              <rect x="-24" y="-22" width="48" height="26" rx="7" fill="url(#bbTank)" stroke="#e0f9ff" strokeWidth="1.5" />
              <rect x="20" y="-15" width="44" height="10" rx="4" fill="#ff7a59" stroke="#ffffff" strokeWidth="1.2" />
              <circle cx="-24" cy="28" r="8" fill="#153f69" stroke="#67e8f9" strokeWidth="1.6" />
              <circle cx="0" cy="28" r="8" fill="#153f69" stroke="#67e8f9" strokeWidth="1.6" />
              <circle cx="24" cy="28" r="8" fill="#153f69" stroke="#67e8f9" strokeWidth="1.6" />
            </g>
          </g>
          {/* Plasma blast streak */}
          <g className="art-blast">
            <rect x="234" y="88" width="34" height="6" rx="3" fill="#ff7a59" />
            <circle cx="272" cy="91" r="5" fill="#fff2eb" />
          </g>
          <circle cx="72" cy="56" r="2.5" fill="#e0f9ff" className="art-float-1" />
          <circle cx="256" cy="48" r="3" fill="#22d3ee" className="art-float-2" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 320 200" className={`project-art-svg ${className}`} aria-hidden="true">
          <circle cx="160" cy="100" r="62" fill="none" stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="2" />
          <polygon points="160,48 206,100 160,152 114,100" fill="rgba(34,211,238,0.22)" stroke="#ffffff" strokeWidth="1.6" />
        </svg>
      );
  }
}
