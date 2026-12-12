import { HEART_W, HEART_H, SHINE_RECTS, SHINE_COLOR, heartRects, layoutHearts } from '../lib/hearts'

const HEARTS = layoutHearts()

function PixelHeart({ kind, color, unit }) {
  return (
    <svg
      width={unit * HEART_W}
      height={unit * HEART_H}
      viewBox={`0 0 ${HEART_W} ${HEART_H}`}
      shapeRendering="crispEdges"
    >
      {heartRects(kind).map(([x, y, w]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} fill={color} />
      ))}
      {kind === 'shine' &&
        SHINE_RECTS.map(([x, y, w]) => (
          <rect key={`s${x}-${y}`} x={x} y={y} width={w} height={1} fill={SHINE_COLOR} />
        ))}
    </svg>
  )
}

// Fixed pixel-heart wallpaper behind the whole page.
export default function HeartField() {
  return (
    <div className="heartfield" aria-hidden="true">
      {HEARTS.map((h, i) => (
        <span
          key={i}
          className={`hf${h.beat ? ' beat' : ''}${h.extra ? ' hf-extra' : ''}`}
          style={{
            left: `${h.left}%`,
            top: `${h.top}%`,
            opacity: h.opacity,
            '--float': `${h.float}s`,
            '--rise': `${h.rise}px`,
            '--delay': `${h.delay}s`,
            '--beat': `${h.beat}s`,
          }}
        >
          <PixelHeart kind={h.kind} color={h.color} unit={h.unit} />
        </span>
      ))}
    </div>
  )
}
