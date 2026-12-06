// Gera as cascas dos componentes estaticos (onda 1) a partir de STATIC_SPECS (core).
// Saidas: react/src/static-parts.tsx, vue/src/static-parts.ts, svelte/src/<Nome>.svelte, angular/src/static.ts e os blocos
// entre marcadores "@generated-static" dos index.ts. Uso: node tools/gen-static.mjs (rodar a partir de packages/).
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))
const pk = (...p) => path.join(here, "..", ...p)
const { STATIC_SPECS, componentName, elementTag } = await import(pathToFileURL(pk("core/src/static.ts")).href)

const HAND_ROOTS = new Set(["input", "textarea", "slider"])
const HAND_PARTS = new Set(["avatar.image", "progress.indicator"])
const roots = Object.keys(STATIC_SPECS).filter((s) => !HAND_ROOTS.has(s))
const parts = []
for (const slug of Object.keys(STATIC_SPECS)) for (const part of Object.keys(STATIC_SPECS[slug].parts ?? {})) if (!HAND_PARTS.has(`${slug}.${part}`)) parts.push([slug, part])

const write = (file, text) => fs.writeFileSync(pk(file), text.replace(/\r?\n/g, "\n"))
const BANNER = "GERADO por packages/tools/gen-static.mjs a partir de STATIC_SPECS. Nao edite a mao."

// React
write("react/src/static-parts.tsx", `// ${BANNER}\nimport { part, root } from "./static.tsx"\n\n${roots.map((s) => `export const ${componentName(s)} = root("${s}")`).join("\n")}\n${parts.map(([s, p]) => `export const ${componentName(s, p)} = part("${s}", "${p}")`).join("\n")}\n`)
// Vue
write("vue/src/static-parts.ts", `// ${BANNER}\nimport { part, root } from "./static.ts"\n\n${roots.map((s) => `export const ${componentName(s)} = root("${s}", "Loccal${componentName(s)}")`).join("\n")}\n${parts.map(([s, p]) => `export const ${componentName(s, p)} = part("${s}", "${p}", "Loccal${componentName(s, p)}")`).join("\n")}\n`)
// Svelte
for (const s of roots) write(`svelte/src/${componentName(s)}.svelte`, `<!-- ${BANNER} -->\n<script lang="ts">\n  import StaticRoot from "./StaticRoot.svelte"\n  import type { StaticProps } from "./types.ts"\n\n  let props: StaticProps = $props()\n</script>\n\n<StaticRoot slug="${s}" {...props} />\n`)
for (const [s, p] of parts) write(`svelte/src/${componentName(s, p)}.svelte`, `<!-- ${BANNER} -->\n<script lang="ts">\n  import StaticPart from "./StaticPart.svelte"\n  import type { StaticProps } from "./types.ts"\n\n  let { children, ...rest }: Pick<StaticProps, "children"> & { [k: string]: unknown } = $props()\n</script>\n\n<StaticPart slug="${s}" part="${p}" {children} {...rest} />\n`)

// Angular
const union = (arr) => arr.map((v) => `"${v}"`).join(" | ")
const entries = [...roots.map((s) => [s, undefined]), ...parts]
let ng = `// ${BANNER}\nimport { ChangeDetectionStrategy, Component, ElementRef, Input, ViewEncapsulation, inject } from "@angular/core"\nimport "@loccal/ui/wc/static"\nimport { setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"\n`
for (const [s, p] of entries) {
  const spec = STATIC_SPECS[s]
  const cls = `Loccal${componentName(s, p)}Component`
  const inputs = []
  const host = []
  if (s === "stepper" && p === "item") (inputs.push(`  @Input() state?: "complete" | "current" | "upcoming"`), host.push(`"[attr.state]": "state ?? null"`))
  if (!p) {
    if (spec.variants) (inputs.push(`  @Input() variant?: ${union(spec.variants)}`), host.push(`"[attr.variant]": "variant ?? null"`))
    if (spec.sizes) (inputs.push(`  @Input() size?: ${union(spec.sizes)}`), host.push(`"[attr.size]": "size ?? null"`))
    if (["separator", "button-group", "input-group"].includes(s)) (inputs.push(`  @Input() orientation?: "horizontal" | "vertical"`), host.push(`"[attr.orientation]": "orientation ?? null"`))
    if (s === "separator") (inputs.push(`  @Input() decorative = true`), host.push(`"[attr.decorative]": "decorative ? null : 'false'"`))
    if (s === "progress") (inputs.push(`  @Input() value?: number | null`, `  @Input() max?: number`), host.push(`"[attr.value]": "value ?? null"`, `"[attr.max]": "max ?? null"`))
    if (s === "spinner") (inputs.push(`  @Input() locale?: LoccalLocale`, `  @Input() set labels(v: LoccalLabels | undefined) {\n    setProp(this.ref, "labels", v)\n  }`), host.push(`"[attr.locale]": "locale ?? null"`))
  }
  ng += `\n@Component({\n  selector: "${elementTag(s, p)}",\n  standalone: true,\n  template: "<ng-content />",\n  encapsulation: ViewEncapsulation.None,\n  changeDetection: ChangeDetectionStrategy.OnPush,\n  host: {${host.length ? "\n    " + host.join(",\n    ") + ",\n  " : ""}},\n})\nexport class ${cls} {\n  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)\n${inputs.join("\n")}\n}\n`
}
ng += `\n/** Todos os componentes estaticos (onda 1). */\nexport const LOCCAL_STATIC_COMPONENTS = [\n${entries.map(([s, p]) => `  Loccal${componentName(s, p)}Component,`).join("\n")}\n] as const\n`
write("angular/src/static.ts", ng)

// index.ts: blocos entre marcadores
const patch = (file, block) => {
  const f = pk(file)
  let t = fs.readFileSync(f, "utf8")
  const crlf = t.includes("\r\n")
  t = t.replace(/\r\n/g, "\n")
  const re = /\/\/ @generated-static:begin\n[\s\S]*?\/\/ @generated-static:end\n?/
  const out = `// @generated-static:begin\n${block}\n// @generated-static:end\n`
  t = re.test(t) ? t.replace(re, out) : t.replace(/\n*$/, "\n") + out
  fs.writeFileSync(f, crlf ? t.replace(/\n/g, "\r\n") : t)
}
const all = [...roots.map((s) => componentName(s)), ...parts.map(([s, p]) => componentName(s, p))]
patch("react/src/index.ts", `${all.map((n) => `export { ${n} } from "./static-parts.tsx"`).join("\n")}\nexport { type StaticProps } from "./static.tsx"`)
patch("vue/src/index.ts", all.map((n) => `export { ${n} } from "./static-parts.ts"`).join("\n"))
patch("svelte/src/index.ts", all.map((n) => `export { default as ${n} } from "./${n}.svelte"`).join("\n"))
patch("angular/src/index.ts", `${entries.map(([s, p]) => `export { Loccal${componentName(s, p)}Component } from "./static.ts"`).join("\n")}\nexport { LOCCAL_STATIC_COMPONENTS } from "./static.ts"`)
console.log(`gerado: ${roots.length} raizes, ${parts.length} partes`)
