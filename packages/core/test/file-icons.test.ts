import { test } from "node:test"
import assert from "node:assert/strict"
import { fileIconFor, fileIconSvg, fileTypeId, fileIconTypes } from "../src/file-icons.ts"

test("tipos por extensao e por nome completo", () => {
  const id = (n: string) => fileTypeId(n)
  assert.equal(id("index.html"), "html")
  assert.equal(id("style.CSS"), "css")
  assert.equal(id("app.js"), "javascript")
  assert.equal(id("main.ts"), "typescript")
  assert.equal(id("types.d.ts"), "typescript")
  assert.equal(id("main.go"), "go")
  assert.equal(id("lib.rs"), "rust")
  assert.equal(id("a.c"), "c")
  assert.equal(id("a.cpp"), "cpp")
  assert.equal(id("Dockerfile"), "docker")
  assert.equal(id("go.sum"), "lock")
  assert.equal(id(".env.local"), "env")
  assert.equal(id("C:\\x\\foto.PNG"), "image")
  assert.equal(id("semextensao"), undefined)
  assert.equal(id("arquivo.desconhecido"), undefined)
})

test("fileIconFor devolve cor e sigla; sem tipo, undefined", () => {
  const s = fileIconFor("main.go")!
  assert.equal(s.label, "GO")
  assert.match(s.color, /^#[0-9a-f]{6}$/)
  assert.equal(fileIconFor("nada"), undefined)
})

test("todo tipo tem sigla de 1 a 3 caracteres e cores validas", () => {
  assert.ok(fileIconTypes.length > 50)
  for (const name of ["a.js", "a.ts", "a.py", "a.rb", "a.md", "a.zip", "a.mp3", "a.exe", "a.ttf"]) {
    const s = fileIconFor(name)!
    assert.ok([...s.label].length >= 1 && [...s.label].length <= 3, name)
    assert.match(s.color, /^#[0-9a-f]{6}$/i)
    assert.match(s.ink, /^#[0-9a-f]{6}$/i)
  }
})

test("fileIconSvg gera SVG valido, escapa a sigla e respeita o tamanho", () => {
  const svg = fileIconSvg(fileIconFor("a.html")!, 20)
  assert.ok(svg.startsWith("<svg") && svg.endsWith("</svg>"))
  assert.ok(svg.includes('width="20"') && svg.includes("&lt;&gt;"))
  assert.ok(!svg.includes("<>"))
})
