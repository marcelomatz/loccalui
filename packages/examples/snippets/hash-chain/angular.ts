import { Component } from "@angular/core"
import { LoccalHashChainComponent, LoccalHashChainHashComponent, LoccalHashChainItemComponent, LoccalHashChainLabelComponent } from "@loccal/angular"

@Component({
  selector: "app-hash-chain-demo",
  imports: [LoccalHashChainComponent, LoccalHashChainHashComponent, LoccalHashChainItemComponent, LoccalHashChainLabelComponent],
  template: `
    <loccal-hash-chain>
      <loccal-hash-chain-item state="valid"><loccal-hash-chain-label>Bloco 1</loccal-hash-chain-label><loccal-hash-chain-hash>a3f9c2</loccal-hash-chain-hash></loccal-hash-chain-item>
      <loccal-hash-chain-item state="pending"><loccal-hash-chain-label>Bloco 2</loccal-hash-chain-label><loccal-hash-chain-hash>7be410</loccal-hash-chain-hash></loccal-hash-chain-item>
    </loccal-hash-chain>
  `,
})
export class HashChainDemo {}
