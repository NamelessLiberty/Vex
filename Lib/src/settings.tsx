"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconSettings } from "@NamelessLiberty/hephaestus"
import type { AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

function VexGeneralSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Vex Settings</CardTitle>
        <CardDescription>Configure preferences for Vex.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        No Vex-specific settings configured yet.
      </CardContent>
    </Card>
  )
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: VexGeneralSettings,
  },
]

export default settingsTabs
