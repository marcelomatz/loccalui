<script setup lang="ts">
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@loccal/vue"
</script>

<template>
  <Pagination>
    <PaginationContent>
      <PaginationItem><PaginationPrevious href="?p=1">Anterior</PaginationPrevious></PaginationItem>
      <PaginationItem><PaginationLink href="?p=2" aria-current="page">2</PaginationLink></PaginationItem>
      <PaginationItem><PaginationNext href="?p=3">Próxima</PaginationNext></PaginationItem>
    </PaginationContent>
  </Pagination>
</template>
