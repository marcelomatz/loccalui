import { test } from "node:test"
import assert from "node:assert/strict"
import { createToaster, getToastProps, toast, toaster } from "../src/index.ts"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

test("toast: add, limite de visiveis (descarta os mais antigos), mesmo id substitui", () => {
  const t = createToaster({ max: 2, duration: 0 })
  t.add("a", { id: "a" })
  t.add("b", { id: "b" })
  t.add("c", { id: "c" })
  assert.deepEqual(t.state.toasts.map((x) => x.message), ["b", "c"])
  const id = t.add("novo", { id: "c" })
  assert.equal(id, "c")
  assert.deepEqual(t.state.toasts.map((x) => x.message), ["b", "novo"])
  t.dismiss("b")
  assert.equal(t.state.toasts.length, 1)
  t.dismiss()
  assert.equal(t.state.toasts.length, 0)
})
test("toast: fecha sozinho depois de duration; pausar segura o relogio e retomar conclui", async () => {
  const t = createToaster({ duration: 40 })
  t.add("rapido")
  t.add("preso", { duration: 0 })
  t.pause()
  await wait(80)
  assert.equal(t.state.toasts.length, 2)
  t.resume()
  await wait(80)
  assert.deepEqual(t.state.toasts.map((x) => x.message), ["preso"])
})
test("toast: atributos de acessibilidade e ajudantes globais", () => {
  const id = toast.error("falhou", { duration: 0 })
  const item = toaster.state.toasts.find((x) => x.id === id)!
  assert.equal(getToastProps(item).role, "alert")
  assert.equal(getToastProps({ ...item, type: "success" }).role, "status")
  assert.equal(item.type, "error")
  toast.dismiss()
  assert.equal(toaster.state.toasts.length, 0)
})
