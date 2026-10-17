import { Label } from '@expo/ui/swift-ui'
import { foregroundStyle } from '@expo/ui/swift-ui/modifiers'

import { useSyncStatusDisplay } from './useSyncStatusDisplay'

/** Unobtrusive Saving / Saved / Offline label; renders nothing for guests. */
export default function SyncStatus() {
  const display = useSyncStatusDisplay()
  if (!display) return null

  return (
    <Label
      systemImage={display.icon}
      title={display.label}
      modifiers={[foregroundStyle(display.color)]}
    />
  )
}
