<script lang="ts">
  import { Faq, FaqAnswer, FaqItem, FaqQuestion } from "@loccal/svelte"
</script>

<Faq>
  <FaqItem><FaqQuestion>Funciona sem JavaScript?</FaqQuestion><FaqAnswer>Sim: usa details e summary nativos.</FaqAnswer></FaqItem>
  <FaqItem><FaqQuestion>Posso trocar o tema?</FaqQuestion><FaqAnswer>Sim, por variaveis CSS.</FaqAnswer></FaqItem>
</Faq>
