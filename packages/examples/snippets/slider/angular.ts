import { Component } from "@angular/core"
import { LoccalSliderComponent } from "@loccal/angular"

@Component({
  selector: "app-slider-demo",
  imports: [LoccalSliderComponent],
  template: `
    <loccal-slider min="0" [max]="100" [value]="40" name="volume"></loccal-slider>
  `,
})
export class SliderDemo {}
