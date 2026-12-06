"use client"

import * as React from "react"
import { toast } from "sonner"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Skeleton } from "@/components/ui/skeleton"
import { LOCALES, type Locale } from "@/lib/i18n-core"
import { patternCopy } from "@/lib/patterns-copy"
import { cn } from "@/lib/utils"

const demoItems = ["Atelier Nord", "Loccal Hub", "Orbit", "Northwind", "Harbor", "Lumen"]

export function PatternsDemo() {
  const [locale, setLocale] = React.useState<Locale>("pt-BR")
  const t = patternCopy[locale]
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)
  const [q, setQ] = React.useState("")
  const [state, setState] = React.useState<"empty" | "loading" | "error">("empty")
  const summaryRef = React.useRef<HTMLDivElement>(null)

  const errors = { name: name.trim() ? "" : t.form.errRequired, email: /^\S+@\S+\.\S+$/.test(email) ? "" : t.form.errEmail }
  const count = Object.values(errors).filter(Boolean).length
  const results = demoItems.filter((i) => i.toLowerCase().includes(q.trim().toLowerCase()))

  React.useEffect(() => {
    if (submitted && count > 0) summaryRef.current?.focus()
  }, [submitted, count])

  return (
    <div lang={locale} className="flex flex-col gap-8">
      <div role="radiogroup" aria-label="Idioma da demonstração" className="inline-flex w-fit items-center rounded-md bg-muted p-0.5 font-mono text-xs">
        {LOCALES.map((l) => (
          <button
            key={l.id}
            type="button"
            role="radio"
            aria-checked={locale === l.id}
            onClick={() => setLocale(l.id)}
            className={cn("h-7 rounded px-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50", locale === l.id ? "bg-card text-foreground shadow-surface" : "text-muted-foreground hover:text-foreground")}
          >
            {l.short}
          </button>
        ))}
      </div>

      <section aria-labelledby="pd-form" className="flex flex-col gap-3">
        <h3 id="pd-form" className="text-sm font-medium">{t.form.title}</h3>
        <form
          noValidate
          className="flex max-w-sm flex-col gap-3 rounded-xl bg-card p-4 shadow-surface"
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
            if (count === 0) toast.success(t.form.saved)
          }}
        >
          {submitted && count > 0 && (
            <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-lg bg-muted px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50">{t.form.summary(count)}</div>
          )}
          <FieldGroup>
            <Field data-invalid={submitted && !!errors.name ? true : undefined}>
              <FieldLabel htmlFor="pd-name">{t.form.name}</FieldLabel>
              <Input id="pd-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={submitted && !!errors.name} aria-describedby="pd-name-err" autoComplete="off" />
              <div id="pd-name-err">{submitted && errors.name && <FieldError>{errors.name}</FieldError>}</div>
            </Field>
            <Field data-invalid={submitted && !!errors.email ? true : undefined}>
              <FieldLabel htmlFor="pd-email">{t.form.email}</FieldLabel>
              <Input id="pd-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={submitted && !!errors.email} aria-describedby="pd-email-err" autoComplete="off" />
              <div id="pd-email-err">{submitted && errors.email && <FieldError>{errors.email}</FieldError>}</div>
            </Field>
          </FieldGroup>
          <Button type="submit" className="self-start">{t.form.submit}</Button>
        </form>
      </section>

      <section aria-labelledby="pd-states" className="flex flex-col gap-3">
        <h3 id="pd-states" className="text-sm font-medium">Estados: vazio, carregando e erro</h3>
        <div role="group" aria-label="Estado" className="flex gap-2">
          {(["empty", "loading", "error"] as const).map((s) => (
            <Button key={s} size="sm" variant={state === s ? "default" : "outline"} aria-pressed={state === s} onClick={() => setState(s)}>{s}</Button>
          ))}
        </div>
        <div className="max-w-md rounded-xl border border-dashed p-2">
          {state === "empty" && (
            <Empty>
              <EmptyHeader><EmptyTitle>{t.states.emptyTitle}</EmptyTitle><EmptyDescription>{t.states.emptyBody}</EmptyDescription></EmptyHeader>
              <EmptyContent><Button>{t.states.emptyAction}</Button></EmptyContent>
            </Empty>
          )}
          {state === "loading" && (
            <div role="status" aria-live="polite" aria-busy="true" className="flex flex-col gap-2 p-4">
              <span className="sr-only">{t.states.loading}</span>
              <Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-1/2" />
            </div>
          )}
          {state === "error" && (
            <Alert variant="destructive" role="alert">
              <AlertTitle>{t.states.errorTitle}</AlertTitle>
              <AlertDescription>{t.states.errorBody}</AlertDescription>
              <Button size="sm" variant="outline" className="mt-2 w-fit" onClick={() => setState("loading")}>{t.states.retry}</Button>
            </Alert>
          )}
        </div>
      </section>

      <section aria-labelledby="pd-destructive" className="flex flex-col gap-3">
        <h3 id="pd-destructive" className="text-sm font-medium">{t.destructive.trigger}</h3>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive" className="w-fit" />}>{t.destructive.trigger}</AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{t.destructive.title}</AlertDialogTitle>
              <AlertDialogDescription>{t.destructive.body}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{t.destructive.cancel}</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={() => toast(t.destructive.done, { action: { label: t.toast.undo, onClick: () => toast.success(t.toast.saved) } })}>{t.destructive.confirm}</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>

      <section aria-labelledby="pd-toast" className="flex flex-col gap-3">
        <h3 id="pd-toast" className="text-sm font-medium">Notificações</h3>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => toast.success(t.toast.saved)}>{t.toast.saved}</Button>
          <Button variant="outline" onClick={() => toast.error(t.toast.failed)}>{t.toast.failed}</Button>
        </div>
      </section>

      <section aria-labelledby="pd-search" className="flex flex-col gap-3">
        <h3 id="pd-search" className="text-sm font-medium">{t.search.label}</h3>
        <div className="flex max-w-sm flex-col gap-2">
          <Input type="search" aria-label={t.search.label} placeholder={t.search.placeholder} value={q} onChange={(e) => setQ(e.target.value)} />
          <ul className="rounded-xl bg-card p-1 text-sm shadow-surface" aria-live="polite">
            {results.map((r) => <li key={r} className="rounded-md px-2 py-1.5">{r}</li>)}
            {results.length === 0 && <li className="px-2 py-1.5 text-muted-foreground">{t.search.empty(q)}. {t.search.hint}</li>}
          </ul>
        </div>
      </section>

      <section aria-labelledby="pd-keys" className="flex flex-col gap-3">
        <h3 id="pd-keys" className="text-sm font-medium">{t.shortcuts.title}</h3>
        <dl className="grid max-w-sm grid-cols-[1fr_auto] gap-x-6 gap-y-2 rounded-xl bg-card p-4 text-sm shadow-surface">
          {t.shortcuts.items.map((i) => (
            <React.Fragment key={i.label}>
              <dt className="text-muted-foreground">{i.label}</dt>
              <dd><KbdGroup>{i.keys.map((k) => <Kbd key={k}>{k}</Kbd>)}</KbdGroup></dd>
            </React.Fragment>
          ))}
        </dl>
      </section>
    </div>
  )
}
