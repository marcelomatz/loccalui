<script setup lang="ts">
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@loccal/vue"
</script>

<template>
  <Table>
    <TableHeader>
      <TableRow><TableHead>Nome</TableHead><TableHead>Estado</TableHead></TableRow>
    </TableHeader>
    <TableBody>
      <TableRow><TableCell>bash</TableCell><TableCell>ativo</TableCell></TableRow>
    </TableBody>
  </Table>
</template>
