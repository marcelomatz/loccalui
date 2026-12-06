<script setup lang="ts">
import { Stepper, StepperIndicator, StepperItem, StepperTitle } from "@loccal/vue"
</script>

<template>
  <Stepper>
    <StepperItem state="complete"><StepperIndicator>1</StepperIndicator><StepperTitle>Conta</StepperTitle></StepperItem>
    <StepperItem state="current"><StepperIndicator>2</StepperIndicator><StepperTitle>Plano</StepperTitle></StepperItem>
    <StepperItem><StepperIndicator>3</StepperIndicator><StepperTitle>Revisão</StepperTitle></StepperItem>
  </Stepper>
</template>
