import { Component } from "@angular/core"
import { LoccalSettingsLayoutComponent, LoccalSettingsLayoutContentComponent, LoccalSettingsLayoutDescriptionComponent, LoccalSettingsLayoutNavComponent, LoccalSettingsLayoutSectionComponent, LoccalSettingsLayoutTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-settings-layout-demo",
  imports: [LoccalSettingsLayoutComponent, LoccalSettingsLayoutContentComponent, LoccalSettingsLayoutDescriptionComponent, LoccalSettingsLayoutNavComponent, LoccalSettingsLayoutSectionComponent, LoccalSettingsLayoutTitleComponent],
  template: `
    <loccal-settings-layout>
      <loccal-settings-layout-nav>Geral</loccal-settings-layout-nav>
      <loccal-settings-layout-content>
        <loccal-settings-layout-section><loccal-settings-layout-title>Aparência</loccal-settings-layout-title><loccal-settings-layout-description>Tema e densidade.</loccal-settings-layout-description></loccal-settings-layout-section>
      </loccal-settings-layout-content>
    </loccal-settings-layout>
  `,
})
export class SettingsLayoutDemo {}
