interface TivatLogoProps {
  className?: string;
  color?: string;
}

/**
 * Geometric SVG reconstruction modeled closely on the chamfered "Tivat"
 * wordmark and parallel coastal wave emblem from the illustrated tourist map.
 */
export function TivatLogo({
  className = 'h-8 sm:h-9 w-auto',
  color = '#165B73',
}: TivatLogoProps) {
  return (
    <svg
      viewBox="0 0 560 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Tivat"
      className={className}
    >
      {/* T — left edge slanted inward, straight right edge */}
      <path
        d="M7 33 L112 33 L112 56 L76 56 L76 115 L51 115 L51 56 L15 56 Z"
        fill={color}
      />

      {/* i — bold dot and vertical stem */}
      <rect x="118" y="33" width="24" height="22" fill={color} />
      <rect x="118" y="63" width="24" height="52" fill={color} />

      {/* v — sliced left arm & taller chamfered right arm with clean base gap */}
      <path d="M149 62 L176 66 L190 115 L169 115 Z" fill={color} />
      <path d="M213 62 L241 55 L220 115 L200 115 Z" fill={color} />

      {/* a — bold geometric bowl aligned flush at y=63 matching original Tivat wordmark */}
      <path
        d="M249 63 L293 63 C312 63 321 72 321 87 L321 115 L298 115 L298 109 C290 114 277 116 264 115 C249 113 243 105 244 96 C245 87 258 83 278 83 L298 83 L298 81 C298 78 292 77 280 77 L248 77 Z M265 98 C265 102 271 104 280 104 C290 104 297 100 298 94 L298 92 L279 92 C270 92 265 94 265 98 Z"
        fill={color}
      />

      {/* t — solid vertical stem with chamfered right bar */}
      <path
        d="M336 33 L361 33 L361 63 L381 63 L387 80 L361 80 L361 115 L336 115 L336 80 L326 80 L326 63 L336 63 Z"
        fill={color}
      />

      {/* Thin vertical hairline divider */}
      <rect x="421" y="33" width="2.5" height="82" fill={color} />

      {/* Parallel flowing coastal wave emblem */}
      <g
        stroke={color}
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Outer left contour rising to top */}
        <path d="M505 12 L488 42 C484 49 485 57 489 65 L498 83 C501 90 496 97 487 96 C479 95 471 89 462 84" />
        {/* Inner right contour rising slightly lower */}
        <path d="M532 28 L512 49 C508 55 508 62 510 70 L511 90 C511 98 504 103 494 100 C485 98 477 92 468 87" />
        {/* Sweeping bottom sea line flowing horizontally right */}
        <path d="M446 93 C458 93 468 100 478 108 C484 113 490 114 500 114 L548 114" />
      </g>
    </svg>
  );
}
