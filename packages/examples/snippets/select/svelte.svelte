<script lang="ts">
  import { Select } from "@loccal/svelte"

  let shell = $state<string>()
  const shells = [
    { value: "pwsh", label: "PowerShell" },
    { value: "bash", label: "Bash" },
    { value: "zsh", label: "Zsh" },
  ]
</script>

<Select bind:value={shell} options={shells} placeholder="Shell" />
