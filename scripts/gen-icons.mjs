// Gera components/ui/icons.tsx (componentes nomeados, tree-shakeable) e components/ui/icons-compat.tsx
// a partir de lib/icon-data.ts. Uso: npm run icons:gen
import { writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

import { iconData } from "../lib/icon-data.ts"
import { iconComponentName } from "../lib/icon-shapes.ts"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const crlf = (s) => s.replace(/\r?\n/g, "\r\n")

const lines = [
  "// GERADO por scripts/gen-icons.mjs a partir de lib/icon-data.ts. Nao edite aqui.",
  'import { createIcon } from "./icon-base"',
  "",
]
for (const [name, def] of Object.entries(iconData)) {
  const shapes = def.slice(2)
  lines.push(`export const ${iconComponentName(name)} = /*#__PURE__*/ createIcon(${JSON.stringify(name)}, ${JSON.stringify(shapes)})`)
}
lines.push("")
writeFileSync(join(root, "components/ui/icons.tsx"), crlf(lines.join("\n")))

// Nomes alternativos (alias) usados por apps que nao coincidem com os nomes do catalogo.
const aliases = {
  Loader2Icon: "loader", LoaderCircleIcon: "loader", TriangleAlertIcon: "alert-triangle", CircleCheckIcon: "check-circle",
  CircleCheckBigIcon: "check-circle", CircleAlertIcon: "alert-circle", CircleXIcon: "x-circle", CircleHelpIcon: "help-circle",
  CirclePlusIcon: "plus-circle", CircleMinusIcon: "minus-circle", Trash2Icon: "trash", RefreshCwIcon: "refresh",
  RotateCwIcon: "refresh", RowsIcon: "split-horizontal", Rows2Icon: "split-horizontal", Columns2Icon: "split-vertical",
  ColumnsIcon: "split-vertical", OctagonXIcon: "x-octagon", SquareTerminalIcon: "terminal-square", MoreHorizontalIcon: "more-horizontal",
  EllipsisIcon: "more-horizontal", EllipsisVerticalIcon: "more-vertical", EditIcon: "pencil", PenIcon: "pencil", GripVerticalIcon: "grip",
  ShieldQuestionMarkIcon: "shield-question", SquareCheckIcon: "check-square", SearchCodeIcon: "search", BarChart3Icon: "bar-chart",
  ChartLineIcon: "line-chart", ChartPieIcon: "pie-chart", ChartColumnIcon: "bar-chart", HardDriveIcon: "hard-drive",
}
const own = new Set(Object.keys(iconData).map(iconComponentName))
const compat = [
  "// GERADO por scripts/gen-icons.mjs. Nomes alternativos (alias) dos icones do catalogo. Nao edite aqui.",
  "// @deprecated Camada de compatibilidade da 0.1.x/0.2.x: use os nomes de ./icons (ou <LoccalIcon name />). A remocao exige major.",
  'export * from "./icons"',
]
for (const [alias, ours] of Object.entries(aliases)) {
  if (own.has(alias)) continue
  if (!(ours in iconData)) throw new Error(`alias aponta para icone inexistente: ${alias} -> ${ours}`)
  compat.push(`export { ${iconComponentName(ours)} as ${alias} } from "./icons"`)
}
compat.push("")
writeFileSync(join(root, "components/ui/icons-compat.tsx"), crlf(compat.join("\n")))
console.log(`${Object.keys(iconData).length} icones, ${Object.keys(aliases).length} aliases`)
