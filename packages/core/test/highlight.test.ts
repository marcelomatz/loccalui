import { test } from "node:test"
import assert from "node:assert/strict"
import { tokenize, tokenizeLinesOf, languageForFile, highlightToHtml, resolveLanguage, type LanguageId } from "../src/highlight.ts"

const types = (code: string, lang: LanguageId | string) => tokenize(code, lang).filter((t) => t.type !== "plain").map((t) => `${t.type}:${t.text}`)

test("languageForFile: extensao, nome completo e desconhecidos", () => {
  assert.equal(languageForFile("a/b/index.html"), "html")
  assert.equal(languageForFile("main.go"), "go")
  assert.equal(languageForFile("lib.RS"), "rust")
  assert.equal(languageForFile("Dockerfile"), "dockerfile")
  assert.equal(languageForFile("C:\\x\\go.mod"), "go")
  assert.equal(languageForFile("README"), "plaintext")
  assert.equal(languageForFile("a.unknownext"), "plaintext")
  assert.equal(resolveLanguage("ts"), "typescript")
  assert.equal(resolveLanguage("nada"), "plaintext")
})

test("a concatenacao dos tokens reproduz a entrada (CRLF normalizado) em todas as linguagens", () => {
  const sample = 'const a = `x ${1}`; // fim\n/* bloco\n multi */ "str\\"x" <div class="a">&amp;</div> {"k": [1, true]} # c\n--sql\n$var @at %x\n'
  const langs = ["javascript", "typescript", "tsx", "json", "html", "xml", "css", "scss", "go", "rust", "c", "cpp", "csharp", "java", "kotlin", "swift", "php", "python", "ruby", "lua", "shell", "powershell", "batch", "sql", "yaml", "toml", "ini", "markdown", "dockerfile", "makefile", "diff", "zig", "plaintext"]
  for (const l of langs) {
    assert.equal(tokenize(sample, l).map((t) => t.text).join(""), sample, l)
    assert.equal(tokenize(sample.replace(/\n/g, "\r\n"), l).map((t) => t.text).join(""), sample, `${l} crlf`)
  }
})

test("javascript/typescript: palavras-chave, strings, comentarios, numeros, funcoes, regex", () => {
  const t = types('const x = foo(42, "a"); // nota\nclass Foo {} /re+/g', "typescript")
  assert.ok(t.includes("keyword:const") && t.includes("function:foo") && t.includes("number:42") && t.includes('string:"a"'))
  assert.ok(t.includes("comment:// nota") && t.includes("keyword:class") && t.includes("type:Foo") && t.includes("string:/re+/g"))
})

test("go e rust", () => {
  assert.ok(types('func main() { fmt.Println("oi") }', "go").includes("keyword:func"))
  assert.ok(types("let mut x: u32 = 1; // c", "rust").includes("type:u32"))
  assert.ok(types("#[derive(Debug)]\nstruct P;", "rust").includes("meta:#[derive(Debug)]"))
})

test("c/c++: diretivas e tipos", () => {
  const t = types("#include <stdio.h>\nint main(void){return 0;}", "c")
  assert.ok(t.includes("meta:#include <stdio.h>") && t.includes("type:int") && t.includes("keyword:return"))
})

test("html: tags, atributos, strings, entidades, script e style embutidos", () => {
  const t = types('<!doctype html><div class="a" id=b>x &amp; y</div><script>let n = 1</script><style>a { color: red }</style>', "html")
  assert.ok(t.includes("tag:div") && t.includes("attr:class") && t.includes('string:"a"') && t.includes("constant:&amp;"))
  assert.ok(t.includes("keyword:let") && t.includes("number:1") && t.includes("property:color"))
  assert.ok(types("<!-- c -->", "html").includes("comment:<!-- c -->"))
})

test("css/json/yaml/toml/markdown/diff", () => {
  assert.ok(types(".a:hover { color: #fff; margin: 0 auto }", "css").includes("property:color"))
  assert.ok(types('{"k": [1, null]}', "json").includes('property:"k"'))
  assert.ok(types("name: x\nlist:\n  - 1 # c\n", "yaml").includes("property:name"))
  assert.ok(types('[pkg]\nname = "x"', "toml").includes("tag:pkg"))
  assert.ok(types("# Titulo\n`cod` **b**", "markdown").includes("heading:# Titulo\n"))
  assert.ok(types("+a\n-b\n@@ -1 +1 @@", "diff").includes("inserted:+a\n"))
})

test("tokenizeLinesOf divide por linha e mantem comentarios de bloco coloridos em todas", () => {
  const lines = tokenizeLinesOf("a /* x\ny */ b", "javascript")
  assert.equal(lines.length, 2)
  assert.equal(lines[0].at(-1)!.type, "comment")
  assert.equal(lines[1][0].type, "comment")
})

test("highlightToHtml escapa HTML e usa classes lt-*", () => {
  const h = highlightToHtml('<b>"x"</b> & 1', "plaintext")
  assert.equal(h, "&lt;b&gt;&quot;x&quot;&lt;/b&gt; &amp; 1")
  assert.ok(highlightToHtml("let a = 1", "javascript").includes('<span class="lt-keyword">let</span>'))
})

test("entradas extremas nao travam", () => {
  assert.deepEqual(tokenize("", "go"), [])
  const big = "x = 1; ".repeat(20000)
  assert.equal(tokenize(big, "javascript").map((t) => t.text).join(""), big)
  assert.equal(tokenize('"aberta', "python").map((t) => t.text).join(""), '"aberta')
  assert.equal(tokenize("<div", "html").map((t) => t.text).join(""), "<div")
})

test("go: string crua com barra invertida antes da crase fecha corretamente", () => {
  const code = "a := strings.HasPrefix(p, `~\\`)\nif x {}"
  const t = tokenize(code, "go")
  assert.equal(t.map((x) => x.text).join(""), code)
  assert.ok(t.some((x) => x.type === "keyword" && x.text === "if"))
})
