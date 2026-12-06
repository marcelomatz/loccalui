import { ElementRef } from "@angular/core"

/** Textos do componente (parcial), por idioma resolvido pelo @loccal/core. */
export type LoccalLabels = Record<string, string>
export type LoccalLocale = "pt-BR" | "en-US" | "es-ES"

/** Escreve uma propriedade no custom element (objetos e arrays nao cabem em atributos). */
export function setProp<T extends HTMLElement>(ref: ElementRef<T>, name: string, value: unknown): void {
  ;(ref.nativeElement as unknown as Record<string, unknown>)[name] = value
}

/** Atributo booleano: presente (vazio) quando verdadeiro, ausente quando falso. */
export const flag = (v: boolean | null | undefined): "" | null => (v ? "" : null)

/** Corpo (detail) de um CustomEvent emitido pelos elementos Loccal. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const detail = (e: Event): any => (e as CustomEvent).detail
