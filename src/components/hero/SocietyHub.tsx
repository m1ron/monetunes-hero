// Hub diagram: six societies wired to the Monetunes mark, comets of royalties flying into the hub, a ring pulsing as each lands.
// Geometry, colours and timings come from the live SVG; the keyframes live in styles/society-hub.css.
import type { CSSProperties } from 'react'
import mark from '../../assets/hub/mark.webp'
import { HUB_NODES, type HubNode } from '../../data/societies'

const TRAIL_STEPS = 16 // stacked dashes that taper into a comet tail
const TRAIL = Array.from({ length: TRAIL_STEPS }, (_, i) => ({
  width: +(2.6 - i * 0.08).toFixed(2), // px
  length: Math.round(30 + (i * 310) / (TRAIL_STEPS - 1)), // of pathLength 1000
}))

const linePath = ({ line: [x1, y1, x2, y2] }: HubNode) => `M${x1},${y1} L${x2},${y2}`

// The live site's loops, played a little slower
const TIME_SCALE = 1.35

const timing = (node: HubNode) =>
  ({
    '--hub-duration': `${(node.duration * TIME_SCALE).toFixed(3)}s`,
    '--hub-delay': `${(node.delay * TIME_SCALE).toFixed(3)}s`,
    '--hub-flow': `society-flow-${node.travel}`,
    '--hub-land': `society-land-${node.travel}`,
  }) as CSSProperties

export function SocietyHub() {
  return (
    <svg
      viewBox="360 150 532 336"
      preserveAspectRatio="xMaxYMid meet"
      fill="none"
      role="img"
      aria-label="Monetunes collecting royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC, and 200+ collection societies worldwide"
      className="w-full h-auto block"
    >
      <defs>
        <linearGradient id="society-hub-rail" gradientUnits="userSpaceOnUse" x1="459" y1="0" x2="787" y2="0">
          <stop offset="0" stopColor="#f9f9f9" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#f9f9f9" stopOpacity="0.34" />
          <stop offset="1" stopColor="#f9f9f9" stopOpacity="0.14" />
        </linearGradient>
      </defs>

      <g stroke="url(#society-hub-rail)" strokeWidth="1.5" strokeLinecap="round">
        {HUB_NODES.map((node) => (
          <path key={node.name} d={linePath(node)} />
        ))}
      </g>

      <g className="stroke-brand-hub">
        {HUB_NODES.map((node) =>
          TRAIL.map(({ width, length }) => (
            <path
              key={`${node.name}-${length}`}
              d={linePath(node)}
              pathLength={1000}
              strokeOpacity={0.15}
              strokeWidth={width}
              strokeDasharray={`${length} 2000`}
              className="society-hub__flow"
              style={timing(node)}
            />
          )),
        )}
      </g>

      {HUB_NODES.map((node) => (
        <rect
          key={node.name}
          x="560"
          y="252"
          width="132"
          height="132"
          rx="12"
          strokeWidth="1.5"
          className="society-hub__land stroke-brand-hub"
          style={timing(node)}
        />
      ))}

      {HUB_NODES.map((node) => (
        <g key={node.name} transform={`translate(${node.x} ${node.y})`}>
          <circle
            r="48"
            fill="#f9f9f9"
            fillOpacity="0.04"
            stroke="rgb(249 249 249 / 0.18)"
            className="society-hub__node"
            style={timing(node)}
          />
          {node.logo ? (
            <image
              href={node.logo.src}
              x={-node.logo.size / 2}
              y={-node.logo.size / 2}
              width={node.logo.size}
              height={node.logo.size}
            />
          ) : (
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="23"
              fontWeight="700"
              letterSpacing="-0.5"
              className="fill-brand-hub tabular-nums"
            >
              200+
            </text>
          )}
        </g>
      ))}

      <g transform="translate(626 318)">
        <rect x="-66" y="-66" width="132" height="132" rx="12" className="fill-brand-hub" />
        <image href={mark} x="-33" y="-33" width="66" height="66" className="brightness-0 invert" />
      </g>
    </svg>
  )
}
