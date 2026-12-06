import { Component } from "@angular/core"
import { LoccalPricingComponent, LoccalPricingFeatureComponent, LoccalPricingFeaturesComponent, LoccalPricingNameComponent, LoccalPricingPlanComponent, LoccalPricingPriceComponent } from "@loccal/angular"

@Component({
  selector: "app-pricing-demo",
  imports: [LoccalPricingComponent, LoccalPricingFeatureComponent, LoccalPricingFeaturesComponent, LoccalPricingNameComponent, LoccalPricingPlanComponent, LoccalPricingPriceComponent],
  template: `
    <loccal-pricing>
      <loccal-pricing-plan><loccal-pricing-name>Basico</loccal-pricing-name><loccal-pricing-price>R$ 0</loccal-pricing-price><loccal-pricing-features><loccal-pricing-feature>1 projeto</loccal-pricing-feature></loccal-pricing-features></loccal-pricing-plan>
      <loccal-pricing-plan state="featured"><loccal-pricing-name>Pro</loccal-pricing-name><loccal-pricing-price>R$ 49</loccal-pricing-price><loccal-pricing-features><loccal-pricing-feature>Projetos ilimitados</loccal-pricing-feature></loccal-pricing-features></loccal-pricing-plan>
    </loccal-pricing>
  `,
})
export class PricingDemo {}
