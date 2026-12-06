import { Component } from "@angular/core"
import { LoccalSettingsPageComponent, LoccalSettingsPageDescriptionComponent, LoccalSettingsPageFooterComponent, LoccalSettingsPageSectionComponent, LoccalSettingsPageTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-settings-page-demo",
  imports: [LoccalSettingsPageComponent, LoccalSettingsPageDescriptionComponent, LoccalSettingsPageFooterComponent, LoccalSettingsPageSectionComponent, LoccalSettingsPageTitleComponent],
  template: `
    <loccal-settings-page>
      <loccal-settings-page-section><loccal-settings-page-title>Perfil</loccal-settings-page-title><loccal-settings-page-description>Dados publicos.</loccal-settings-page-description></loccal-settings-page-section>
      <loccal-settings-page-footer>Salvar</loccal-settings-page-footer>
    </loccal-settings-page>
  `,
})
export class SettingsPageDemo {}
