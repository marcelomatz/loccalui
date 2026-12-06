// Testes da biblioteca de icones. Rodar com: node --test lib/icons.test.ts
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

import { iconCategories, iconData, iconEntries, iconNames, isIconName } from "./icon-data.ts"
import { iconComponentName, iconToSvg, parseShape } from "./icon-shapes.ts"

// Numero de argumentos por comando de caminho SVG.
const ARGS: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 }

function validatePath(d: string) {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g) ?? []
  assert.equal(tokens.join("").length > 0, true, `caminho vazio: ${d}`)
  // nada fora da gramatica (espacos, virgulas e sinais ja tratados pelo regex)
  assert.equal(d.replace(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)|[\s,]/g, ""), "", `caracteres invalidos em: ${d}`)
  assert.match(tokens[0] ?? "", /^M$/, `caminho deve iniciar com M: ${d}`)
  let i = 0
  while (i < tokens.length) {
    const cmd = tokens[i++]
    assert.match(cmd ?? "", /^[a-zA-Z]$/, `esperava comando em "${d}" perto de "${cmd}"`)
    const n = ARGS[(cmd ?? "").toUpperCase()]
    assert.notEqual(n, undefined, `comando desconhecido ${cmd} em ${d}`)
    if (n === 0) continue
    let count = 0
    while (i < tokens.length && !/^[a-zA-Z]$/.test(tokens[i])) {
      count++
      i++
    }
    assert.ok(count > 0 && count % n === 0, `comando ${cmd} com ${count} argumentos (multiplo de ${n}) em "${d}"`)
    if ((cmd ?? "").toUpperCase() === "A") {
      // flags de arco sao 0 ou 1
      const nums = tokens.slice(i - count, i).map(Number)
      for (let k = 0; k < nums.length; k += 7) {
        assert.ok([0, 1].includes(nums[k + 3]) && [0, 1].includes(nums[k + 4]), `flags de arco invalidas em "${d}"`)
      }
    }
  }
}

test("icones: nomes unicos, kebab-case e categoria valida", () => {
  const source = readFileSync(new URL("./icon-data.ts", import.meta.url), "utf8")
  const declared = [...source.matchAll(/^ {2}"([\w-]+)": \[/gm)].map((m) => m[1])
  assert.equal(new Set(declared).size, declared.length, "nome de icone duplicado no fonte")
  assert.deepEqual(declared.sort(), [...iconNames].sort())
  for (const { name, category, tags } of iconEntries()) {
    assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/, `nome fora do padrao: ${name}`)
    assert.ok((iconCategories as readonly string[]).includes(category), `categoria invalida em ${name}`)
    assert.ok(tags.trim().length > 0, `${name} sem tags de busca`)
  }
  assert.ok(iconNames.length >= 200, `catalogo pequeno: ${iconNames.length}`)
})

test("icones: componentes com nomes unicos", () => {
  const comps = iconNames.map(iconComponentName)
  assert.equal(new Set(comps).size, comps.length)
  assert.equal(iconComponentName("git-branch"), "GitBranchIcon")
})

test("icones: todas as formas sao validas e cabem na grade 24x24", () => {
  for (const { name, shapes } of iconEntries()) {
    assert.ok(shapes.length > 0, `${name} sem formas`)
    for (const shape of shapes) {
      const { tag, attrs } = parseShape(shape)
      if (tag === "path") validatePath(String(attrs.d))
      if (tag === "circle") {
        const { cx, cy, r } = attrs as Record<string, number>
        assert.ok(r > 0 && cx - r >= 0 && cx + r <= 24 && cy - r >= 0 && cy + r <= 24, `${name}: circulo fora da grade (${shape})`)
      }
      if (tag === "rect") {
        const { x, y, width, height } = attrs as Record<string, number>
        assert.ok(width > 0 && height > 0 && x >= 0 && y >= 0 && x + width <= 24 && y + height <= 24, `${name}: retangulo fora da grade (${shape})`)
      }
      if (tag === "line") {
        for (const v of Object.values(attrs as Record<string, number>)) assert.ok(v >= 0 && v <= 24, `${name}: linha fora da grade`)
      }
    }
  }
})

test("icones: caminhos absolutos ficam dentro da grade", () => {
  for (const { name, shapes } of iconEntries()) {
    for (const shape of shapes) {
      if (!shape.startsWith("M")) continue
      // Primeiro ponto (M absoluto) deve estar na grade.
      const m = /^M\s*(-?[\d.]+)[\s,]*(-?[\d.]+)/.exec(shape)
      assert.ok(m, `${name}: M sem coordenadas`)
      assert.ok(+m[1] >= 0 && +m[1] <= 24 && +m[2] >= 0 && +m[2] <= 24, `${name}: inicio fora da grade (${shape})`)
    }
  }
})

test("icones: SVG gerado e bem formado e usa currentColor", () => {
  const svg = iconToSvg(iconData["terminal"].slice(2), { size: 16 })
  assert.match(svg, /^<svg [^>]*viewBox="0 0 24 24"/)
  assert.match(svg, /stroke="currentColor"/)
  assert.match(svg, /width="16" height="16"/)
  assert.ok(svg.endsWith("</svg>"))
  for (const { name, shapes } of iconEntries()) {
    const s = iconToSvg(shapes)
    const open = (s.match(/<(path|circle|rect|line) /g) ?? []).length
    const closed = (s.match(/\/>/g) ?? []).length
    assert.equal(open, closed, `${name}: tags desbalanceadas`)
    assert.equal(open, shapes.length)
  }
})

test("icones: parseShape rejeita formas invalidas", () => {
  assert.throws(() => parseShape("c 1 2"))
  assert.throws(() => parseShape("x 1 2 3"))
  assert.throws(() => parseShape("r 1 2 a 4"))
  assert.equal(isIconName("terminal"), true)
  assert.equal(isIconName("toString"), false)
})

test("icones: components/ui/icons.tsx esta sincronizado com o catalogo", () => {
  const generated = readFileSync(new URL("../components/ui/icons.tsx", import.meta.url), "utf8")
  for (const name of iconNames) {
    assert.ok(generated.includes(`export const ${iconComponentName(name)} =`), `rode npm run icons:gen: falta ${name}`)
  }
  const exported = [...generated.matchAll(/^export const (\w+Icon) =/gm)].length
  assert.equal(exported, iconNames.length, "icons.tsx tem icones a mais ou a menos; rode npm run icons:gen")
})

test("icones: aliases apontam para icones existentes", () => {
  const compat = readFileSync(new URL("../components/ui/icons-compat.tsx", import.meta.url), "utf8")
  const generated = readFileSync(new URL("../components/ui/icons.tsx", import.meta.url), "utf8")
  for (const m of compat.matchAll(/export \{ (\w+) as (\w+) \}/g)) {
    assert.ok(generated.includes(`export const ${m[1]} =`), `alias ${m[2]} -> ${m[1]} inexistente`)
  }
})
