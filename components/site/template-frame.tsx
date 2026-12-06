"use client"

import * as React from "react"
import { MonitorIcon, SmartphoneIcon } from "@/components/ui/icons"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { templateComponents } from "@/components/templates"
import { cn } from "@/lib/utils"

export function TemplateRender({ file }: { file: string }) {
  const Template = templateComponents[file]
  return Template ? <Template /> : null
}

/** Pre-visualizacao ao vivo em iframe (media queries reais), com alternancia desktop/mobile. */
export function TemplateFrame({ slug, name, mobile, labels }: { slug: string; name: string; mobile: boolean; labels: { desktop: string; mobile: string; frame: string } }) {
  const [view, setView] = React.useState<"desktop" | "mobile">("desktop")
  return (
    <div className="flex min-w-0 flex-col gap-3">
      {mobile ? (
        <Tabs value={view} onValueChange={(v) => setView(v as "desktop" | "mobile")}>
          <TabsList>
            <TabsTrigger value="desktop"><MonitorIcon />{labels.desktop}</TabsTrigger>
            <TabsTrigger value="mobile"><SmartphoneIcon />{labels.mobile}</TabsTrigger>
          </TabsList>
        </Tabs>
      ) : null}
      <div className="flex min-w-0 justify-center rounded-xl bg-canvas p-2 shadow-[inset_0_0_0_1px_var(--hairline)] sm:p-4">
        <iframe
          key={view}
          title={`${labels.frame}: ${name}`}
          src={`/templates/${slug}/preview`}
          loading="lazy"
          className={cn("h-[40rem] max-w-full rounded-lg bg-background shadow-floating", view === "mobile" ? "w-[375px]" : "w-full")}
        />
      </div>
    </div>
  )
}

/** Miniatura escalada de um modelo (iframe 1280x800 reduzido para caber na largura do cartao). */
export function TemplateThumb({ slug, name }: { slug: string; name: string }) {
  const box = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState(0.25)
  React.useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1280))
    ro.observe(el)
    setScale(el.clientWidth / 1280)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} className="relative aspect-[16/10] w-full overflow-hidden bg-background">
      <iframe
        title={name}
        src={`/templates/${slug}/preview`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-[800px] w-[1280px] origin-top-left border-0"
        style={{ transform: `scale(${scale})` }}
      />
    </div>
  )
}
