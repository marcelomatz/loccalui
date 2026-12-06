import fs from 'node:fs'
import path from 'node:path'
import { contrastRatio } from './color.mjs'
import { resolvedThemes, root } from './lib.mjs'

export const spec = JSON.parse(fs.readFileSync(path.join(root, 'src/contrast.json'), 'utf8'))

/** Minimos por tema: HC exige AAA (7) em texto; demais exigem AA (4.5). UI: 3 em todos. */
export const minFor = (theme, kind) => (kind === 'ui' ? 3 : theme.startsWith('hc-') ? 7 : 4.5)

export function checkContrast() {
  const { themes } = resolvedThemes()
  const out = []
  for (const [theme, vals] of Object.entries(themes)) {
    for (const p of spec.pairs) {
      const fgKey = `color.${p.fg}`
      const bgKey = `color.${p.bg}`
      // cores com alfa (bordas) compoem sobre o fundo do par
      const r = contrastRatio(vals[fgKey], vals[bgKey], vals[bgKey])
      const min = minFor(theme, p.kind)
      out.push({ theme, fg: p.fg, bg: p.bg, kind: p.kind, ratio: r, min, pass: r >= min })
    }
  }
  return out
}

export const key = (r) => `${r.theme}:${r.fg}/${r.bg}`

export function contrastMarkdown(results) {
  const isEx = (r) => spec.exceptions.items.some((e) => new RegExp(e.match).test(key(r)))
  const fails = results.filter((r) => !r.pass)
  let md = `# Contraste dos tokens\n\nGerado por \`npm run tokens:build\`. Texto: AA 4.5:1 (alto contraste: AAA 7:1). Componentes de interface e foco: 3:1.\n\n`
  md += `Total: ${results.length} verificacoes, ${results.length - fails.length} aprovadas, ${fails.length} abaixo do minimo (${fails.filter(isEx).length} com excecao documentada).\n\n`
  if (fails.length) {
    md += `## Abaixo do minimo\n\n| Tema | Par | Razao | Minimo | Excecao |\n|---|---|---|---|---|\n`
    for (const r of fails) md += `| ${r.theme} | ${r.fg} / ${r.bg} | ${r.ratio.toFixed(2)} | ${r.min} | ${isEx(r) ? 'sim' : 'NAO'} |\n`
    md += '\n'
  }
  const themes = [...new Set(results.map((r) => r.theme))]
  md += `## Matriz\n\n| Par | ${themes.join(' | ')} |\n|---|${themes.map(() => '---').join('|')}|\n`
  for (const p of spec.pairs) {
    md += `| ${p.fg} / ${p.bg} | ${themes.map((t) => { const r = results.find((x) => x.theme === t && x.fg === p.fg && x.bg === p.bg); return r.ratio.toFixed(1) + (r.pass ? '' : '*') }).join(' | ')} |\n`
  }
  md += '\n`*` abaixo do minimo do tema.\n\n## Excecoes documentadas\n\n'
  for (const e of spec.exceptions.items) md += `- \`${e.match}\`: ${e.reason} Plano: ${e.remediation}\n`
  return md
}
