import { defineComponent, h, type PropType } from "vue"
import { DEFAULT_LOCALE, getPartProps, getStaticProps, progressIndicatorStyle, STATIC_SPECS, type Locale, type SpinnerLabels, type StaticSlug } from "@loccal/core"
import { toVueProps, useLocale } from "./shared.ts"

/** Componente raiz de um slug estatico (`<Badge variant>`, `<Progress :value>`...). */
export function root(slug: StaticSlug, name: string) {
  const tag = STATIC_SPECS[slug].tag
  return defineComponent({
    name,
    props: {
      variant: String,
      size: String,
      orientation: String as PropType<"horizontal" | "vertical">,
      decorative: { type: Boolean, default: undefined },
      value: { type: Number as PropType<number | null>, default: undefined },
      max: Number,
      labels: Object as PropType<Partial<SpinnerLabels>>,
      locale: String as PropType<Locale>,
    },
    setup(props, { slots }) {
      const locale = useLocale(() => props.locale)
      return () => {
        const attrs = getStaticProps(slug, { variant: props.variant, size: props.size, orientation: props.orientation, decorative: props.decorative, value: props.value, max: props.max, labels: props.labels, locale: locale.value ?? DEFAULT_LOCALE })
        if (slug === "progress") return h(tag, toVueProps(attrs), [h("div", { ...toVueProps(getPartProps("progress", "indicator")), style: progressIndicatorStyle(props.value, props.max) })])
        return h(tag, toVueProps(attrs), slots.default?.())
      }
    },
  })
}

/** Parte de um componente (`CardHeader`, `TableRow`...). */
export function part(slug: StaticSlug, partName: string, name: string) {
  const tag = (STATIC_SPECS[slug] as { parts: Record<string, { tag: string }> }).parts[partName]!.tag
  return defineComponent({
    name,
    props: { state: String },
    setup(props, { slots }) {
      return () => h(tag, toVueProps(getPartProps(slug, partName, { state: props.state })), slots.default?.())
    },
  })
}
