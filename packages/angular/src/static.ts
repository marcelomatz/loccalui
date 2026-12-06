// GERADO por packages/tools/gen-static.mjs a partir de STATIC_SPECS. Nao edite a mao.
import { ChangeDetectionStrategy, Component, ElementRef, Input, ViewEncapsulation, inject } from "@angular/core"
import "@loccal/ui/wc/static"
import { setProp, type LoccalLabels, type LoccalLocale } from "./shared.ts"

@Component({
  selector: "loccal-badge",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.variant]": "variant ?? null",
  },
})
export class LoccalBadgeComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning"
}

@Component({
  selector: "loccal-card",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.size]": "size ?? null",
  },
})
export class LoccalCardComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() size?: "default" | "sm"
}

@Component({
  selector: "loccal-label",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalLabelComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-separator",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.orientation]": "orientation ?? null",
    "[attr.decorative]": "decorative ? null : 'false'",
  },
})
export class LoccalSeparatorComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() orientation?: "horizontal" | "vertical"
  @Input() decorative = true
}

@Component({
  selector: "loccal-kbd",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalKbdComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-spinner",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.locale]": "locale ?? null",
  },
})
export class LoccalSpinnerComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() locale?: LoccalLocale
  @Input() set labels(v: LoccalLabels | undefined) {
    setProp(this.ref, "labels", v)
  }
}

@Component({
  selector: "loccal-skeleton",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSkeletonComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-breadcrumb",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalBreadcrumbComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pagination",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPaginationComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-timeline",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTimelineComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-scroll-area",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalScrollAreaComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-log-panel",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalLogPanelComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-hash-chain",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalHashChainComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-layout",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsLayoutComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-model-list",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalModelListComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-command-block",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCommandBlockComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-ai-panel",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAiPanelComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pane-tree",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPaneTreeComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-scrollable",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.variant]": "variant ?? null",
  },
})
export class LoccalScrollableComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() variant?: "thin" | "desktop" | "hidden" | "shadow" | "track"
}

@Component({
  selector: "loccal-split-button",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSplitButtonComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-container",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.size]": "size ?? null",
  },
})
export class LoccalContainerComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() size?: "default" | "sm" | "lg" | "full"
}

@Component({
  selector: "loccal-site-footer",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteFooterComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-hero",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.variant]": "variant ?? null",
  },
})
export class LoccalHeroComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() variant?: "centered" | "split"
}

@Component({
  selector: "loccal-feature-grid",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFeatureGridComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pricing",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPricingComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-cta",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCtaComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-testimonials",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTestimonialsComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-faq",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFaqComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-status-page",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStatusPageComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-docs-layout",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDocsLayoutComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-app-shell",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAppShellComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-desktop-shell",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDesktopShellComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-header",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteHeaderComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-sidebar",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.size]": "size ?? null",
  },
})
export class LoccalSidebarComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() size?: "default" | "rail"
}

@Component({
  selector: "loccal-settings-page",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsPageComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-auth-page",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAuthPageComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-stepper",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStepperComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-progress",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.value]": "value ?? null",
    "[attr.max]": "max ?? null",
  },
})
export class LoccalProgressComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() value?: number | null
  @Input() max?: number
}

@Component({
  selector: "loccal-alert",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.variant]": "variant ?? null",
  },
})
export class LoccalAlertComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() variant?: "default" | "destructive" | "success" | "warning"
}

@Component({
  selector: "loccal-avatar",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.size]": "size ?? null",
  },
})
export class LoccalAvatarComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() size?: "default" | "sm" | "lg"
}

@Component({
  selector: "loccal-empty",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalEmptyComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-stat",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStatComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-table",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTableComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-field",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFieldComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-input-group",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.orientation]": "orientation ?? null",
  },
})
export class LoccalInputGroupComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() orientation?: "horizontal" | "vertical"
}

@Component({
  selector: "loccal-button-group",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.orientation]": "orientation ?? null",
  },
})
export class LoccalButtonGroupComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() orientation?: "horizontal" | "vertical"
}

@Component({
  selector: "loccal-connection-status",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.variant]": "variant ?? null",
  },
})
export class LoccalConnectionStatusComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() variant?: "connected" | "connecting" | "disconnected" | "error"
}

@Component({
  selector: "loccal-metric-grid",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalMetricGridComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-window-frame",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalWindowFrameComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-card-header",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCardHeaderComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-card-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCardTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-card-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCardDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-card-action",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCardActionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-card-content",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCardContentComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-card-footer",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCardFooterComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-breadcrumb-list",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalBreadcrumbListComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-breadcrumb-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalBreadcrumbItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-breadcrumb-link",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalBreadcrumbLinkComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-breadcrumb-page",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalBreadcrumbPageComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-breadcrumb-separator",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalBreadcrumbSeparatorComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-breadcrumb-ellipsis",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalBreadcrumbEllipsisComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pagination-content",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPaginationContentComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pagination-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPaginationItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pagination-link",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPaginationLinkComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pagination-previous",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPaginationPreviousComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pagination-next",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPaginationNextComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pagination-ellipsis",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPaginationEllipsisComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-timeline-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTimelineItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-timeline-marker",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTimelineMarkerComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-timeline-content",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTimelineContentComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-timeline-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTimelineTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-timeline-time",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTimelineTimeComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-timeline-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTimelineDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-log-panel-toolbar",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalLogPanelToolbarComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-log-panel-lines",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalLogPanelLinesComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-log-panel-line",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalLogPanelLineComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-log-panel-time",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalLogPanelTimeComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-log-panel-level",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalLogPanelLevelComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-log-panel-message",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalLogPanelMessageComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-log-panel-empty",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalLogPanelEmptyComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-hash-chain-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalHashChainItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-hash-chain-label",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalHashChainLabelComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-hash-chain-hash",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalHashChainHashComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-layout-nav",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsLayoutNavComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-layout-content",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsLayoutContentComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-layout-section",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsLayoutSectionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-layout-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsLayoutTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-layout-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsLayoutDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-model-list-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalModelListItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-model-list-name",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalModelListNameComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-model-list-meta",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalModelListMetaComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-model-list-badge",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalModelListBadgeComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-command-block-header",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCommandBlockHeaderComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-command-block-prompt",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCommandBlockPromptComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-command-block-command",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCommandBlockCommandComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-command-block-output",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCommandBlockOutputComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-command-block-status",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCommandBlockStatusComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-ai-panel-header",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAiPanelHeaderComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-ai-panel-messages",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAiPanelMessagesComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-ai-panel-message",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAiPanelMessageComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-ai-panel-input",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAiPanelInputComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pane-tree-split",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPaneTreeSplitComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pane-tree-pane",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPaneTreePaneComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-container-section",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalContainerSectionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-container-main",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalContainerMainComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-container-aside",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalContainerAsideComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-container-header",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalContainerHeaderComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-container-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalContainerTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-container-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalContainerDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-container-actions",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalContainerActionsComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-footer-brand",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteFooterBrandComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-footer-columns",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteFooterColumnsComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-footer-column",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteFooterColumnComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-footer-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteFooterTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-footer-link",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteFooterLinkComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-footer-legal",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteFooterLegalComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-hero-badge",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalHeroBadgeComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-hero-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalHeroTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-hero-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalHeroDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-hero-actions",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalHeroActionsComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-hero-media",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalHeroMediaComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-feature-grid-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFeatureGridItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-feature-grid-icon",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFeatureGridIconComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-feature-grid-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFeatureGridTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-feature-grid-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFeatureGridDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pricing-plan",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPricingPlanComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pricing-name",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPricingNameComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pricing-price",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPricingPriceComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pricing-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPricingDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pricing-features",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPricingFeaturesComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pricing-feature",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPricingFeatureComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-pricing-action",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalPricingActionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-cta-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCtaTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-cta-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCtaDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-cta-actions",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalCtaActionsComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-testimonials-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTestimonialsItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-testimonials-quote",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTestimonialsQuoteComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-testimonials-author",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTestimonialsAuthorComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-testimonials-logos",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTestimonialsLogosComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-testimonials-logo",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTestimonialsLogoComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-faq-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFaqItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-faq-question",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFaqQuestionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-faq-answer",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFaqAnswerComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-status-page-icon",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStatusPageIconComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-status-page-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStatusPageTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-status-page-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStatusPageDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-status-page-actions",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStatusPageActionsComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-docs-layout-nav",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDocsLayoutNavComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-docs-layout-article",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDocsLayoutArticleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-docs-layout-toc",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDocsLayoutTocComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-docs-layout-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDocsLayoutTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-docs-layout-link",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDocsLayoutLinkComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-app-shell-sidebar",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAppShellSidebarComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-app-shell-topbar",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAppShellTopbarComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-app-shell-content",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAppShellContentComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-desktop-shell-titlebar",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDesktopShellTitlebarComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-desktop-shell-ribbon",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDesktopShellRibbonComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-desktop-shell-body",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDesktopShellBodyComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-desktop-shell-statusbar",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalDesktopShellStatusbarComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-header-brand",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteHeaderBrandComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-header-nav",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteHeaderNavComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-header-link",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteHeaderLinkComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-site-header-actions",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSiteHeaderActionsComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-sidebar-group",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSidebarGroupComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-sidebar-label",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSidebarLabelComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-sidebar-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSidebarItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-sidebar-footer",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSidebarFooterComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-page-nav",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsPageNavComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-page-section",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsPageSectionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-page-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsPageTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-page-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsPageDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-settings-page-footer",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalSettingsPageFooterComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-auth-page-card",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAuthPageCardComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-auth-page-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAuthPageTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-auth-page-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAuthPageDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-auth-page-form",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAuthPageFormComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-auth-page-footer",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAuthPageFooterComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-stepper-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.state]": "state ?? null",
  },
})
export class LoccalStepperItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)
  @Input() state?: "complete" | "current" | "upcoming"
}

@Component({
  selector: "loccal-stepper-indicator",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStepperIndicatorComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-stepper-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStepperTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-stepper-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStepperDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-alert-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAlertTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-alert-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAlertDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-avatar-fallback",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalAvatarFallbackComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-empty-header",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalEmptyHeaderComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-empty-media",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalEmptyMediaComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-empty-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalEmptyTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-empty-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalEmptyDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-empty-content",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalEmptyContentComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-stat-label",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStatLabelComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-stat-value",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStatValueComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-stat-delta",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStatDeltaComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-stat-hint",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalStatHintComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-table-header",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTableHeaderComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-table-body",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTableBodyComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-table-footer",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTableFooterComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-table-row",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTableRowComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-table-head",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTableHeadComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-table-cell",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTableCellComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-table-caption",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalTableCaptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-field-label",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFieldLabelComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-field-description",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFieldDescriptionComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-field-error",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalFieldErrorComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-input-group-addon",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalInputGroupAddonComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-metric-grid-item",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalMetricGridItemComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-window-frame-titlebar",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalWindowFrameTitlebarComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-window-frame-title",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalWindowFrameTitleComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-window-frame-actions",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalWindowFrameActionsComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

@Component({
  selector: "loccal-window-frame-body",
  standalone: true,
  template: "<ng-content />",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {},
})
export class LoccalWindowFrameBodyComponent {
  protected readonly ref = inject<ElementRef<HTMLElement>>(ElementRef)

}

/** Todos os componentes estaticos (onda 1). */
export const LOCCAL_STATIC_COMPONENTS = [
  LoccalBadgeComponent,
  LoccalCardComponent,
  LoccalLabelComponent,
  LoccalSeparatorComponent,
  LoccalKbdComponent,
  LoccalSpinnerComponent,
  LoccalSkeletonComponent,
  LoccalBreadcrumbComponent,
  LoccalPaginationComponent,
  LoccalTimelineComponent,
  LoccalScrollAreaComponent,
  LoccalLogPanelComponent,
  LoccalHashChainComponent,
  LoccalSettingsLayoutComponent,
  LoccalModelListComponent,
  LoccalCommandBlockComponent,
  LoccalAiPanelComponent,
  LoccalPaneTreeComponent,
  LoccalScrollableComponent,
  LoccalSplitButtonComponent,
  LoccalContainerComponent,
  LoccalSiteFooterComponent,
  LoccalHeroComponent,
  LoccalFeatureGridComponent,
  LoccalPricingComponent,
  LoccalCtaComponent,
  LoccalTestimonialsComponent,
  LoccalFaqComponent,
  LoccalStatusPageComponent,
  LoccalDocsLayoutComponent,
  LoccalAppShellComponent,
  LoccalDesktopShellComponent,
  LoccalSiteHeaderComponent,
  LoccalSidebarComponent,
  LoccalSettingsPageComponent,
  LoccalAuthPageComponent,
  LoccalStepperComponent,
  LoccalProgressComponent,
  LoccalAlertComponent,
  LoccalAvatarComponent,
  LoccalEmptyComponent,
  LoccalStatComponent,
  LoccalTableComponent,
  LoccalFieldComponent,
  LoccalInputGroupComponent,
  LoccalButtonGroupComponent,
  LoccalConnectionStatusComponent,
  LoccalMetricGridComponent,
  LoccalWindowFrameComponent,
  LoccalCardHeaderComponent,
  LoccalCardTitleComponent,
  LoccalCardDescriptionComponent,
  LoccalCardActionComponent,
  LoccalCardContentComponent,
  LoccalCardFooterComponent,
  LoccalBreadcrumbListComponent,
  LoccalBreadcrumbItemComponent,
  LoccalBreadcrumbLinkComponent,
  LoccalBreadcrumbPageComponent,
  LoccalBreadcrumbSeparatorComponent,
  LoccalBreadcrumbEllipsisComponent,
  LoccalPaginationContentComponent,
  LoccalPaginationItemComponent,
  LoccalPaginationLinkComponent,
  LoccalPaginationPreviousComponent,
  LoccalPaginationNextComponent,
  LoccalPaginationEllipsisComponent,
  LoccalTimelineItemComponent,
  LoccalTimelineMarkerComponent,
  LoccalTimelineContentComponent,
  LoccalTimelineTitleComponent,
  LoccalTimelineTimeComponent,
  LoccalTimelineDescriptionComponent,
  LoccalLogPanelToolbarComponent,
  LoccalLogPanelLinesComponent,
  LoccalLogPanelLineComponent,
  LoccalLogPanelTimeComponent,
  LoccalLogPanelLevelComponent,
  LoccalLogPanelMessageComponent,
  LoccalLogPanelEmptyComponent,
  LoccalHashChainItemComponent,
  LoccalHashChainLabelComponent,
  LoccalHashChainHashComponent,
  LoccalSettingsLayoutNavComponent,
  LoccalSettingsLayoutContentComponent,
  LoccalSettingsLayoutSectionComponent,
  LoccalSettingsLayoutTitleComponent,
  LoccalSettingsLayoutDescriptionComponent,
  LoccalModelListItemComponent,
  LoccalModelListNameComponent,
  LoccalModelListMetaComponent,
  LoccalModelListBadgeComponent,
  LoccalCommandBlockHeaderComponent,
  LoccalCommandBlockPromptComponent,
  LoccalCommandBlockCommandComponent,
  LoccalCommandBlockOutputComponent,
  LoccalCommandBlockStatusComponent,
  LoccalAiPanelHeaderComponent,
  LoccalAiPanelMessagesComponent,
  LoccalAiPanelMessageComponent,
  LoccalAiPanelInputComponent,
  LoccalPaneTreeSplitComponent,
  LoccalPaneTreePaneComponent,
  LoccalContainerSectionComponent,
  LoccalContainerMainComponent,
  LoccalContainerAsideComponent,
  LoccalContainerHeaderComponent,
  LoccalContainerTitleComponent,
  LoccalContainerDescriptionComponent,
  LoccalContainerActionsComponent,
  LoccalSiteFooterBrandComponent,
  LoccalSiteFooterColumnsComponent,
  LoccalSiteFooterColumnComponent,
  LoccalSiteFooterTitleComponent,
  LoccalSiteFooterLinkComponent,
  LoccalSiteFooterLegalComponent,
  LoccalHeroBadgeComponent,
  LoccalHeroTitleComponent,
  LoccalHeroDescriptionComponent,
  LoccalHeroActionsComponent,
  LoccalHeroMediaComponent,
  LoccalFeatureGridItemComponent,
  LoccalFeatureGridIconComponent,
  LoccalFeatureGridTitleComponent,
  LoccalFeatureGridDescriptionComponent,
  LoccalPricingPlanComponent,
  LoccalPricingNameComponent,
  LoccalPricingPriceComponent,
  LoccalPricingDescriptionComponent,
  LoccalPricingFeaturesComponent,
  LoccalPricingFeatureComponent,
  LoccalPricingActionComponent,
  LoccalCtaTitleComponent,
  LoccalCtaDescriptionComponent,
  LoccalCtaActionsComponent,
  LoccalTestimonialsItemComponent,
  LoccalTestimonialsQuoteComponent,
  LoccalTestimonialsAuthorComponent,
  LoccalTestimonialsLogosComponent,
  LoccalTestimonialsLogoComponent,
  LoccalFaqItemComponent,
  LoccalFaqQuestionComponent,
  LoccalFaqAnswerComponent,
  LoccalStatusPageIconComponent,
  LoccalStatusPageTitleComponent,
  LoccalStatusPageDescriptionComponent,
  LoccalStatusPageActionsComponent,
  LoccalDocsLayoutNavComponent,
  LoccalDocsLayoutArticleComponent,
  LoccalDocsLayoutTocComponent,
  LoccalDocsLayoutTitleComponent,
  LoccalDocsLayoutLinkComponent,
  LoccalAppShellSidebarComponent,
  LoccalAppShellTopbarComponent,
  LoccalAppShellContentComponent,
  LoccalDesktopShellTitlebarComponent,
  LoccalDesktopShellRibbonComponent,
  LoccalDesktopShellBodyComponent,
  LoccalDesktopShellStatusbarComponent,
  LoccalSiteHeaderBrandComponent,
  LoccalSiteHeaderNavComponent,
  LoccalSiteHeaderLinkComponent,
  LoccalSiteHeaderActionsComponent,
  LoccalSidebarGroupComponent,
  LoccalSidebarLabelComponent,
  LoccalSidebarItemComponent,
  LoccalSidebarFooterComponent,
  LoccalSettingsPageNavComponent,
  LoccalSettingsPageSectionComponent,
  LoccalSettingsPageTitleComponent,
  LoccalSettingsPageDescriptionComponent,
  LoccalSettingsPageFooterComponent,
  LoccalAuthPageCardComponent,
  LoccalAuthPageTitleComponent,
  LoccalAuthPageDescriptionComponent,
  LoccalAuthPageFormComponent,
  LoccalAuthPageFooterComponent,
  LoccalStepperItemComponent,
  LoccalStepperIndicatorComponent,
  LoccalStepperTitleComponent,
  LoccalStepperDescriptionComponent,
  LoccalAlertTitleComponent,
  LoccalAlertDescriptionComponent,
  LoccalAvatarFallbackComponent,
  LoccalEmptyHeaderComponent,
  LoccalEmptyMediaComponent,
  LoccalEmptyTitleComponent,
  LoccalEmptyDescriptionComponent,
  LoccalEmptyContentComponent,
  LoccalStatLabelComponent,
  LoccalStatValueComponent,
  LoccalStatDeltaComponent,
  LoccalStatHintComponent,
  LoccalTableHeaderComponent,
  LoccalTableBodyComponent,
  LoccalTableFooterComponent,
  LoccalTableRowComponent,
  LoccalTableHeadComponent,
  LoccalTableCellComponent,
  LoccalTableCaptionComponent,
  LoccalFieldLabelComponent,
  LoccalFieldDescriptionComponent,
  LoccalFieldErrorComponent,
  LoccalInputGroupAddonComponent,
  LoccalMetricGridItemComponent,
  LoccalWindowFrameTitlebarComponent,
  LoccalWindowFrameTitleComponent,
  LoccalWindowFrameActionsComponent,
  LoccalWindowFrameBodyComponent,
] as const
