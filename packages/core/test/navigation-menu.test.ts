import { test } from "node:test"
import assert from "node:assert/strict"
import { createNavigationMenu, getNavigationMenuProps } from "../src/index.ts"

const items = [
  { id: "docs", label: "Docs", links: [{ label: "Inicio", href: "/docs" }] },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "api", label: "API", links: [{ label: "Ref", href: "/api" }] },
]
test("navigation-menu: abre painel so de itens com links e alterna", () => {
  const m = createNavigationMenu({ items })
  m.send({ type: "OPEN", id: "blog" })
  assert.equal(m.state.open, null)
  m.send({ type: "TOGGLE", id: "docs" })
  assert.equal(m.state.open, "docs")
  assert.equal(getNavigationMenuProps(m.state, "trigger", "x", { item: items[0] })["aria-expanded"], "true")
  assert.equal(getNavigationMenuProps(m.state, "panel", "x", { item: items[2] }).hidden, true)
  m.send({ type: "TOGGLE", id: "docs" })
  assert.equal(m.state.open, null)
})
test("navigation-menu: roving circular e painel acompanha o gatilho", () => {
  const m = createNavigationMenu({ items })
  m.send({ type: "ROVE", to: "prev" })
  assert.equal(m.state.active, "api")
  m.send({ type: "ROVE", to: "next" })
  assert.equal(m.state.active, "docs")
  m.send({ type: "OPEN", id: "docs" })
  m.send({ type: "ROVE", to: "next" })
  assert.equal(m.state.open, null)
  m.send({ type: "OPEN", id: "docs" })
  m.send({ type: "ROVE", to: "last" })
  assert.equal(m.state.open, "api")
  m.send({ type: "SET_ITEMS", items: items.slice(0, 2) })
  assert.equal(m.state.open, null)
})
