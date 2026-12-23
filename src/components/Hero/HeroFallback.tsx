const NODES = [
  { label: "Frontend", x: 250, y: 60 },
  { label: "AI", x: 400, y: 140 },
  { label: "APIs", x: 420, y: 300 },
  { label: "Backend", x: 250, y: 380 },
  { label: "Database", x: 80, y: 300 },
  { label: "Cloud", x: 100, y: 140 },
];

export function HeroFallback() {
  const cx = 250;
  const cy = 220;

  return (
    <svg
      viewBox="0 0 500 440"
      className="h-full w-full max-w-md"
      role="img"
      aria-label="Diagram of a software system core connected to frontend, backend, database, AI, cloud, and API nodes"
    >
      {NODES.map((n) => (
        <line
          key={n.label}
          x1={cx}
          y1={cy}
          x2={n.x}
          y2={n.y}
          className="trace-line"
        />
      ))}
      <polygon
        points="250,150 320,220 250,290 180,220"
        fill="none"
        stroke="#7c7ff2"
        strokeWidth="1.5"
      />
      <circle cx={cx} cy={cy} r="6" fill="#7c7ff2" />
      {NODES.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="4" fill="#38bdf8" />
          <text
            x={n.x}
            y={n.y - 12}
            textAnchor="middle"
            className="font-mono"
            fontSize="11"
            fill="#8a90a2"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
