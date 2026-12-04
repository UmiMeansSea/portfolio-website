export function ClapperboardIcon({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      {/* Angled top clapper arm */}
      <g transform="rotate(-18 4 10)">
        <rect x="3" y="5" width="18" height="4" fill="#18181b" />
        <rect x="4" y="6" width="16" height="2" fill="#2b2b30" />
        {/* White diagonal pixel stripes on top arm */}
        <polygon points="6,6 9,6 8,8 5,8" fill="#f8fafc" />
        <polygon points="11,6 14,6 13,8 10,8" fill="#f8fafc" />
        <polygon points="16,6 19,6 18,8 15,8" fill="#f8fafc" />
      </g>

      {/* Main slate body */}
      <rect x="3" y="10" width="18" height="11" fill="#18181b" />
      <rect x="4" y="11" width="16" height="9" fill="#2d2d32" />

      {/* Top hinge / stripe bar of body */}
      <rect x="4" y="11" width="16" height="3" fill="#222226" />
      <polygon points="7,11 10,11 11,14 8,14" fill="#f8fafc" />
      <polygon points="12,11 15,11 16,14 13,14" fill="#f8fafc" />
      <polygon points="17,11 19,11 20,14 18,14" fill="#f8fafc" />

      {/* Hinge rivets */}
      <rect x="4" y="11" width="2" height="3" fill="#4b5563" />
      <rect x="4" y="11" width="1" height="1" fill="#9ca3af" />
      <rect x="4" y="13" width="1" height="1" fill="#9ca3af" />

      {/* Slate text lines */}
      <rect x="6" y="16" width="5" height="1" fill="#4b5563" />
      <rect x="13" y="16" width="5" height="1" fill="#4b5563" />
      <rect x="6" y="18" width="12" height="1" fill="#4b5563" />
    </svg>
  );
}
