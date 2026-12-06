<script lang="ts">
  import { HistoryPalette } from "@loccal/svelte"
  let open = $state(true)
  let query = $state("")
  const items = [{ id: "1", command: "npm test", execCount: 3, executedMs: Date.now() - 300000 }, { id: "2", command: "git status", executedMs: Date.now() - 7200000 }]
</script>

<HistoryPalette bind:open bind:query {items} onInsert={() => {}} />
