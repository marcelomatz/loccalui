<script lang="ts">
  import { Tabs, TabsContent, TabsList, TabsTrigger } from "@loccal/svelte"
</script>

<Tabs defaultValue="a">
  <TabsList>
    <TabsTrigger value="a">Geral</TabsTrigger>
    <TabsTrigger value="b">Aparencia</TabsTrigger>
  </TabsList>
  <TabsContent value="a">Painel geral</TabsContent>
  <TabsContent value="b">Painel de aparencia</TabsContent>
</Tabs>
