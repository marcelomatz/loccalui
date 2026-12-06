"use client"

import * as React from "react"
import { ModelList, type ModelInfo } from "@/components/ui/model-list"

const models: ModelInfo[] = [
  { name: "qwen2.5-coder:7b", family: "qwen2", parameterSize: "7.6B", quantization: "Q4_K_M", sizeBytes: 4_683_087_332 },
  { name: "llama3.1:8b", family: "llama", parameterSize: "8.0B", quantization: "Q4_0", sizeBytes: 4_661_224_676 },
  { name: "phi3:mini", family: "phi3", parameterSize: "3.8B", quantization: "Q4_0", sizeBytes: 2_176_178_913 },
  { name: "nomic-embed-text:latest", family: "nomic-bert", parameterSize: "137M", quantization: "F16", sizeBytes: 274_302_450 },
]

export default function ModelListDemo() {
  const [enabled, setEnabled] = React.useState(["qwen2.5-coder:7b", "mistral:7b"])
  const [def, setDef] = React.useState<string | undefined>("qwen2.5-coder:7b")
  return (
    <div className="w-full max-w-xl">
      <ModelList models={models} enabled={enabled} defaultModel={def} onEnabledChange={setEnabled} onDefaultChange={setDef} />
    </div>
  )
}
