<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@loccal/svelte"
</script>

<RadioGroup defaultValue="bash">
  <RadioGroupItem value="bash">Bash</RadioGroupItem>
  <RadioGroupItem value="pwsh">PowerShell</RadioGroupItem>
  <RadioGroupItem value="cmd" disabled>Prompt</RadioGroupItem>
</RadioGroup>
