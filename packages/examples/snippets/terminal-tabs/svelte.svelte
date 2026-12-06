<script lang="ts">
  import { TerminalTabs } from "@loccal/svelte"

  let tabs = $state([
    { id: "1", title: "pwsh" },
    { id: "2", title: "bash" },
  ])
  let active = $state("1")
</script>

<TerminalTabs {tabs} activeId={active} onselect={(id) => (active = id)} onclose={(id) => (tabs = tabs.filter((t) => t.id !== id))} />
