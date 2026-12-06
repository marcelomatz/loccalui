"use client"

import { Dropzone } from "@/components/ui/dropzone"

export default function DropzoneDemo() {
  return (
    <div className="w-full max-w-md">
      <Dropzone accept="image/*,.pdf" maxSizeMb={10} hint="PNG, JPG ou PDF · até 10 MB" />
    </div>
  )
}
