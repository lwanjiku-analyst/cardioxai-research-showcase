// Cumulative share of historical cases captured per scored decile (CardioXAI validation results).
const captured = [0, 44.28, 66.43, 79.95, 88.3, 93.26, 96.24, 98.02, 99.02, 99.65, 100]

const W = 400
const H = 260
const pad = 32

function x(i: number) {
  return pad + (i / 10) * (W - pad * 2)
}
function y(v: number) {
  return H - pad - (v / 100) * (H - pad * 2)
}

export function GainsCurve() {
  const points = captured.map((v, i) => `${x(i)},${y(v)}`).join(' ')

  return (
    <figure className="rounded-2xl border border-navy-foreground/10 bg-navy-foreground/[0.03] p-6 backdrop-blur">
      <figcaption className="mb-4 flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-navy-foreground">CardioXAI cumulative gains</span>
        <span className="text-xs text-navy-foreground/60">Validation data</span>
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label="Line chart: the top 10% of the scored population captured 44.28% of cases, the top 30% captured 79.95%, and 100% is reached at the full population."
      >
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line
              x1={pad}
              x2={W - pad}
              y1={y(v)}
              y2={y(v)}
              stroke="currentColor"
              className="text-navy-foreground/10"
            />
            <text x={pad - 6} y={y(v) + 4} textAnchor="end" className="fill-navy-foreground/50 text-[10px]">
              {v}
            </text>
          </g>
        ))}
        <line
          x1={x(0)}
          y1={y(0)}
          x2={x(10)}
          y2={y(100)}
          strokeDasharray="4 4"
          stroke="currentColor"
          className="text-navy-foreground/30"
        />
        <polyline
          points={points}
          fill="none"
          stroke="var(--teal-soft)"
          strokeWidth={3}
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          className="draw-line"
        />
        <circle cx={x(3)} cy={y(79.95)} r={5} fill="var(--teal-soft)" />
        <text x={x(3) + 10} y={y(79.95) + 18} className="fill-navy-foreground text-[11px] font-medium">
          Top 30% → 79.95% of cases
        </text>
        <text x={W / 2} y={H - 6} textAnchor="middle" className="fill-navy-foreground/50 text-[10px]">
          Share of scored population (deciles)
        </text>
      </svg>
      <p className="mt-3 text-xs leading-relaxed text-navy-foreground/60">
        Retrospective research result on CDC BRFSS 2022 survey data. Not a clinical tool.
      </p>
    </figure>
  )
}
