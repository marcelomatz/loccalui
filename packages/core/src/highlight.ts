// Realce de sintaxe vanilla: sem dependencias e sem DOM. Um tokenizador de uma passada por linguagem, pensado para
// visualizar arquivos (nao e um parser). Cobre as linguagens mais usadas e cai em texto simples nas demais.

export type TokenType =
  | "comment"
  | "string"
  | "number"
  | "keyword"
  | "type"
  | "function"
  | "constant"
  | "operator"
  | "punctuation"
  | "tag"
  | "attr"
  | "property"
  | "variable"
  | "meta"
  | "heading"
  | "inserted"
  | "deleted"
  | "plain"

export type Token = { type: TokenType; text: string }

type Rule = readonly [TokenType, RegExp]

export type LanguageId =
  | "javascript" | "typescript" | "jsx" | "tsx" | "json" | "html" | "xml" | "css" | "scss" | "less"
  | "go" | "rust" | "c" | "cpp" | "csharp" | "java" | "kotlin" | "swift" | "dart" | "php" | "python"
  | "ruby" | "lua" | "shell" | "powershell" | "batch" | "sql" | "yaml" | "toml" | "ini" | "markdown"
  | "dockerfile" | "makefile" | "diff" | "zig" | "scala" | "r" | "perl" | "elixir" | "haskell" | "plaintext"

const words = (s: string) => new Set(s.split(/\s+/).filter(Boolean))
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&")
const sticky = (re: RegExp) => new RegExp(re.source, re.flags.includes("y") ? re.flags : re.flags + "y")

type Def = {
  line?: string[]
  block?: [string, string][]
  strings?: string[]
  /** Strings sem escapes (crase do Go): terminam no primeiro delimitador. */
  rawStrings?: string[]
  /** Aspas triplas e semelhantes, testadas antes das strings simples. */
  multiline?: string[]
  keywords?: Set<string>
  types?: Set<string>
  constants?: Set<string>
  /** Identificadores PascalCase viram tipos. */
  pascalTypes?: boolean
  /** Prefixos de variavel: $ (shell/php), @ (ruby/decoradores). */
  varPrefix?: string
  caseInsensitive?: boolean
  /** Barras como regex literal (js). */
  regex?: boolean
  /** `@decorador`, `#diretiva`: marcados como meta. */
  meta?: RegExp
  operators?: RegExp
}

const NUMBER = /(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(?:\d[\d_]*\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)[a-zA-Z]{0,3}\b/
const OPERATOR = /[+\-*/%=<>!&|^~?:]+/
const PUNCT = /[{}()[\];,.]/

function compile(def: Def): { rules: Rule[]; classify: (id: string, next: string) => TokenType } {
  const rules: Rule[] = []
  const flag = def.caseInsensitive ? "i" : ""
  for (const b of def.block ?? []) rules.push(["comment", sticky(new RegExp(`${esc(b[0])}[\\s\\S]*?(?:${esc(b[1])}|$)`))])
  for (const l of def.line ?? []) rules.push(["comment", sticky(new RegExp(`${esc(l)}.*`))])
  for (const q of def.multiline ?? []) rules.push(["string", sticky(new RegExp(`${esc(q)}[\\s\\S]*?(?:${esc(q)}|$)`))])
  for (const q of def.strings ?? []) {
    const multi = q === "`"
    rules.push(["string", sticky(new RegExp(`${esc(q)}(?:\\\\[\\s\\S]|[^\\\\${multi ? "" : "\\n"}${esc(q)}])*(?:${esc(q)}|$)`))])
  }
  for (const q of def.rawStrings ?? []) rules.push(["string", sticky(new RegExp(`${esc(q)}[^${esc(q)}]*(?:${esc(q)}|$)`))])
  if (def.regex) rules.push(["string", sticky(/\/(?![/*])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n[])+\/[dgimsuvy]*/)])
  if (def.meta) rules.push(["meta", sticky(def.meta)])
  rules.push(["number", sticky(NUMBER)])
  if (def.varPrefix) rules.push(["variable", sticky(new RegExp(`[${esc(def.varPrefix)}][A-Za-z_][\\w]*|\\$\\{[^}\\n]*\\}`))])
  rules.push(["plain", sticky(/[A-Za-z_À-￿][\wÀ-￿]*/)])
  rules.push(["operator", sticky(def.operators ?? OPERATOR)])
  rules.push(["punctuation", sticky(PUNCT)])
  const norm = (s: string) => (flag ? s.toLowerCase() : s)
  const classify = (id: string, next: string): TokenType => {
    const k = norm(id)
    if (def.keywords?.has(k)) return "keyword"
    if (def.constants?.has(k)) return "constant"
    if (def.types?.has(k)) return "type"
    if (next === "(") return "function"
    if (def.pascalTypes && /^[A-Z][A-Za-z0-9_]*[a-z]/.test(id)) return "type"
    return "plain"
  }
  return { rules, classify }
}

const JS_KW = "as async await break case catch class const continue debugger default delete do else enum export extends finally for from function get if implements import in instanceof interface let new of package private protected public readonly return set static super switch this throw try type typeof var void while with yield declare namespace abstract satisfies keyof infer is override"
const JS_CONST = "true false null undefined NaN Infinity"
const JS_TYPES = "string number boolean any unknown never object symbol bigint Array Promise Map Set Record Partial Readonly Date Error RegExp"

const DEFS: Partial<Record<LanguageId, Def>> = {
  javascript: { line: ["//"], block: [["/*", "*/"]], strings: ['"', "'", "`"], regex: true, keywords: words(JS_KW), constants: words(JS_CONST), pascalTypes: true, meta: /@[A-Za-z_]\w*/ },
  go: { line: ["//"], block: [["/*", "*/"]], strings: ['"', "'"], rawStrings: ["`"], keywords: words("break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var"), constants: words("true false nil iota"), types: words("string int int8 int16 int32 int64 uint uint8 uint16 uint32 uint64 uintptr float32 float64 complex64 complex128 bool byte rune error any comparable") },
  rust: { line: ["//"], block: [["/*", "*/"]], strings: ['"', "'"], keywords: words("as async await break const continue crate dyn else enum extern fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait type unsafe use where while"), constants: words("true false None Some Ok Err"), types: words("i8 i16 i32 i64 i128 isize u8 u16 u32 u64 u128 usize f32 f64 bool char str String Vec Option Result Box Rc Arc"), pascalTypes: true, meta: /#!?\[[^\]\n]*\]/, operators: /[+\-*/%=<>!&|^~?:]+/ },
  c: { line: ["//"], block: [["/*", "*/"]], strings: ['"', "'"], keywords: words("auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while"), constants: words("true false NULL"), types: words("void char short int long float double signed unsigned size_t bool uint8_t uint16_t uint32_t uint64_t int8_t int16_t int32_t int64_t FILE"), meta: /#\s*[a-z]+(?:[ \t]*<[^>\n]*>)?/ },
  cpp: { line: ["//"], block: [["/*", "*/"]], strings: ['"', "'"], keywords: words("alignas alignof and asm auto break case catch class concept const consteval constexpr constinit const_cast continue co_await co_return co_yield decltype default delete do dynamic_cast else enum explicit export extern for friend goto if inline mutable namespace new noexcept not operator or private protected public register reinterpret_cast requires return sizeof static static_assert static_cast struct switch template this throw try typedef typeid typename union using virtual volatile while override final"), constants: words("true false nullptr NULL"), types: words("void char short int long float double signed unsigned bool size_t wchar_t string vector map set unique_ptr shared_ptr optional"), meta: /#\s*[a-z]+(?:[ \t]*<[^>\n]*>)?/ },
  csharp: { line: ["//"], block: [["/*", "*/"]], strings: ['"', "'"], keywords: words("abstract as async await base break case catch checked class const continue default delegate do else enum event explicit extern finally fixed for foreach goto if implicit in interface internal is lock namespace new operator out override params private protected public readonly ref return sealed sizeof stackalloc static struct switch this throw try typeof unchecked unsafe using virtual volatile while var record get set init yield where"), constants: words("true false null"), types: words("bool byte char decimal double float int long object sbyte short string uint ulong ushort void dynamic"), pascalTypes: true, meta: /#\s*[a-z]+/ },
  java: { line: ["//"], block: [["/*", "*/"]], strings: ['"', "'"], keywords: words("abstract assert break case catch class const continue default do else enum extends final finally for goto if implements import instanceof interface native new package private protected public return static strictfp super switch synchronized this throw throws transient try var volatile while record sealed permits"), constants: words("true false null"), types: words("boolean byte char double float int long short void String Object Integer List Map Set"), pascalTypes: true, meta: /@[A-Za-z_]\w*/ },
  kotlin: { line: ["//"], block: [["/*", "*/"]], strings: ['"', "'"], multiline: ['"""'], keywords: words("abstract annotation as break by catch class companion const constructor continue crossinline data delegate do else enum expect external final finally for fun get if import in infix init inline inner interface internal is lateinit noinline object open operator out override package private protected public reified return sealed set super suspend tailrec this throw try typealias val var vararg when where while"), constants: words("true false null"), types: words("Int Long Short Byte Float Double Boolean Char String Unit Any Nothing List Map Set Array"), pascalTypes: true, meta: /@[A-Za-z_]\w*/ },
  swift: { line: ["//"], block: [["/*", "*/"]], strings: ['"'], multiline: ['"""'], keywords: words("actor as associatedtype async await break case catch class continue default defer deinit do else enum extension fallthrough fileprivate for func guard if import in init inout internal is let nil open operator override private protocol public repeat rethrows return self Self static struct subscript super switch throw throws try typealias var where while"), constants: words("true false nil"), types: words("Int Double Float Bool String Character Array Dictionary Set Optional Any AnyObject Void"), pascalTypes: true, meta: /[@#][A-Za-z_]\w*/ },
  dart: { line: ["//"], block: [["/*", "*/"]], strings: ['"', "'"], keywords: words("abstract as assert async await break case catch class const continue covariant default deferred do dynamic else enum export extends extension external factory final finally for Function get hide if implements import in interface is late library mixin new on operator part required rethrow return set show static super switch sync this throw try typedef var void while with yield"), constants: words("true false null"), types: words("int double num bool String List Map Set Future Stream Object dynamic void"), pascalTypes: true, meta: /@[A-Za-z_]\w*/ },
  php: { line: ["//", "#"], block: [["/*", "*/"]], strings: ['"', "'"], varPrefix: "$", caseInsensitive: true, keywords: words("abstract and as break callable case catch class clone const continue declare default do echo else elseif empty enddeclare endfor endforeach endif endswitch endwhile enum extends final finally fn for foreach function global goto if implements include include_once instanceof insteadof interface isset list match namespace new or print private protected public readonly require require_once return static switch throw trait try unset use var while xor yield"), constants: words("true false null"), types: words("int float string bool array object mixed void never iterable callable self parent"), meta: /<\?php|<\?=|\?>/ },
  python: { line: ["#"], strings: ['"', "'"], multiline: ['"""', "'''"], keywords: words("and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case"), constants: words("True False None self cls"), types: words("int float str bool list dict set tuple bytes object type complex range"), pascalTypes: true, meta: /@[A-Za-z_][\w.]*/ },
  ruby: { line: ["#"], block: [["=begin", "=end"]], strings: ['"', "'", "`"], keywords: words("alias and begin break case class def defined? do else elsif end ensure for if in module next not or redo rescue retry return self super then undef unless until when while yield require require_relative include extend attr_accessor attr_reader attr_writer private protected public"), constants: words("true false nil"), pascalTypes: true, varPrefix: "@$" },
  lua: { line: ["--"], block: [["--[[", "]]"]], strings: ['"', "'"], multiline: ["[[", "[=["], keywords: words("and break do else elseif end for function goto if in local not or repeat return then until while"), constants: words("true false nil self") },
  shell: { line: ["#"], strings: ['"', "'", "`"], varPrefix: "$", keywords: words("if then else elif fi for while until do done case esac in function select time return exit break continue export local readonly declare unset source alias set shift trap eval exec cd echo printf read test"), constants: words("true false"), operators: /[|&;<>=!]+/ },
  powershell: { line: ["#"], block: [["<#", "#>"]], strings: ['"', "'"], varPrefix: "$", caseInsensitive: true, keywords: words("begin break catch class continue data do dynamicparam else elseif end enum exit filter finally for foreach from function if in param process return switch throw trap try until using var while workflow"), constants: words("true false null"), operators: /[|&;<>=!+\-*/%]+/ },
  batch: { line: ["rem ", "::"], strings: ['"'], caseInsensitive: true, keywords: words("echo set if else for in do goto call exit not exist defined errorlevel pause start setlocal endlocal shift cd mkdir rmdir copy move del type cls"), varPrefix: "%" },
  sql: { line: ["--"], block: [["/*", "*/"]], strings: ["'", '"'], caseInsensitive: true, keywords: words("add all alter and as asc between by case check column commit constraint create cross database default delete desc distinct drop else end exists foreign from full group having if in index inner insert into is join key left like limit not null offset on or order outer primary references replace right rollback select set table then top union unique update values view when where with returning begin transaction"), constants: words("true false null"), types: words("int integer bigint smallint varchar char text boolean date datetime timestamp numeric decimal float real json uuid serial") },
  zig: { line: ["//"], strings: ['"', "'"], keywords: words("align allowzero and anyframe anytype asm async await break callconv catch comptime const continue defer else enum errdefer error export extern fn for if inline linksection noalias nosuspend opaque or orelse packed pub resume return struct suspend switch test threadlocal try union unreachable usingnamespace var volatile while"), constants: words("true false null undefined"), types: words("u8 u16 u32 u64 i8 i16 i32 i64 usize isize f32 f64 bool void type anyerror"), meta: /@[A-Za-z_]\w*/ },
  scala: { line: ["//"], block: [["/*", "*/"]], strings: ['"', "'"], multiline: ['"""'], keywords: words("abstract case catch class def do else extends final finally for forSome if implicit import lazy match new object override package private protected return sealed super this throw trait try type val var while with yield given using enum then"), constants: words("true false null"), pascalTypes: true, meta: /@[A-Za-z_]\w*/ },
  r: { line: ["#"], strings: ['"', "'"], keywords: words("if else repeat while function for next break in library require return"), constants: words("TRUE FALSE NULL NA NA_integer_ NA_real_ NA_character_ Inf NaN") },
  perl: { line: ["#"], strings: ['"', "'"], varPrefix: "$@%", keywords: words("my our local use no package sub if elsif else unless while until for foreach last next redo return die warn print say require do eval and or not"), },
  elixir: { line: ["#"], strings: ['"', "'"], multiline: ['"""'], keywords: words("def defp defmodule defmacro defstruct defprotocol defimpl do end fn if else unless case cond when with for in import require alias use quote unquote raise rescue try catch after receive send spawn and or not"), constants: words("true false nil"), pascalTypes: true, meta: /@[a-z_]\w*/ },
  haskell: { line: ["--"], block: [["{-", "-}"]], strings: ['"', "'"], keywords: words("case class data default deriving do else family forall foreign if import in infix infixl infixr instance let module newtype of qualified then type where"), constants: words("True False Nothing Just Left Right"), pascalTypes: true },
}

/** TS/JSX/TSX compartilham a definicao do JS. */
DEFS.typescript = DEFS.javascript
DEFS.jsx = DEFS.javascript
DEFS.tsx = DEFS.javascript

const ALIASES: Record<string, LanguageId> = {
  js: "javascript", mjs: "javascript", cjs: "javascript", ts: "typescript", mts: "typescript", cts: "typescript",
  jsx: "jsx", tsx: "tsx", json: "json", jsonc: "json", json5: "json", webmanifest: "json", map: "json", ipynb: "json",
  html: "html", htm: "html", xhtml: "html", vue: "html", svelte: "html", astro: "html", xml: "xml", svg: "xml", xsd: "xml", xsl: "xml",
  plist: "xml", csproj: "xml", props: "xml", targets: "xml", rss: "xml", atom: "xml", xaml: "xml",
  css: "css", scss: "scss", sass: "scss", less: "less", go: "go", rs: "rust", c: "c", h: "c", cpp: "cpp", cc: "cpp", cxx: "cpp",
  hpp: "cpp", hh: "cpp", hxx: "cpp", ino: "cpp", cs: "csharp", java: "java", kt: "kotlin", kts: "kotlin", swift: "swift", dart: "dart",
  php: "php", py: "python", pyw: "python", pyi: "python", rb: "ruby", rake: "ruby", gemspec: "ruby", lua: "lua", sh: "shell", bash: "shell",
  zsh: "shell", fish: "shell", ksh: "shell", ps1: "powershell", psm1: "powershell", psd1: "powershell", bat: "batch", cmd: "batch",
  sql: "sql", yaml: "yaml", yml: "yaml", toml: "toml", ini: "ini", cfg: "ini", conf: "ini", properties: "ini", env: "ini", editorconfig: "ini",
  md: "markdown", markdown: "markdown", mdx: "markdown", dockerfile: "dockerfile", mk: "makefile", mak: "makefile",
  diff: "diff", patch: "diff", zig: "zig", scala: "scala", sc: "scala", r: "r", pl: "perl", pm: "perl", ex: "elixir", exs: "elixir", hs: "haskell",
  txt: "plaintext", log: "plaintext", csv: "plaintext", tsv: "plaintext",
}

const BY_NAME: Record<string, LanguageId> = {
  dockerfile: "dockerfile", makefile: "makefile", gnumakefile: "makefile", ".bashrc": "shell", ".zshrc": "shell", ".profile": "shell",
  ".gitignore": "ini", ".gitattributes": "ini", ".gitconfig": "ini", ".npmrc": "ini", ".env": "ini", "cargo.lock": "toml", "go.mod": "go", "go.work": "go",
  gemfile: "ruby", rakefile: "ruby", "tsconfig.json": "json", "package.json": "json", ".eslintrc": "json", ".prettierrc": "json",
}

/** Linguagem de um arquivo pelo nome (nome completo primeiro, depois extensao). */
export function languageForFile(name: string): LanguageId {
  const base = name.replace(/\\/g, "/").split("/").pop()!.toLowerCase()
  if (BY_NAME[base]) return BY_NAME[base]
  const dot = base.lastIndexOf(".")
  if (dot < 0) return "plaintext"
  if (dot === 0) return BY_NAME[base] ?? "plaintext"
  return ALIASES[base.slice(dot + 1)] ?? "plaintext"
}

/** Normaliza um identificador de linguagem (aceita extensoes e apelidos). */
export function resolveLanguage(lang: string): LanguageId {
  const l = lang.toLowerCase()
  return (ALIASES[l] ?? (l in DEFS || ["json", "html", "xml", "css", "scss", "less", "yaml", "toml", "ini", "markdown", "dockerfile", "makefile", "diff", "plaintext"].includes(l) ? (l as LanguageId) : "plaintext"))
}

const cache = new Map<string, ReturnType<typeof compile>>()
function compiled(lang: LanguageId) {
  let c = cache.get(lang)
  if (!c) {
    c = compile(DEFS[lang]!)
    cache.set(lang, c)
  }
  return c
}

function push(out: Token[], type: TokenType, text: string) {
  if (!text) return
  const last = out[out.length - 1]
  if (last && last.type === type) last.text += text
  else out.push({ type, text })
}

function scan(code: string, lang: LanguageId, out: Token[]) {
  const { rules, classify } = compiled(lang)
  let i = 0
  while (i < code.length) {
    let hit = false
    for (const [type, re] of rules) {
      re.lastIndex = i
      const m = re.exec(code)
      if (!m || m[0].length === 0) continue
      let t = type
      if (type === "plain") t = classify(m[0], code[i + m[0].length] ?? "")
      push(out, t, m[0])
      i += m[0].length
      hit = true
      break
    }
    if (!hit) {
      push(out, "plain", code[i])
      i++
    }
  }
}

// ---------- linguagens com gramatica propria

function tokenizeJson(code: string, out: Token[]) {
  const re = /("(?:\\.|[^"\\\n])*")(\s*:)?|(-?\d+\.?\d*(?:[eE][+-]?\d+)?)|(\btrue\b|\bfalse\b|\bnull\b)|(\/\/.*|\/\*[\s\S]*?\*\/)|([{}[\],:])|(\s+)|([\s\S])/gy
  let m: RegExpExecArray | null
  while ((m = re.exec(code))) {
    if (m[1]) {
      push(out, m[2] ? "property" : "string", m[1])
      if (m[2]) push(out, "punctuation", m[2])
    } else if (m[3]) push(out, "number", m[3])
    else if (m[4]) push(out, "constant", m[4])
    else if (m[5]) push(out, "comment", m[5])
    else if (m[6]) push(out, "punctuation", m[6])
    else push(out, "plain", m[7] ?? m[8])
  }
}

function tokenizeMarkup(code: string, out: Token[]) {
  let i = 0
  while (i < code.length) {
    if (code.startsWith("<!--", i)) {
      const end = code.indexOf("-->", i + 4)
      const stop = end < 0 ? code.length : end + 3
      push(out, "comment", code.slice(i, stop))
      i = stop
    } else if (/^<!\[CDATA\[/.test(code.slice(i, i + 9))) {
      const end = code.indexOf("]]>", i)
      const stop = end < 0 ? code.length : end + 3
      push(out, "string", code.slice(i, stop))
      i = stop
    } else if (code[i] === "<" && /[A-Za-z/!?]/.test(code[i + 1] ?? "")) {
      const open = /^<(\/?)([!?]?[A-Za-z][\w:.-]*|[!?])/.exec(code.slice(i, i + 80))
      if (!open) {
        push(out, "plain", code[i])
        i++
        continue
      }
      push(out, "punctuation", "<" + open[1])
      push(out, "tag", open[2])
      i += open[0].length
      // atributos ate o fecha-tag
      const attr = /\s*(?:([A-Za-z_:@#.][\w:.@#-]*)(\s*=\s*)?("[^"]*"?|'[^']*'?|[^\s"'<>=`]+)?|(\/?>)|([\s\S]))/y
      let closed = false
      while (i < code.length && !closed) {
        attr.lastIndex = i
        const a = attr.exec(code)
        if (!a || a[0].length === 0) break
        if (a[0].trim() === "" ) {
          push(out, "plain", a[0])
        } else {
          const lead = a[0].match(/^\s*/)![0]
          push(out, "plain", lead)
          if (a[1]) {
            push(out, "attr", a[1])
            if (a[2]) push(out, "operator", a[2])
            if (a[3]) push(out, "string", a[3])
          } else if (a[4]) {
            push(out, "punctuation", a[4])
            closed = true
          } else if (a[5]) push(out, "plain", a[5].trim())
        }
        i += a[0].length
      }
      const name = open[2].toLowerCase()
      if (closed && !open[1] && (name === "script" || name === "style")) {
        const end = code.toLowerCase().indexOf("</" + name, i)
        const stop = end < 0 ? code.length : end
        const body = code.slice(i, stop)
        if (name === "script") scan(body, "javascript", out)
        else tokenizeCss(body, out)
        i = stop
      }
    } else if (code[i] === "&") {
      const e = /^&#?\w+;/.exec(code.slice(i, i + 12))
      if (e) {
        push(out, "constant", e[0])
        i += e[0].length
      } else {
        push(out, "plain", "&")
        i++
      }
    } else {
      let j = i + 1
      while (j < code.length && code[j] !== "<" && code[j] !== "&") j++
      push(out, "plain", code.slice(i, j))
      i = j
    }
  }
}

const CSS_RE = /(\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b)|(-?(?:\d+\.?\d*|\.\d+)(?:%|[a-zA-Z]{1,4})?)|([A-Za-z_-][\w-]*)(?=\s*\()|(--[\w-]+)|(!important)|([A-Za-z-]+)(?=\s*:(?!:))|([{}();,>+~*=[\]])|(\s+)|([\s\S])/gy

function tokenizeCss(code: string, out: Token[], scss = false) {
  CSS_RE.lastIndex = 0
  let m: RegExpExecArray | null
  let depth = 0
  while ((m = CSS_RE.exec(code))) {
    if (m[1]) push(out, "comment", m[1])
    else if (m[2]) push(out, "string", m[2])
    else if (m[3]) push(out, "keyword", m[3])
    else if (m[4]) push(out, "number", m[4])
    else if (m[5]) push(out, "number", m[5])
    else if (m[6]) push(out, "function", m[6])
    else if (m[7]) push(out, "variable", m[7])
    else if (m[8]) push(out, "keyword", m[8])
    else if (m[9]) push(out, depth > 0 ? "property" : "tag", m[9])
    else if (m[10]) {
      if (m[10] === "{") depth++
      else if (m[10] === "}") depth = Math.max(0, depth - 1)
      push(out, "punctuation", m[10])
    } else if (m[11]) push(out, "plain", m[11])
    else {
      // seletores fora de blocos: .classe, #id, tags, :pseudo
      const rest = m[12]
      if (scss && rest === "$") push(out, "variable", rest)
      else if (depth === 0 && /[.:&#]/.test(rest)) {
        const w = /[\w-]*/y
        w.lastIndex = CSS_RE.lastIndex
        const word = w.exec(code)![0]
        CSS_RE.lastIndex += word.length
        push(out, "tag", rest + word)
      } else push(out, "plain", rest)
    }
  }
}

function tokenizeLines(code: string, out: Token[], rules: (line: string) => Token[]) {
  const lines = code.split("\n")
  lines.forEach((line, i) => {
    for (const t of rules(line)) push(out, t.type, t.text)
    if (i < lines.length - 1) push(out, "plain", "\n")
  })
}

function tokenizeYamlLike(code: string, out: Token[], mode: "yaml" | "toml" | "ini") {
  tokenizeLines(code, out, (line) => {
    const r: Token[] = []
    const comment = mode === "ini" ? /^(\s*[;#].*)$/ : /^(\s*#.*)$/
    let m = comment.exec(line)
    if (m) return [{ type: "comment", text: m[1] }]
    if (mode !== "yaml") {
      m = /^(\s*)(\[\[?)([^\]\n]*)(\]\]?)(.*)$/.exec(line)
      if (m) return [{ type: "plain", text: m[1] }, { type: "punctuation", text: m[2] }, { type: "tag", text: m[3] }, { type: "punctuation", text: m[4] }, { type: "comment", text: m[5] }]
    }
    m = (mode === "yaml" ? /^(\s*(?:-\s+)*)([^\s#:'"][^:#]*?|"[^"]*"|'[^']*')(\s*:)(?=\s|$)(.*)$/ : /^(\s*)([^\s=#;][^=]*?)(\s*=)(.*)$/).exec(line)
    let rest = line
    if (m) {
      r.push({ type: "plain", text: m[1] }, { type: "property", text: m[2] }, { type: "punctuation", text: m[3] })
      rest = m[4]
    } else {
      const d = /^(\s*-\s+)(.*)$/.exec(line)
      if (d) {
        r.push({ type: "punctuation", text: d[1] })
        rest = d[2]
      }
    }
    const v = /^(\s*)(.*?)(\s+#.*)?$/.exec(rest)
    if (!v) return [...r, { type: "plain", text: rest }]
    r.push({ type: "plain", text: v[1] })
    const val = v[2]
    let t: TokenType = "plain"
    if (/^("|')/.test(val)) t = "string"
    else if (/^(true|false|null|~|yes|no|on|off)$/i.test(val)) t = "constant"
    else if (/^[-+]?(\d[\d_]*\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(val) || /^0x[0-9a-f]+$/i.test(val)) t = "number"
    else if (/^[&*!][\w-]+/.test(val)) t = "meta"
    else if (/^[|>][+-]?$/.test(val)) t = "punctuation"
    else if (m && mode !== "yaml" && val) t = "string"
    r.push({ type: t, text: val })
    if (v[3]) r.push({ type: "comment", text: v[3] })
    return r
  })
}

function tokenizeMarkdown(code: string, out: Token[]) {
  let fence: string | null = null
  const lines = code.split("\n")
  lines.forEach((line, i) => {
    const nl = i < lines.length - 1 ? "\n" : ""
    const f = /^(\s*)(```+|~~~+)(.*)$/.exec(line)
    if (f) {
      fence = fence ? null : f[2]
      push(out, "meta", line + nl)
    } else if (fence) push(out, "string", line + nl)
    else if (/^#{1,6}\s/.test(line)) push(out, "heading", line + nl)
    else if (/^\s*>/.test(line)) push(out, "comment", line + nl)
    else if (/^\s*([-*+]|\d+[.)])\s/.test(line)) {
      const m = /^(\s*(?:[-*+]|\d+[.)])\s)(.*)$/.exec(line)!
      push(out, "punctuation", m[1])
      inlineMd(m[2] + nl, out)
    } else if (/^\s*(---+|\*\*\*+|___+)\s*$/.test(line)) push(out, "punctuation", line + nl)
    else inlineMd(line + nl, out)
  })
}

function inlineMd(text: string, out: Token[]) {
  const re = /(`[^`\n]+`)|(\*\*[^*\n]+\*\*|__[^_\n]+__)|(\[[^\]\n]*\]\([^)\n]*\))|(\*[^*\n]+\*|_[^_\n]+_)|([\s\S])/gy
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m[1]) push(out, "string", m[1])
    else if (m[2]) push(out, "keyword", m[2])
    else if (m[3]) push(out, "function", m[3])
    else if (m[4]) push(out, "type", m[4])
    else push(out, "plain", m[5])
  }
}

function tokenizeDiff(code: string, out: Token[]) {
  const lines = code.split("\n")
  lines.forEach((line, i) => {
    const nl = i < lines.length - 1 ? "\n" : ""
    if (/^(diff |index |--- |\+\+\+ )/.test(line)) push(out, "meta", line + nl)
    else if (line.startsWith("@@")) push(out, "heading", line + nl)
    else if (line.startsWith("+")) push(out, "inserted", line + nl)
    else if (line.startsWith("-")) push(out, "deleted", line + nl)
    else push(out, "plain", line + nl)
  })
}

function tokenizeDockerfile(code: string, out: Token[]) {
  tokenizeLines(code, out, (line) => {
    const m = /^(\s*)(FROM|RUN|CMD|LABEL|MAINTAINER|EXPOSE|ENV|ADD|COPY|ENTRYPOINT|VOLUME|USER|WORKDIR|ARG|ONBUILD|STOPSIGNAL|HEALTHCHECK|SHELL)\b(.*)$/i.exec(line)
    if (/^\s*#/.test(line)) return [{ type: "comment", text: line }]
    if (!m) return [{ type: "plain", text: line }]
    const rest: Token[] = []
    for (const part of m[3].split(/(\$\{?\w+\}?|"[^"]*"|'[^']*')/)) {
      if (!part) continue
      rest.push({ type: /^\$/.test(part) ? "variable" : /^["']/.test(part) ? "string" : "plain", text: part })
    }
    return [{ type: "plain", text: m[1] }, { type: "keyword", text: m[2] }, ...rest]
  })
}

function tokenizeMakefile(code: string, out: Token[]) {
  tokenizeLines(code, out, (line) => {
    if (/^\s*#/.test(line)) return [{ type: "comment", text: line }]
    let m = /^([A-Za-z_.][\w.-]*)(\s*[:+?]?=)(.*)$/.exec(line)
    if (m) return [{ type: "variable", text: m[1] }, { type: "operator", text: m[2] }, { type: "plain", text: m[3] }]
    m = /^([^\s:#=][^:#=]*)(:)(?!=)(.*)$/.exec(line)
    if (m) return [{ type: "function", text: m[1] }, { type: "punctuation", text: m[2] }, { type: "plain", text: m[3] }]
    m = /^(\s*)(ifn?eq|ifn?def|else|endif|include|-include|define|endef|export)\b(.*)$/.exec(line)
    if (m) return [{ type: "plain", text: m[1] }, { type: "keyword", text: m[2] }, { type: "plain", text: m[3] }]
    return [{ type: "plain", text: line }]
  })
}

/** Tokeniza o texto inteiro. A concatenacao dos tokens sempre reproduz exatamente a entrada. */
export function tokenize(code: string, lang: LanguageId | string): Token[] {
  const id = (DEFS[lang as LanguageId] || ["json", "html", "xml", "css", "scss", "less", "yaml", "toml", "ini", "markdown", "dockerfile", "makefile", "diff", "plaintext", "batch", "shell"].includes(lang) ? (lang as LanguageId) : resolveLanguage(lang)) as LanguageId
  const text = code.replace(/\r\n?/g, "\n")
  const out: Token[] = []
  switch (id) {
    case "plaintext":
      return text ? [{ type: "plain", text }] : []
    case "json":
      tokenizeJson(text, out)
      break
    case "html":
    case "xml":
      tokenizeMarkup(text, out)
      break
    case "css":
    case "less":
      tokenizeCss(text, out)
      break
    case "scss":
      tokenizeCss(text, out, true)
      break
    case "yaml":
    case "toml":
    case "ini":
      tokenizeYamlLike(text, out, id)
      break
    case "markdown":
      tokenizeMarkdown(text, out)
      break
    case "diff":
      tokenizeDiff(text, out)
      break
    case "dockerfile":
      tokenizeDockerfile(text, out)
      break
    case "makefile":
      tokenizeMakefile(text, out)
      break
    default:
      if (DEFS[id]) scan(text, id, out)
      else return text ? [{ type: "plain", text }] : []
  }
  return out
}

/** Divide os tokens por linha (sem o "\n"), preservando tokens que atravessam linhas (comentarios de bloco, strings). */
export function tokenizeLinesOf(code: string, lang: LanguageId | string): Token[][] {
  const lines: Token[][] = [[]]
  for (const t of tokenize(code, lang)) {
    const parts = t.text.split("\n")
    parts.forEach((p, i) => {
      if (i > 0) lines.push([])
      if (p) lines[lines.length - 1].push({ type: t.type, text: p })
    })
  }
  return lines
}

const HTML_ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }

/** HTML com <span class="lt-<tipo">; as cores vem do CSS (ver --code-* nos tokens). */
export function highlightToHtml(code: string, lang: LanguageId | string): string {
  return tokenize(code, lang)
    .map((t) => {
      const text = t.text.replace(/[&<>"]/g, (c) => HTML_ESC[c])
      return t.type === "plain" ? text : `<span class="lt-${t.type}">${text}</span>`
    })
    .join("")
}
