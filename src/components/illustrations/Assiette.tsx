/**
 * Illustration de la page cantine : une soupe fumante sur une nappe vichy,
 * entre une fourchette et une cuillère. Mêmes aplats que le panorama du site.
 */
export default function Assiette({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 340 210" role="img" aria-label="Une assiette de soupe fumante sur une nappe à carreaux">
      <defs>
        <pattern id="vichy" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#FFF8E7" />
          <rect width="12" height="24" fill="#E2643F" opacity="0.22" />
          <rect width="24" height="12" fill="#E2643F" opacity="0.22" />
        </pattern>
      </defs>
      {/* nappe */}
      <path d="M0 120 Q170 98 340 120 L340 210 L0 210 Z" fill="url(#vichy)" />
      {/* vapeur */}
      <g fill="none" stroke="#B9CAD8" strokeWidth="5" strokeLinecap="round">
        <path d="M140 78 q-10 -14 0 -28 q10 -14 0 -28" />
        <path d="M170 70 q-10 -14 0 -28 q10 -14 0 -28" />
        <path d="M200 78 q-10 -14 0 -28 q10 -14 0 -28" />
      </g>
      {/* fourchette */}
      <g fill="#2A6496">
        <rect x="52" y="112" width="8" height="80" rx="4" />
        <rect x="44" y="96" width="24" height="24" rx="6" />
        <rect x="44" y="80" width="5" height="22" rx="2.5" />
        <rect x="53.5" y="80" width="5" height="22" rx="2.5" />
        <rect x="63" y="80" width="5" height="22" rx="2.5" />
      </g>
      {/* cuillère */}
      <g fill="#2A6496">
        <ellipse cx="288" cy="100" rx="14" ry="20" />
        <rect x="284" y="112" width="8" height="80" rx="4" />
      </g>
      {/* assiette */}
      <ellipse cx="170" cy="150" rx="92" ry="34" fill="#FFFFFF" stroke="#B9CAD8" strokeWidth="3" />
      <ellipse cx="170" cy="146" rx="64" ry="21" fill="#DCE9F2" />
      {/* bol de soupe */}
      <path d="M108 116 Q110 168 170 170 Q230 168 232 116 Z" fill="#FFFFFF" stroke="#B9CAD8" strokeWidth="3" />
      <ellipse cx="170" cy="116" rx="62" ry="15" fill="#F5C451" stroke="#B9CAD8" strokeWidth="3" />
      {/* garniture : croûtons et persil */}
      <rect x="150" y="110" width="9" height="9" rx="2" fill="#E2643F" transform="rotate(12 154 114)" />
      <rect x="180" y="113" width="9" height="9" rx="2" fill="#E2643F" transform="rotate(-10 184 117)" />
      <circle cx="168" cy="118" r="3" fill="#4F8A3C" />
      <circle cx="196" cy="111" r="2.5" fill="#4F8A3C" />
      <circle cx="140" cy="117" r="2.5" fill="#4F8A3C" />
      {/* frise du bol */}
      <path d="M118 140 Q170 156 222 140" fill="none" stroke="#E2643F" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
