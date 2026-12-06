<script setup lang="ts">
import { Field, FieldDescription, FieldLabel, Input } from "@loccal/vue"
</script>

<template>
  <Field>
    <FieldLabel>Nome</FieldLabel>
    <Input name="nome"></Input>
    <FieldDescription>Como aparece no perfil.</FieldDescription>
  </Field>
</template>
