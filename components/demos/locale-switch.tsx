"use client"

import { LocaleSwitch } from "@/components/ui/locale-switch"
import { LocaleProvider, pick, useLocale } from "@/lib/i18n"

function Sample() {
  const { locale } = useLocale()
  return (
    <p className="text-sm">
      {pick(locale, { "pt-BR": "Olá, mundo", "en-US": "Hello, world", "es-ES": "Hola, mundo" })}
    </p>
  )
}

export default function LocaleSwitchDemo() {
  return (
    <LocaleProvider>
      <div className="flex items-center gap-4">
        <LocaleSwitch />
        <Sample />
      </div>
    </LocaleProvider>
  )
}
