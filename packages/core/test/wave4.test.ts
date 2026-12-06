import { test } from "node:test"
import assert from "node:assert/strict"
import { AUTO_SHELL, createDropzone, fill, formatBytes, matchesAccept, nextLocaleIndex, shellFromValue, shellLabel, shellOptions, shellToValue } from "../src/index.ts"

test("shell: rotulos amigaveis e opcoes com item automatico", () => {
  assert.equal(shellLabel("C:/Program Files/Git/bin/bash.exe"), "Git Bash")
  assert.equal(shellLabel("/usr/bin/zsh"), "Zsh")
  assert.equal(shellLabel("C:/tools/custom.exe"), "custom.exe")
  const opts = shellOptions(["/bin/bash"], "Automatico")
  assert.equal(opts.length, 2)
  assert.equal(opts[1]!.label, "Bash (/bin/bash)")
  assert.equal(shellToValue(AUTO_SHELL, true), "__auto__")
  assert.equal(shellFromValue("__auto__"), AUTO_SHELL)
  assert.equal(shellFromValue("/bin/bash"), "/bin/bash")
})
test("locale-switch: setas circulares", () => {
  assert.equal(nextLocaleIndex("ArrowRight", 2, 3), 0)
  assert.equal(nextLocaleIndex("ArrowLeft", 0, 3), 2)
  assert.equal(nextLocaleIndex("a", 0, 3), -1)
})
test("dropzone: filtra por tamanho e tipo, respeita multiple, remove e avisa mudancas", () => {
  assert.equal(formatBytes(1536), "1.5 KB")
  assert.equal(matchesAccept({ name: "a.PNG", size: 0 }, ".png"), true)
  assert.equal(matchesAccept({ name: "a", size: 0, type: "image/jpeg" }, "image/*"), true)
  assert.equal(matchesAccept({ name: "a.txt", size: 0, type: "text/plain" }, "image/*,.pdf"), false)
  assert.equal(fill("Ate {max} MB", { max: 5 }), "Ate 5 MB")
  const seen: number[] = []
  const m = createDropzone({ maxSizeMb: 1, accept: ".txt" }, (f) => seen.push(f.length))
  m.send({ type: "ADD", files: [{ name: "a.txt", size: 10 }, { name: "grande.txt", size: 2 * 1024 * 1024 }, { name: "b.png", size: 5 }] })
  assert.equal(m.state.files.length, 1)
  assert.equal(m.state.rejected.length, 2)
  m.send({ type: "ADD", files: [{ name: "c.txt", size: 1 }] })
  assert.equal(m.state.files.length, 2)
  m.send({ type: "REMOVE", index: 0 })
  assert.deepEqual(seen, [1, 2, 1])
  m.patch({ multiple: false })
  m.send({ type: "ADD", files: [{ name: "d.txt", size: 1 }, { name: "e.txt", size: 1 }] })
  assert.deepEqual(m.state.files.map((f) => f.name), ["d.txt"])
  m.send({ type: "DRAG", on: true })
  assert.equal(m.state.dragging, true)
})
