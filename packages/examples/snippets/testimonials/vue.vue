<script setup lang="ts">
import { Testimonials, TestimonialsAuthor, TestimonialsItem, TestimonialsLogo, TestimonialsLogos, TestimonialsQuote } from "@loccal/vue"
</script>

<template>
  <Testimonials>
    <TestimonialsItem><TestimonialsQuote>Reduziu nosso tempo de entrega.</TestimonialsQuote><TestimonialsAuthor>Ana, Acme</TestimonialsAuthor></TestimonialsItem>
    <TestimonialsLogos><TestimonialsLogo>Acme</TestimonialsLogo><TestimonialsLogo>Globex</TestimonialsLogo></TestimonialsLogos>
  </Testimonials>
</template>
