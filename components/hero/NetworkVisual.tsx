"use client";

const nodes = [
  { x: 18, y: 22, r: 3.5 },
  { x: 42, y: 18, r: 2.5 },
  { x: 68, y: 28, r: 3 },
  { x: 86, y: 20, r: 2.2 },
  { x: 22, y: 48, r: 2.4 },
  { x: 48, y: 52, r: 4.2 },
  { x: 74, y: 46, r: 2.8 },
  { x: 30, y: 74, r: 2.6 },
  { x: 58, y: 78, r: 3.2 },
  { x: 82, y: 70, r: 2.4 },
];

const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [1, 5],
  [2, 6],
  [4, 5],
  [5, 6],
  [4, 7],
  [5, 8],
  [6, 9],
  [7, 8],
  [8, 9],
];

const labels = [
  { text: "CYBERSECURITY", x: "8%", y: "10%", hideOnSmall: false },
  { text: "AI / ML", x: "72%", y: "14%", hideOnSmall: false },
  { text: "NETWORK SECURITY", x: "6%", y: "88%", hideOnSmall: true },
  { text: "SECURE SYSTEMS", x: "62%", y: "90%", hideOnSmall: true },
];

export function NetworkVisual() {
  return (
    <div
      className="relative aspect-[4/5] w-full min-w-0 overflow-hidden rounded-[1.25rem] border border-line bg-surface sm:aspect-[5/6] sm:rounded-[1.5rem] lg:aspect-auto lg:min-h-[540px]"
      role="img"
      aria-label="Abstract network topology representing cybersecurity and AI systems"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 glow-spot" />

      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full float-slow"
        aria-hidden
      >
        {links.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="rgba(182,255,0,0.22)"
            strokeWidth="0.18"
          />
        ))}
        {nodes.map((node, i) => (
          <circle
            key={i}
            cx={node.x}
            cy={node.y}
            r={node.r * 0.22}
            fill={i === 5 ? "#B6FF00" : "rgba(243,244,241,0.75)"}
          />
        ))}
      </svg>

      {labels.map((label) => (
        <span
          key={label.text}
          className={`absolute max-w-[42%] truncate font-mono text-[8px] tracking-[0.14em] text-muted sm:max-w-none sm:text-[10px] sm:tracking-[0.18em] ${
            label.hideOnSmall ? "hidden sm:inline" : ""
          }`}
          style={{ left: label.x, top: label.y }}
          aria-hidden
        >
          {label.text}
        </span>
      ))}

      <div
        className="absolute top-4 right-4 text-right font-mono text-[8px] leading-4 tracking-[0.14em] text-muted-dim sm:top-5 sm:right-5 sm:text-[9px] sm:leading-5 sm:tracking-[0.16em]"
        aria-hidden
      >
        <p>STATUS: ONLINE</p>
        <p className="hidden sm:block">SECURITY_LAYER: ACTIVE</p>
      </div>
    </div>
  );
}
