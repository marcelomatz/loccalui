<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "../src/index.ts"
  let { value = $bindable("b"), locale }: { value?: string; locale?: "pt-BR" | "en-US" | "es-ES" } = $props()
</script>

<Tabs bind:value {locale}>
  <TabsList>
    <TabsTrigger value="a">A</TabsTrigger>
    <TabsTrigger value="b">B</TabsTrigger>
    <TabsTrigger value="x" disabled>X</TabsTrigger>
    <TabsTrigger value="c">C</TabsTrigger>
  </TabsList>
  <TabsContent value="a">PA</TabsContent>
  <TabsContent value="b">PB</TabsContent>
  <TabsContent value="x">PX</TabsContent>
  <TabsContent value="c">PC</TabsContent>
</Tabs>
