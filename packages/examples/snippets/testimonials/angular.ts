import { Component } from "@angular/core"
import { LoccalTestimonialsComponent, LoccalTestimonialsAuthorComponent, LoccalTestimonialsItemComponent, LoccalTestimonialsLogoComponent, LoccalTestimonialsLogosComponent, LoccalTestimonialsQuoteComponent } from "@loccal/angular"

@Component({
  selector: "app-testimonials-demo",
  imports: [LoccalTestimonialsComponent, LoccalTestimonialsAuthorComponent, LoccalTestimonialsItemComponent, LoccalTestimonialsLogoComponent, LoccalTestimonialsLogosComponent, LoccalTestimonialsQuoteComponent],
  template: `
    <loccal-testimonials>
      <loccal-testimonials-item><loccal-testimonials-quote>Reduziu nosso tempo de entrega.</loccal-testimonials-quote><loccal-testimonials-author>Ana, Acme</loccal-testimonials-author></loccal-testimonials-item>
      <loccal-testimonials-logos><loccal-testimonials-logo>Acme</loccal-testimonials-logo><loccal-testimonials-logo>Globex</loccal-testimonials-logo></loccal-testimonials-logos>
    </loccal-testimonials>
  `,
})
export class TestimonialsDemo {}
