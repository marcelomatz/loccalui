import { Component } from "@angular/core"
import { LoccalAvatarComponent, LoccalAvatarFallbackComponent, LoccalAvatarImageComponent } from "@loccal/angular"

@Component({
  selector: "app-avatar-demo",
  imports: [LoccalAvatarComponent, LoccalAvatarFallbackComponent, LoccalAvatarImageComponent],
  template: `
    <loccal-avatar>
      <loccal-avatar-image src="/avatar.png" alt="Ana"></loccal-avatar-image>
      <loccal-avatar-fallback>AN</loccal-avatar-fallback>
    </loccal-avatar>
  `,
})
export class AvatarDemo {}
