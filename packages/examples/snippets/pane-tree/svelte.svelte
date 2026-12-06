<script lang="ts">
  import { PaneTree, PaneTreePane, PaneTreeSplit } from "@loccal/svelte"
</script>

<PaneTree style="height: 8rem">
  <PaneTreeSplit state="horizontal">
    <PaneTreePane>Terminal 1</PaneTreePane>
    <PaneTreePane>Terminal 2</PaneTreePane>
  </PaneTreeSplit>
</PaneTree>
