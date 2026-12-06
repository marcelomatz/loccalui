// Contrato da camada vanilla (aditivo): contract/wc.json lista, por componente, os elementos, partes, atributos e eventos.
// Fonte: STATIC_SPECS (core) + metadados dos controles. O contrato do React (contract/api.json) nao e tocado.
// Uso: node scripts/wc-contract.mjs [update|check]
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))
const FILE = path.join(here, "../contract/wc.json")
const { STATIC_SPECS, elementTag } = await import(pathToFileURL(path.join(here, "../../core/src/index.ts")).href)
const { WC_COMPONENTS, WC_FILE } = await import("./wc-exports.mjs")

const SINCE = "0.3.0"
const ATTRS = {
  badge: ["variant"], card: ["size"], label: ["for"], separator: ["orientation", "decorative"], spinner: ["locale", "labels"],
  progress: ["value", "max"], alert: ["variant"], avatar: ["size"], "input-group": ["orientation"], "button-group": ["orientation"],
  "connection-status": ["variant"], "scroll-area": ["orientation"],
  input: ["type", "name", "placeholder", "disabled", "readonly", "required", "invalid", "value"],
  textarea: ["name", "placeholder", "disabled", "readonly", "required", "invalid", "value", "rows"],
  slider: ["min", "max", "step", "value", "name", "disabled", "invalid"],
  switch: ["checked", "disabled", "required", "name", "value", "size"], checkbox: ["checked", "disabled", "required", "name", "value"],
  toggle: ["pressed", "variant", "size", "disabled"],
}
const EVENTS = { switch: ["loccal-checked-change"], checkbox: ["loccal-checked-change"], toggle: ["loccal-pressed-change"] }
const TOGGLES = ["switch", "checkbox", "toggle"]
const DISCLOSURE = {
  accordion: { elements: ["loccal-accordion", "loccal-accordion-item", "loccal-accordion-trigger", "loccal-accordion-content"], attributes: ["type", "collapsible", "value", "disabled"], events: ["loccal-open-change"] },
  "radio-group": { elements: ["loccal-radio-group", "loccal-radio-group-item"], attributes: ["value", "disabled", "orientation"], events: ["loccal-value-change"] },
  "toggle-group": { elements: ["loccal-toggle-group", "loccal-toggle-group-item"], attributes: ["type", "value", "disabled", "orientation"], events: ["loccal-value-change"] },
  collapsible: { elements: ["loccal-collapsible", "loccal-collapsible-trigger", "loccal-collapsible-content"], attributes: ["open", "disabled"], events: ["loccal-open-change"] },
}

export function buildWcContract() {
  const components = {}
  for (const slug of WC_COMPONENTS) {
    const spec = STATIC_SPECS[slug]
    if (DISCLOSURE[slug]) {
      components[slug] = { since: SINCE, module: `@loccal/ui/wc/${slug}`, file: WC_FILE[slug] ?? slug, ...DISCLOSURE[slug] }
      continue
    }
    if (!spec && !TOGGLES.includes(slug)) continue // os 6 primeiros tem contrato proprio na documentacao
    components[slug] = {
      since: SINCE,
      module: `@loccal/ui/wc/${slug}`,
      file: WC_FILE[slug] ?? slug,
      elements: [elementTag(slug), ...Object.keys(spec?.parts ?? {}).map((p) => elementTag(slug, p))],
      attributes: ATTRS[slug] ?? [],
      ...(spec?.variants ? { variants: [...spec.variants] } : {}),
      ...(spec?.sizes ? { sizes: [...spec.sizes] } : {}),
      events: EVENTS[slug] ?? [],
    }
  }
  return { package: "@loccal/ui", layer: "wc", components }
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const json = JSON.stringify(buildWcContract(), null, 2) + "\n"
  if (process.argv[2] === "check") {
    const cur = fs.existsSync(FILE) ? fs.readFileSync(FILE, "utf8").replace(/\r\n/g, "\n") : ""
    if (cur !== json) (console.error("contract/wc.json desatualizado: rode `node scripts/wc-contract.mjs update`."), process.exit(1))
    console.log("contrato wc ok")
  } else {
    fs.writeFileSync(FILE, json.replace(/\n/g, "\r\n"))
    console.log("contract/wc.json atualizado")
  }
}
