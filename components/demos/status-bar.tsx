"use client"

import { GitBranchIcon, WifiIcon } from "@/components/ui/icons"
import { StatusBar, StatusBarItem, StatusBarSpacer, StatusDot } from "@/components/ui/status-bar"

export default function StatusBarDemo() {
  return (
    <div className="w-full overflow-hidden rounded-lg shadow-surface">
      <div className="h-24 bg-background" />
      <StatusBar>
        <StatusBarItem tone="brand"><GitBranchIcon />main</StatusBarItem>
        <StatusBarItem><StatusDot />Sincronizado</StatusBarItem>
        <StatusBarSpacer />
        <StatusBarItem>Ln 42, Col 18</StatusBarItem>
        <StatusBarItem>UTF-8</StatusBarItem>
        <StatusBarItem tone="success"><WifiIcon />18 ms</StatusBarItem>
      </StatusBar>
    </div>
  )
}
