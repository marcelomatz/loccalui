<script lang="ts">
  import { ToggleGroup, ToggleGroupItem } from "@loccal/svelte"
</script>

<ToggleGroup type="single" defaultValue={['list']}>
  <ToggleGroupItem value="list">Lista</ToggleGroupItem>
  <ToggleGroupItem value="grid">Grade</ToggleGroupItem>
</ToggleGroup>
