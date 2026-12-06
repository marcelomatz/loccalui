import { test } from "node:test"
import assert from "node:assert/strict"
import { computePosition, createFloating, getFloatingProps } from "../src/index.ts"

const vp = { x: 0, y: 0, width: 1000, height: 800 }
const anchor = { x: 400, y: 300, width: 100, height: 40 }
const fl = { x: 0, y: 0, width: 200, height: 100 }

test("posicao: bottom centralizado com offset", () => {
  const r = computePosition(anchor, fl, vp, { side: "bottom", offset: 6 })
  assert.deepEqual(r, { x: 350, y: 346, side: "bottom" })
})
test("posicao: inverte quando nao cabe e desloca para dentro da viewport", () => {
  const r = computePosition({ x: 0, y: 10, width: 50, height: 20 }, fl, vp, { side: "top" })
  assert.equal(r.side, "bottom")
  assert.equal(r.x, 4)
  const noFlip = computePosition({ x: 0, y: 10, width: 50, height: 20 }, fl, vp, { side: "top", flip: false })
  assert.equal(noFlip.side, "top")
  assert.equal(noFlip.y, 4)
})
test("posicao: alinhamentos e lados horizontais", () => {
  assert.equal(computePosition(anchor, fl, vp, { side: "bottom", align: "start", offset: 0 }).x, 400)
  assert.equal(computePosition(anchor, fl, vp, { side: "bottom", align: "end", offset: 0 }).x, 300)
  const r = computePosition(anchor, fl, vp, { side: "right", offset: 0 })
  assert.deepEqual([r.x, r.y], [500, 270])
})
test("floating: padroes por tipo, toggle, escape e clique fora respeitam as flags", () => {
  const seen: boolean[] = []
  const pop = createFloating({ kind: "popover" }, (o) => seen.push(o))
  assert.equal(pop.state.openDelay, 0)
  pop.send({ type: "TOGGLE" })
  pop.send({ type: "CLOSE", reason: "escape" })
  assert.deepEqual(seen, [true, false])
  pop.patch({ closeOnOutside: false })
  pop.send({ type: "OPEN" })
  pop.send({ type: "CLOSE", reason: "outside" })
  assert.equal(pop.state.open, true)
  pop.patch({ disabled: true })
  const tip = createFloating({ kind: "tooltip", disabled: true })
  tip.send({ type: "OPEN" })
  assert.equal(tip.state.open, false)
  assert.equal(tip.state.side, "top")
  assert.equal(createFloating({ kind: "hover-card" }).state.closeDelay, 250)
})
test("floating: atributos ARIA por tipo", () => {
  const ids = { content: "c" }
  const pop = createFloating({ kind: "popover", open: true }).state
  assert.equal(getFloatingProps(pop, "trigger", ids)["aria-expanded"], "true")
  assert.equal(getFloatingProps(pop, "content", ids).role, "dialog")
  const tip = createFloating({ kind: "tooltip" }).state
  assert.equal(getFloatingProps(tip, "trigger", ids)["aria-describedby"], undefined)
  assert.equal(getFloatingProps({ ...tip, open: true }, "trigger", ids)["aria-describedby"], "c")
  assert.equal(getFloatingProps(tip, "content", ids).role, "tooltip")
  assert.equal(getFloatingProps(tip, "content", ids).hidden, true)
  assert.equal(getFloatingProps(createFloating({ kind: "hover-card" }).state, "content", ids).role, undefined)
})
