import { CopyButton } from "@/components/site/copy-button"
import { highlight } from "@/lib/highlight"
import { cn } from "@/lib/utils"

/**
 * Bloco de codigo. Em telas estreitas as linhas quebram (sem rolagem horizontal da pagina);
 * a partir de `md` a rolagem horizontal fica restrita ao proprio bloco, com barra fina.
 */
export async function CodeBlock({
  code,
  lang = "tsx",
  title,
  className,
}: {
  code: string
  lang?: string
  title?: string
  className?: string
}) {
  const html = await highlight(code.trim(), lang)
  return (
    <div className={cn("min-w-0 max-w-full overflow-hidden rounded-xl bg-card shadow-surface", className)}>
      {title && (
        <div className="flex h-10 items-center justify-between gap-2 border-b pr-1.5 pl-4">
          <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">{title}</span>
          <CopyButton value={code.trim()} />
        </div>
      )}
      <div className="relative">
        {!title && <CopyButton value={code.trim()} className="absolute top-2 right-2" />}
        <div
          role="region"
          aria-label={title ?? "Código"}
          tabIndex={0}
          className="max-h-[32rem] max-w-full overflow-auto p-4 font-mono text-[13px] leading-relaxed scrollbar-thin outline-none focus-visible:ring-2 focus-visible:ring-ring/60 max-md:[&_code]:grid-cols-[minmax(0,1fr)] max-md:[&_pre]:break-words max-md:[&_pre]:whitespace-pre-wrap [&_pre]:outline-none"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  )
}
