// Textos padrao por componente e idioma. Todo texto visivel vem daqui ou da prop `labels`.
import { pick, type Locale } from "./i18n.ts"

export const DIALOG_LABELS = {
  "pt-BR": { close: "Fechar" },
  "en-US": { close: "Close" },
  "es-ES": { close: "Cerrar" },
} as const
export type DialogLabels = { close: string }

export const SELECT_LABELS = {
  "pt-BR": { placeholder: "Selecione", empty: "Sem opções" },
  "en-US": { placeholder: "Select", empty: "No options" },
  "es-ES": { placeholder: "Seleccione", empty: "Sin opciones" },
} as const
export type SelectLabels = { placeholder: string; empty: string }

export const TABS_LABELS = {
  "pt-BR": { tabs: "Abas" },
  "en-US": { tabs: "Tabs" },
  "es-ES": { tabs: "Pestañas" },
} as const
export type TabsLabels = { tabs: string }

export const TERMINAL_TABS_LABELS = {
  "pt-BR": { tabs: "Abas do terminal", new: "Nova aba", close: "Fechar aba", rename: "Renomear aba" },
  "en-US": { tabs: "Terminal tabs", new: "New tab", close: "Close tab", rename: "Rename tab" },
  "es-ES": { tabs: "Pestañas del terminal", new: "Nueva pestaña", close: "Cerrar pestaña", rename: "Renombrar pestaña" },
} as const
export type TerminalTabsLabels = { tabs: string; new: string; close: string; rename: string }

export const STATUS_BAR_LABELS = {
  "pt-BR": { statusBar: "Barra de status" },
  "en-US": { statusBar: "Status bar" },
  "es-ES": { statusBar: "Barra de estado" },
} as const
export type StatusBarLabels = { statusBar: string }

export const BUTTON_LABELS = {
  "pt-BR": { loading: "Carregando" },
  "en-US": { loading: "Loading" },
  "es-ES": { loading: "Cargando" },
} as const
export type ButtonLabels = { loading: string }

type Table = Record<Locale, Record<string, string>>
export type LabelsOf<T extends Table> = { -readonly [K in keyof T["pt-BR"]]: string }

/** Defaults do idioma mesclados com `labels` do usuario (parcial). */
export function resolveLabels<T extends Table>(table: T, locale: Locale, labels?: Partial<LabelsOf<T>>): LabelsOf<T> {
  return { ...(pick(locale, table) as LabelsOf<T>), ...labels }
}

export const SPINNER_LABELS = {
  "pt-BR": { loading: "Carregando" },
  "en-US": { loading: "Loading" },
  "es-ES": { loading: "Cargando" },
} as const
export type SpinnerLabels = { loading: string }

export const BREADCRUMB_LABELS = {
  "pt-BR": { breadcrumb: "Trilha de navegação" },
  "en-US": { breadcrumb: "Breadcrumb" },
  "es-ES": { breadcrumb: "Ruta de navegación" },
} as const
export type BreadcrumbLabels = { breadcrumb: string }

export const PAGINATION_LABELS = {
  "pt-BR": { pagination: "Paginação" },
  "en-US": { pagination: "Pagination" },
  "es-ES": { pagination: "Paginación" },
} as const
export type PaginationLabels = { pagination: string }

export const TOAST_LABELS = {
  "pt-BR": { region: "Notificações", dismiss: "Dispensar" },
  "en-US": { region: "Notifications", dismiss: "Dismiss" },
  "es-ES": { region: "Notificaciones", dismiss: "Descartar" },
} as const
export type ToastLabels = { region: string; dismiss: string }

export const NUMBER_FIELD_LABELS = {
  "pt-BR": { increase: "Aumentar", decrease: "Diminuir" },
  "en-US": { increase: "Increase", decrease: "Decrease" },
  "es-ES": { increase: "Aumentar", decrease: "Disminuir" },
} as const
export type NumberFieldLabels = { increase: string; decrease: string }
