<script lang="ts">
  import { Calendar } from "@loccal/svelte"
  let date = $state<string | null>("2026-12-05")
</script>

<Calendar bind:value={date} aria-label="Escolha uma data" />
