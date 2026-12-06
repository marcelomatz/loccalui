// Icones de tipo de arquivo (linguagens, formatos e extensoes mais usadas). Vanilla e sem DOM:
// `fileIconFor` escolhe o icone pelo nome; `fileIconSvg` o desenha como um selo colorido de 16x16 com a sigla do tipo.
// As formas sao proprias da Loccal UI (selo + sigla), nao reproduzem logotipos de terceiros.

export type FileIconSpec = {
  /** Identificador estavel do tipo (ex.: "typescript", "image"). */
  id: string
  /** Sigla de 1 a 3 caracteres desenhada no selo. */
  label: string
  /** Cor do selo (hex). */
  color: string
  /** Cor da sigla (hex), escolhida pelo contraste com o selo. */
  ink: string
}

const DARK = "#1b1b1f"
const LIGHT = "#ffffff"

type Entry = readonly [label: string, color: string, ink?: string]

const BY_TYPE: Record<string, Entry> = {
  javascript: ["JS", "#f0db4f", DARK],
  typescript: ["TS", "#3178c6"],
  jsx: ["JX", "#f0db4f", DARK],
  tsx: ["TX", "#3178c6"],
  json: ["{}", "#d4a72c", DARK],
  html: ["<>", "#e34f26"],
  xml: ["<>", "#d9822b", DARK],
  svg: ["SV", "#e8912d", DARK],
  css: ["#", "#1572b6"],
  scss: ["S", "#cd6799"],
  less: ["L", "#2b4a7a"],
  vue: ["V", "#41b883", DARK],
  svelte: ["SV", "#ff3e00"],
  go: ["GO", "#00a7c4"],
  rust: ["RS", "#b7410e"],
  c: ["C", "#5560bf"],
  cpp: ["C+", "#00599c"],
  header: ["H", "#7c6fcf"],
  csharp: ["C#", "#8a3f96"],
  java: ["JV", "#d9730d"],
  kotlin: ["KT", "#7f52ff"],
  swift: ["SW", "#f05138"],
  dart: ["DT", "#0175c2"],
  php: ["PH", "#777bb3"],
  python: ["PY", "#3776ab"],
  ruby: ["RB", "#cc342d"],
  lua: ["LU", "#2c2d72"],
  perl: ["PL", "#39457e"],
  elixir: ["EX", "#6e4a7e"],
  haskell: ["HS", "#5e5086"],
  scala: ["SC", "#dc322f"],
  zig: ["ZG", "#f7a41d", DARK],
  r: ["R", "#276dc3"],
  shell: [">_", "#3d9a3a"],
  powershell: ["PS", "#2671be"],
  batch: [">_", "#5a6169"],
  sql: ["DB", "#e38c00", DARK],
  yaml: ["YM", "#c2353a"],
  toml: ["TM", "#9c4221"],
  config: ["CF", "#6b7280"],
  env: ["EN", "#6b7280"],
  markdown: ["MD", "#3b82a0"],
  text: ["TX", "#6b7280"],
  log: ["LG", "#6b7280"],
  docker: ["DK", "#2496ed"],
  make: ["MK", "#6d8086"],
  git: ["GT", "#e0432b"],
  diff: ["±", "#6b7280"],
  license: ["LI", "#6b7280"],
  lock: ["LK", "#7a6f5c"],
  csv: ["CS", "#2e9d6a"],
  database: ["DB", "#7b61a8"],
  pdf: ["PD", "#d63a35"],
  doc: ["DC", "#2b6cb0"],
  sheet: ["XL", "#1f8a4c"],
  slides: ["PP", "#d2562a"],
  image: ["IM", "#1f9e91"],
  video: ["VD", "#9c3fb0"],
  audio: ["AU", "#d6336c"],
  font: ["Aa", "#6b7280"],
  archive: ["ZP", "#8a6d52"],
  binary: ["01", "#4b5563"],
  executable: ["EX", "#4b5563"],
}

const EXT: Record<string, string> = {
  js: "javascript", mjs: "javascript", cjs: "javascript", jsx: "jsx", ts: "typescript", mts: "typescript", cts: "typescript", tsx: "tsx",
  json: "json", jsonc: "json", json5: "json", map: "json", webmanifest: "json", ipynb: "json",
  html: "html", htm: "html", xhtml: "html", xml: "xml", xsd: "xml", xsl: "xml", plist: "xml", csproj: "xml", xaml: "xml", rss: "xml", svg: "svg",
  css: "css", scss: "scss", sass: "scss", less: "less", vue: "vue", svelte: "svelte", astro: "html",
  go: "go", rs: "rust", c: "c", h: "header", hpp: "header", hh: "header", cpp: "cpp", cc: "cpp", cxx: "cpp", ino: "cpp", cs: "csharp",
  java: "java", kt: "kotlin", kts: "kotlin", swift: "swift", dart: "dart", php: "php", py: "python", pyw: "python", pyi: "python",
  rb: "ruby", rake: "ruby", lua: "lua", pl: "perl", pm: "perl", ex: "elixir", exs: "elixir", hs: "haskell", scala: "scala", sc: "scala",
  zig: "zig", r: "r",
  sh: "shell", bash: "shell", zsh: "shell", fish: "shell", ksh: "shell", ps1: "powershell", psm1: "powershell", psd1: "powershell", bat: "batch", cmd: "batch",
  sql: "sql", yaml: "yaml", yml: "yaml", toml: "toml", ini: "config", cfg: "config", conf: "config", properties: "config", editorconfig: "config", env: "env",
  md: "markdown", markdown: "markdown", mdx: "markdown", rst: "text", txt: "text", log: "log", diff: "diff", patch: "diff",
  mk: "make", mak: "make", lock: "lock", csv: "csv", tsv: "csv", db: "database", sqlite: "database", sqlite3: "database", parquet: "database",
  pdf: "pdf", doc: "doc", docx: "doc", odt: "doc", rtf: "doc", xls: "sheet", xlsx: "sheet", ods: "sheet", ppt: "slides", pptx: "slides", odp: "slides",
  png: "image", jpg: "image", jpeg: "image", gif: "image", webp: "image", bmp: "image", ico: "image", avif: "image", tif: "image", tiff: "image", heic: "image", icns: "image",
  mp4: "video", mkv: "video", mov: "video", avi: "video", webm: "video", m4v: "video",
  mp3: "audio", wav: "audio", flac: "audio", ogg: "audio", m4a: "audio", aac: "audio", opus: "audio",
  ttf: "font", otf: "font", woff: "font", woff2: "font", eot: "font",
  zip: "archive", tar: "archive", gz: "archive", tgz: "archive", bz2: "archive", xz: "archive", "7z": "archive", rar: "archive", zst: "archive", iso: "archive", jar: "archive", war: "archive",
  exe: "executable", msi: "executable", app: "executable", apk: "executable", bin: "binary", dll: "binary", so: "binary", dylib: "binary", o: "binary", obj: "binary", class: "binary", wasm: "binary", pyc: "binary",
}

const NAME: Record<string, string> = {
  dockerfile: "docker", ".dockerignore": "docker", "docker-compose.yml": "docker", "docker-compose.yaml": "docker", "compose.yaml": "docker", "compose.yml": "docker",
  makefile: "make", gnumakefile: "make", ".gitignore": "git", ".gitattributes": "git", ".gitmodules": "git", ".gitconfig": "git",
  license: "license", "license.md": "license", "license.txt": "license", copying: "license", notice: "license",
  "package-lock.json": "lock", "pnpm-lock.yaml": "lock", "yarn.lock": "lock", "go.sum": "lock", "cargo.lock": "lock", "poetry.lock": "lock", "composer.lock": "lock", gemfile: "ruby", rakefile: "ruby",
  "go.mod": "go", "go.work": "go", ".env": "env", ".npmrc": "config", ".editorconfig": "config", ".prettierrc": "json", ".eslintrc": "json",
  ".bashrc": "shell", ".zshrc": "shell", ".profile": "shell", readme: "markdown",
}

/** Tipo do arquivo pelo nome completo e depois pela extensao; undefined = sem icone especifico. */
export function fileTypeId(name: string): string | undefined {
  const base = name.replace(/\\/g, "/").split("/").pop()!.toLowerCase()
  if (NAME[base]) return NAME[base]
  if (base.startsWith(".env.")) return "env"
  const dot = base.lastIndexOf(".")
  if (dot <= 0) return undefined
  const ext = base.slice(dot + 1)
  if (base.endsWith(".d.ts")) return "typescript"
  return EXT[ext]
}

/** Especificacao do icone de um arquivo, ou undefined para o icone generico de arquivo. */
export function fileIconFor(name: string): FileIconSpec | undefined {
  const id = fileTypeId(name)
  if (!id) return undefined
  const e = BY_TYPE[id]
  if (!e) return undefined
  return { id, label: e[0], color: e[1], ink: e[2] ?? LIGHT }
}

/** Todos os tipos com icone (para galerias e testes). */
export const fileIconTypes: readonly string[] = Object.keys(BY_TYPE)

const escXml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!)

/** SVG do selo (string). `size` em px. */
export function fileIconSvg(spec: FileIconSpec, size = 16): string {
  const n = [...spec.label].length
  const fs = n === 1 ? 9.5 : n === 2 ? 7 : 5.5
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true" focusable="false" data-file-type="${spec.id}">` +
    `<rect x="0.75" y="0.75" width="14.5" height="14.5" rx="3.25" fill="${spec.color}"/>` +
    `<text x="8" y="${(8 + fs * 0.36).toFixed(2)}" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="${fs}" font-weight="700" fill="${spec.ink}">${escXml(spec.label)}</text>` +
    `</svg>`
  )
}
