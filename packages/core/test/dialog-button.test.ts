import { test } from "node:test"
import assert from "node:assert/strict"
import { createDialog, getDialogProps, createButton, getButtonProps } from "../src/index.ts"

const ids = { content: "c", title: "t", description: "d" }

test("dialog: abrir, fechar, alternar e callback", () => {
  const log: boolean[] = []
  const m = createDialog({}, (o) => log.push(o))
  m.send({ type: "OPEN" })
  m.send({ type: "OPEN" })
  m.send({ type: "CLOSE" })
  m.send({ type: "TOGGLE" })
  assert.deepEqual(log, [true, false, true])
})

test("dialog: closeOnEscape/closeOnOutside respeitados, close-button sempre fecha", () => {
  const m = createDialog({ open: true, closeOnEscape: false, closeOnOutside: false })
  m.send({ type: "CLOSE", reason: "escape" })
  m.send({ type: "CLOSE", reason: "outside" })
  assert.equal(m.state.open, true)
  m.send({ type: "CLOSE", reason: "close-button" })
  assert.equal(m.state.open, false)
})

test("dialog: props ARIA do content e trigger", () => {
  const closed = createDialog().state
  const open = createDialog({ open: true }).state
  const c = getDialogProps(open, "content", ids, undefined, { title: true, description: true })
  assert.equal(c.role, "dialog")
  assert.equal(c["aria-modal"], "true")
  assert.equal(c["aria-labelledby"], "t")
  assert.equal(c["aria-describedby"], "d")
  assert.equal(c.hidden, undefined)
  assert.equal(getDialogProps(closed, "content", ids).hidden, true)
  assert.equal(getDialogProps(closed, "trigger", ids)["aria-expanded"], "false")
  assert.equal(getDialogProps(open, "trigger", ids)["aria-expanded"], "true")
  assert.equal(getDialogProps(open, "close", ids, { close: "Close" })["aria-label"], "Close")
  assert.equal(getDialogProps({ ...open, modal: false }, "content", ids)["aria-modal"], undefined)
})

test("button: loading bloqueia, pressed alterna, props", () => {
  const seen: boolean[] = []
  const m = createButton({ pressed: false }, (p) => seen.push(p))
  m.send({ type: "PRESS" })
  m.send({ type: "SET_LOADING", loading: true })
  m.send({ type: "PRESS" })
  assert.deepEqual(seen, [true])
  const p = getButtonProps(m.state, { variant: "outline", size: "sm" }, { loading: "Carregando" })
  assert.equal(p["data-variant"], "outline")
  assert.equal(p["aria-busy"], "true")
  assert.equal(p["aria-disabled"], "true")
  assert.equal(p.disabled, undefined)
  assert.equal(p["aria-pressed"], "true")
  assert.equal(getButtonProps(createButton({ disabled: true }).state).disabled, true)
  assert.equal(getButtonProps(createButton().state)["aria-pressed"], undefined)
})
