<script lang="ts">
  import { StatusBar } from "@loccal/svelte"

  const items = [
    { id: "git", label: "git", value: "main" },
    { id: "cols", label: "cols", value: 120, align: "end" as const },
  ]
</script>

<StatusBar {items} />
