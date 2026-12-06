<script lang="ts">
  import { Select } from "../src/index.ts"
  let { value = $bindable(), options, locale }: { value?: string; options: { value: string; label: string; disabled?: boolean }[]; locale?: "pt-BR" | "en-US" | "es-ES" } = $props()
</script>

<form><Select bind:value {options} {locale} name="shell" /></form>
