<script lang="ts">
  import { shellFromValue, shellOptions, shellToValue } from "@loccal/core"
  import Select from "./Select.svelte"
  import type { ShellPickerProps } from "./types.ts"

  let { shells, value = $bindable(""), onValueChange, autoLabel, placeholder, disabled = false }: ShellPickerProps = $props()
  const options = $derived(shellOptions(shells, autoLabel))
</script>

<Select {options} value={shellToValue(value, !!autoLabel)} {placeholder} {disabled} onValueChange={(v) => { value = shellFromValue(v); onValueChange?.(value) }} />
