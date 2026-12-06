"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type AuthMode = "signin" | "signup" | "forgot"

type AuthLabels = {
  title: Record<AuthMode, string>
  description: Record<AuthMode, string>
  name: string
  email: string
  password: string
  submit: Record<AuthMode, string>
  forgot: string
  switchPrompt: Record<AuthMode, string>
  switchAction: Record<AuthMode, string>
}

const DEFAULT_LABELS: AuthLabels = {
  title: { signin: "Entrar", signup: "Criar conta", forgot: "Recuperar acesso" },
  description: { signin: "Use seu e-mail e senha.", signup: "Leva menos de um minuto.", forgot: "Enviaremos um link para redefinir a senha." },
  name: "Nome",
  email: "E-mail",
  password: "Senha",
  submit: { signin: "Entrar", signup: "Criar conta", forgot: "Enviar link" },
  forgot: "Esqueci a senha",
  switchPrompt: { signin: "Não tem conta?", signup: "Já tem conta?", forgot: "Lembrou a senha?" },
  switchAction: { signin: "Criar conta", signup: "Entrar", forgot: "Entrar" },
}

type AuthPageProps = {
  mode?: AuthMode
  onModeChange?: (mode: AuthMode) => void
  onSubmit?: (mode: AuthMode, data: { name: string; email: string; password: string }) => void
  brand?: React.ReactNode
  /** Painel decorativo a direita (apenas lg+). */
  aside?: React.ReactNode
  /** Provedores sociais ou SSO acima do formulario. */
  providers?: React.ReactNode
  labels?: Partial<AuthLabels>
  className?: string
}

/** Pagina de autenticacao com entrar, criar conta e recuperar acesso. */
function AuthPage({ mode = "signin", onModeChange, onSubmit, brand, aside, providers, labels, className }: AuthPageProps) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const [state, setState] = React.useState<AuthMode>(mode)
  const current = onModeChange ? mode : state
  const go = (m: AuthMode) => (onModeChange ? onModeChange(m) : setState(m))
  const [data, setData] = React.useState({ name: "", email: "", password: "" })
  return (
    <div data-slot="auth-page" className={cn("grid min-h-full w-full min-w-0 bg-background lg:grid-cols-2", className)}>
      <div className="flex min-w-0 flex-col justify-center gap-8 px-6 py-10 sm:px-12">
        {brand ? <div>{brand}</div> : null}
        <form
          className="flex w-full max-w-sm flex-col gap-6"
          onSubmit={(e) => {
            e.preventDefault()
            onSubmit?.(current, data)
          }}
        >
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl font-semibold tracking-tight">{l.title[current]}</h1>
            <p className="text-sm text-muted-foreground">{l.description[current]}</p>
          </div>
          {current !== "forgot" ? providers : null}
          <FieldGroup>
            {current === "signup" ? (
              <Field>
                <FieldLabel htmlFor="auth-name">{l.name}</FieldLabel>
                <Input id="auth-name" autoComplete="name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} />
              </Field>
            ) : null}
            <Field>
              <FieldLabel htmlFor="auth-email">{l.email}</FieldLabel>
              <Input id="auth-email" type="email" autoComplete="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
            </Field>
            {current !== "forgot" ? (
              <Field>
                <div className="flex items-center justify-between">
                  <FieldLabel htmlFor="auth-password">{l.password}</FieldLabel>
                  {current === "signin" ? (
                    <button type="button" onClick={() => go("forgot")} className="text-xs text-muted-foreground hover:text-foreground">{l.forgot}</button>
                  ) : null}
                </div>
                <Input id="auth-password" type="password" autoComplete={current === "signin" ? "current-password" : "new-password"} value={data.password} onChange={(e) => setData({ ...data, password: e.target.value })} />
              </Field>
            ) : null}
          </FieldGroup>
          <Button type="submit" size="lg">{l.submit[current]}</Button>
          <FieldDescription className="text-center">
            {l.switchPrompt[current]}{" "}
            <button type="button" onClick={() => go(current === "signin" ? "signup" : "signin")} className="font-medium text-foreground underline-offset-4 hover:underline">
              {l.switchAction[current]}
            </button>
          </FieldDescription>
        </form>
      </div>
      {aside ? <div className="hidden min-w-0 border-l bg-canvas lg:flex lg:items-center lg:justify-center lg:p-12">{aside}</div> : null}
    </div>
  )
}

export { AuthPage }
export type { AuthMode, AuthLabels }
