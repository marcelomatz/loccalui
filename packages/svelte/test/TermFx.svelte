<script lang="ts">
  import { TerminalTabs } from "../src/index.ts"
  import type { TerminalTab } from "@loccal/core"
  let { ignoreClose = false, closed = [] }: { ignoreClose?: boolean; closed?: string[] } = $props()
  let list = $state<TerminalTab[]>([{ id: "1", title: "bash" }, { id: "2", title: "pwsh" }, { id: "3", title: "zsh", status: "exited" }])
  let active = $state("1")
</script>

<TerminalTabs
  tabs={list}
  activeId={active}
  onselect={(id) => (active = id)}
  onclose={(id) => {
    closed.push(id)
    if (!ignoreClose) list = list.filter((t) => t.id !== id)
  }}
  onreorder={(t) => (list = t)}
  onrename={(id, title) => (list = list.map((t) => (t.id === id ? { ...t, title } : t)))}
  onnew={() => (list = [...list, { id: "n", title: "novo" }])}
/>
