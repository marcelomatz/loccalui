<script setup lang="ts">
import { Pricing, PricingFeature, PricingFeatures, PricingName, PricingPlan, PricingPrice } from "@loccal/vue"
</script>

<template>
  <Pricing>
    <PricingPlan><PricingName>Basico</PricingName><PricingPrice>R$ 0</PricingPrice><PricingFeatures><PricingFeature>1 projeto</PricingFeature></PricingFeatures></PricingPlan>
    <PricingPlan state="featured"><PricingName>Pro</PricingName><PricingPrice>R$ 49</PricingPrice><PricingFeatures><PricingFeature>Projetos ilimitados</PricingFeature></PricingFeatures></PricingPlan>
  </Pricing>
</template>
