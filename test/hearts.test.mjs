import { test } from 'node:test'
import assert from 'node:assert/strict'
import { heartRects, HEART_W, HEART_H, layoutHearts, HEART_COLORS } from '../src/lib/hearts.js'

test('pixel hearts stay inside the 9x8 grid and are left/right symmetric', () => {
  for (const kind of ['filled', 'outline']) {
    const cells = new Set()
    for (const [x, y, w] of heartRects(kind)) {
      assert.ok(x >= 0 && y >= 0 && x + w <= HEART_W && y < HEART_H, `${kind} rect out of bounds`)
      for (let i = 0; i < w; i++) cells.add(`${x + i},${y}`)
    }
    for (const c of cells) {
      const [x, y] = c.split(',').map(Number)
      assert.ok(cells.has(`${HEART_W - 1 - x},${y}`), `${kind} not symmetric at ${c}`)
    }
  }
})

test('layout is deterministic, spread out, and uses integer pixel units', () => {
  const a = layoutHearts()
  const b = layoutHearts()
  assert.deepEqual(a, b)
  assert.ok(a.length >= 30 && a.length <= 56, `got ${a.length} hearts`)
  for (const h of a) {
    assert.ok(h.left >= 0 && h.left <= 100 && h.top >= 0 && h.top <= 100)
    assert.ok(Number.isInteger(h.unit) && h.unit >= 2 && h.unit <= 6)
    assert.ok(h.opacity > 0 && h.opacity <= 0.5)
    assert.ok(HEART_COLORS.includes(h.color))
    assert.ok(['filled', 'outline', 'shine'].includes(h.kind))
  }
  // Every quarter of the screen gets hearts ("everywhere", not clumped).
  for (const [lx, ly] of [[0, 0], [50, 0], [0, 50], [50, 50]]) {
    const n = a.filter((h) => h.left >= lx && h.left < lx + 50 && h.top >= ly && h.top < ly + 50).length
    assert.ok(n >= 5, `quadrant ${lx},${ly} has only ${n}`)
  }
  // Phones keep roughly half.
  const phone = a.filter((h) => !h.extra).length
  assert.ok(phone >= 15 && phone < a.length)
})
