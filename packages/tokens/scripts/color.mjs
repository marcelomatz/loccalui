// Utilitarios de cor sem dependencias: OKLCH -> sRGB, composicao com alfa e contraste WCAG 2.x.
export function parseColor(str) {
  const m = String(str).trim().match(/^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/)
  if (!m) throw new Error(`Cor nao suportada: ${str}`)
  const pct = (v) => (v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v))
  return { l: pct(m[1]), c: parseFloat(m[2]), h: parseFloat(m[3]), a: m[4] === undefined ? 1 : pct(m[4]) }
}

// Retorna sRGB linear sem clamp (para composicao), depois clamp.
export function toLinear({ l, c, h }) {
  const hr = (h * Math.PI) / 180
  const a = c * Math.cos(hr)
  const b = c * Math.sin(hr)
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ].map((v) => Math.min(1, Math.max(0, v)))
}

/** Compoe `fg` (com alfa) sobre `bg` opaco, em sRGB linear. */
export function composite(fg, bg) {
  const f = toLinear(fg)
  const b = toLinear(bg)
  return f.map((v, i) => v * fg.a + b[i] * (1 - fg.a))
}

export function luminance(lin) {
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
}

export function contrastRatio(fgStr, bgStr, underStr = bgStr) {
  const bg = parseColor(bgStr)
  const under = bg.a < 1 ? parseColor(underStr) : bg
  const bgLin = bg.a < 1 ? composite(bg, under) : toLinear(bg)
  const fg = parseColor(fgStr)
  const fgLin = fg.a < 1 ? composite(fg, { ...parseColor(underStr), a: 1 }) : toLinear(fg)
  const [hi, lo] = [luminance(fgLin), luminance(bgLin)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const enc = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
export function toHex(str) {
  const c = parseColor(str)
  const hex = toLinear(c).map((v) => Math.round(enc(v) * 255).toString(16).padStart(2, '0')).join('')
  const alpha = c.a < 1 ? Math.round(c.a * 255).toString(16).padStart(2, '0') : ''
  return `#${hex}${alpha}`
}
