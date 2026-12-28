export default function SmileArc({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 260"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="arcStroke" x1="60" y1="30" x2="460" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-ink)" />
          <stop offset="0.5" stopColor="var(--color-steel)" />
          <stop offset="1" stopColor="var(--color-silver)" />
        </linearGradient>
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M20 40C20 150 130 230 260 230C390 230 500 150 500 40"
        stroke="var(--color-line)"
        strokeWidth="1"
        opacity="0.7"
        className="smile-arc-path"
      />
      <path
        d="M60 30C60 130 150 200 260 200C370 200 460 130 460 30"
        stroke="url(#arcStroke)"
        strokeWidth="2"
        strokeDasharray="3 7"
        strokeLinecap="round"
        filter="url(#softGlow)"
        className="anim-fade-in anim-delay-2"
      />
      {Array.from({ length: 14 }).map((_, i) => {
        const t = i / 13;
        const angle = Math.PI * (0.08 + t * 0.84);
        const cx = 260 - Math.cos(angle) * 210;
        const cy = 30 + Math.sin(angle) * 175;
        const isAccent = i === 3 || i === 10;
        return (
          <g key={i}>
            <rect
              x={cx - 9}
              y={cy - 13}
              width={18}
              height={26}
              rx={8}
              fill={isAccent ? "var(--color-silver)" : "#ffffff"}
              stroke={isAccent ? "var(--color-steel)" : "var(--color-line)"}
              strokeWidth="1.4"
              className="smile-tooth"
              style={{ animationDelay: `${0.35 + i * 0.05}s` }}
            />
          </g>
        );
      })}
    </svg>
  );
}
