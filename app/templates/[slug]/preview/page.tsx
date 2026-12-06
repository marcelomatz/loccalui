import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { TemplateRender } from "@/components/site/template-frame"
import { getTemplate, templates } from "@/lib/templates"

export const metadata: Metadata = { title: "Pré-visualização", robots: { index: false } }

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }))
}

export default async function TemplatePreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const t = getTemplate(slug)
  if (!t) notFound()
  return <TemplateRender file={t.file} />
}
