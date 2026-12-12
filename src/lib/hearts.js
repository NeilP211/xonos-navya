// Pixel-heart wallpaper data for Xonos-Navya. Pure functions so it can be
// unit tested; HeartField.jsx renders it.

export const HEART_W = 9
export const HEART_H = 8

const FILLED = [
  '.XX...XX.',
  'XXXX.XXXX',
  'XXXXXXXXX',
  'XXXXXXXXX',
  '.XXXXXXX.',
  '..XXXXX..',
  '...XXX...',
  '....X....',
]

const OUTLINE = [
  '.XX...XX.',
  'X..X.X..X',
  'X...X...X',
  'X.......X',
  '.X.....X.',
  '..X...X..',
  '...X.X...',
  '....X....',
]

// Small light glint on the top-left lobe of bigger filled hearts.
export const SHINE_RECTS = [
  [1, 1, 2],
  [1, 2, 1],
]

// Pink ramp from the theme: accent, dim, light, dark.
export const HEART_COLORS = ['#ff69b4', '#d65a9a', '#ffc4e2', '#a83a74']
export const SHINE_COLOR = '#ffc4e2'

// Turn a pattern into [x, y, width] runs so each row is a few rects.
function toRects(rows) {
  const out = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      if (row[x] !== 'X') {
        x++
        continue
      }
      let w = 0
      while (row[x + w] === 'X') w++
      out.push([x, y, w])
      x += w
    }
  })
  return out
}

const RECTS = { filled: toRects(FILLED), outline: toRects(OUTLINE) }

export function heartRects(kind) {
  return kind === 'outline' ? RECTS.outline : RECTS.filled
}

function mulberry32(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function pickColor(r) {
  if (r < 0.4) return HEART_COLORS[0]
  if (r < 0.65) return HEART_COLORS[1]
  if (r < 0.85) return HEART_COLORS[2]
  return HEART_COLORS[3]
}

const round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d

// One heart per cell of a jittered grid, with a few cells left empty, so the
// hearts cover the whole screen without clumping. Same seed, same layout.
export function layoutHearts({ cols = 7, rows = 8, seed = 1129 } = {}) {
  const rand = mulberry32(seed)
  const hearts = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (rand() < 0.2) continue
      const unit = 2 + Math.floor(rand() ** 1.7 * 5) // 2..6 px per heart pixel, mostly small
      const color = pickColor(rand())
      const shape = rand()
      const kind = shape < 0.3 ? 'outline' : unit >= 4 && color !== SHINE_COLOR ? 'shine' : 'filled'
      const base = 0.22 + rand() * 0.26
      hearts.push({
        left: round(((c + 0.1 + rand() * 0.8) / cols) * 100),
        top: round(((r + 0.1 + rand() * 0.8) / rows) * 100),
        unit,
        color,
        kind,
        opacity: round(unit >= 5 ? base * 0.75 : base),
        float: round(7 + rand() * 6, 1), // seconds per drift
        rise: Math.round(6 + rand() * 10), // px of drift
        delay: round(-rand() * 12, 1), // negative so they start out of sync
        beat: rand() < 0.3 ? round(2.6 + rand() * 1.8, 1) : 0, // seconds per heartbeat cycle
        extra: hearts.length % 2 === 1, // hidden on phones
      })
    }
  }
  return hearts
}
