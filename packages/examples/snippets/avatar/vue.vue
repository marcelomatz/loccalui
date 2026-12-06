<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from "@loccal/vue"
</script>

<template>
  <Avatar>
    <AvatarImage src="/avatar.png" alt="Ana"></AvatarImage>
    <AvatarFallback>AN</AvatarFallback>
  </Avatar>
</template>
