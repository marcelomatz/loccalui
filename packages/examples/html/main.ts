import "@loccal/ui/wc"
import { LOCALES, setLocale } from "@loccal/core"
import { initialTabs, statusItems } from "../demo-data.ts"

const tt = document.querySelector<HTMLElement & { tabs: unknown }>("#tt")!
const sb = document.querySelector<HTMLElement & { items: unknown }>("#sb")!
tt.tabs = initialTabs
sb.items = statusItems
tt.addEventListener("loccal-new", () => {
  tt.tabs = [...(tt as unknown as { tabs: typeof initialTabs }).tabs, { id: String(Date.now()), title: "novo" }]
})
const bar = document.querySelector("#locale")!
for (const l of LOCALES) {
  const b = document.createElement("button")
  b.textContent = l.short
  b.addEventListener("click", () => setLocale(l.id))
  bar.append(b)
}
