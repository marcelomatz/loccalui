import { createElement, type HTMLAttributes, type ReactNode } from "react"
import { componentName, DEFAULT_LOCALE, getPartProps, getStaticProps, progressIndicatorStyle, STATIC_SPECS, staticEntries, type Locale, type SpinnerLabels, type StaticSlug } from "@loccal/core"
import { toReactProps } from "./props.ts"

type VariantOf<S extends StaticSlug> = (typeof STATIC_SPECS)[S] extends { variants: readonly (infer V)[] } ? V : never
type SizeOf<S extends StaticSlug> = (typeof STATIC_SPECS)[S] extends { sizes: readonly (infer V)[] } ? V : never

export interface StaticProps<S extends StaticSlug = StaticSlug> extends HTMLAttributes<HTMLElement> {
  variant?: VariantOf<S>
  size?: SizeOf<S>
  orientation?: "horizontal" | "vertical"
  /** separator: `false` expoe role=separator (padrao: decorativo). */
  decorative?: boolean
  /** progress: valor atual; sem valor = indeterminado. */
  value?: number | null
  max?: number
  /** spinner: textos e idioma. */
  labels?: Partial<SpinnerLabels>
  locale?: Locale
  htmlFor?: string
  children?: ReactNode
}

export function root<S extends StaticSlug>(slug: S) {
  const tag = STATIC_SPECS[slug].tag
  return function Static({ variant, size, orientation, decorative, value, max, labels, locale = DEFAULT_LOCALE, children, ...rest }: StaticProps<S>) {
    const attrs = getStaticProps(slug, { variant: variant as string | undefined, size: size as string | undefined, orientation, decorative, value, max, labels, locale })
    const props = { ...rest, ...toReactProps(attrs) } as Record<string, unknown>
    if (slug === "progress") {
      const style = progressIndicatorStyle(value, max)
      return createElement(tag, props, createElement("div", { ...toReactProps(getPartProps("progress", "indicator")), style: style ? { width: style.slice(6) } : undefined }))
    }
    return createElement(tag, props, children)
  }
}

export type StaticPartProps = HTMLAttributes<HTMLElement> & { state?: string; href?: string; target?: string; rel?: string; dateTime?: string }

export function part(slug: StaticSlug, name: string) {
  const tag = (STATIC_SPECS[slug] as { parts: Record<string, { tag: string }> }).parts[name]!.tag
  return function StaticPart({ children, state, ...rest }: StaticPartProps) {
    return createElement(tag, { ...rest, ...toReactProps(getPartProps(slug, name, { state })) }, children)
  }
}

