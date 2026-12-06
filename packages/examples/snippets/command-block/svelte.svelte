<script lang="ts">
  import { CommandBlock, CommandBlockCommand, CommandBlockHeader, CommandBlockOutput, CommandBlockPrompt, CommandBlockStatus } from "@loccal/svelte"
</script>

<CommandBlock>
  <CommandBlockHeader><CommandBlockPrompt>$</CommandBlockPrompt><CommandBlockCommand>npm test</CommandBlockCommand><CommandBlockStatus state="success">0</CommandBlockStatus></CommandBlockHeader>
  <CommandBlockOutput>66 testes passaram</CommandBlockOutput>
</CommandBlock>
