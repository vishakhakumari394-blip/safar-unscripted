export function BackpackerAvatar3D({ className = 'h-14 w-14' }) {
  return (
    <svg
      viewBox="0 0 80 96"
      className={`drop-shadow-[0_10px_12px_rgba(20,14,36,0.6)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="claySkin" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F5E6D3" />
          <stop offset="65%" stopColor="#E6C29F" />
          <stop offset="100%" stopColor="#B88E68" />
        </radialGradient>
        <linearGradient id="clayPack" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#E11D74" />
        </linearGradient>
        <linearGradient id="clayJacket" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#140E24" />
        </linearGradient>
        <linearGradient id="clayCap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E11D74" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Ground Shadow */}
      <ellipse cx="38" cy="90" rx="18" ry="4.5" fill="rgba(20, 14, 36, 0.55)" />

      {/* 3D Rucksack */}
      <rect x="13" y="34" width="22" height="32" rx="9" fill="url(#clayPack)" />
      <rect x="15" y="38" width="14" height="8" rx="4" fill="#FFFBF2" fillOpacity="0.35" />
      <rect x="14" y="52" width="18" height="4" rx="2" fill="#140E24" fillOpacity="0.45" />

      {/* Legs & Boots */}
      <rect x="29" y="64" width="8" height="20" rx="4" fill="#1F1736" />
      <rect x="41" y="64" width="8" height="20" rx="4" fill="#140E24" />
      <rect x="27" y="80" width="13" height="7" rx="3.5" fill="#F59E0B" />
      <rect x="40" y="80" width="13" height="7" rx="3.5" fill="#FACC15" />

      {/* Jacket Torso */}
      <rect x="25" y="36" width="28" height="32" rx="12" fill="url(#clayJacket)" />
      <path d="M39 38 V66" stroke="#FFFBF2" strokeOpacity="0.45" strokeWidth="1.5" />

      {/* Trekking Pole */}
      <line x1="60" y1="38" x2="64" y2="89" stroke="#FFFBF2" strokeWidth="3" strokeLinecap="round" />
      <rect x="57.5" y="35" width="5" height="7" rx="2" fill="#E11D74" />
      <circle cx="63.5" cy="83" r="3" fill="#FACC15" />

      {/* Arm */}
      <path
        d="M49 44 Q58 46 59 52"
        stroke="url(#clayJacket)"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="60" cy="52" r="4.2" fill="url(#claySkin)" />

      {/* Head */}
      <circle cx="40" cy="24" r="13.5" fill="url(#claySkin)" />
      <circle cx="44" cy="24" r="1.8" fill="#140E24" />
      <circle cx="49" cy="24" r="1.8" fill="#140E24" />
      <path
        d="M43 29 Q46.5 32 50 29"
        stroke="#140E24"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Cap */}
      <path d="M26 21 C26 11, 53 10, 54 20 Z" fill="url(#clayCap)" />
      <path d="M39 19 L59 20.5 C60 22, 56 23.5, 39 22 Z" fill="#F59E0B" />
    </svg>
  );
}

export function SafarBuddySVG({ mood = 'happy' }) {
  return (
    <svg
      viewBox="0 0 88 88"
      className="h-14 w-14 drop-shadow-[0_10px_14px_rgba(20, 14, 36, 0.45)] sm:h-16 sm:w-16"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="buddyBase" cx="30%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#1F1736" />
          <stop offset="65%" stopColor="#140E24" />
          <stop offset="100%" stopColor="#140E24" />
        </radialGradient>
        <radialGradient id="buddyFace" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFBF2" />
          <stop offset="70%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
        <linearGradient id="buddyBeanie" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="60%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <circle cx="44" cy="44" r="40" fill="url(#buddyBase)" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="2.5" />
      <rect x="24" y="54" width="40" height="24" rx="12" fill="#140E24" fillOpacity="0.55" />
      <path d="M32 56 L30 74" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
      <path d="M56 56 L58 74" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="44" cy="41" r="18" fill="url(#buddyFace)" />
      <path d="M25 36 C25 18, 63 18, 63 36 Z" fill="url(#buddyBeanie)" />
      <circle cx="44" cy="18" r="5" fill="#FFFBF2" />
      <circle cx="38" cy="42" r="2.2" fill="#140E24" />
      <circle cx="50" cy="42" r="2.2" fill="#140E24" />
      <path
        d={mood === 'wink' ? 'M38 50 Q44 54 50 49' : 'M38 49 Q44 54 50 49'}
        stroke="#F59E0B"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
