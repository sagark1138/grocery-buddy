import { useValue } from '@legendapp/state/react'
import { useEffect, useRef, useState } from 'react'

import { dismissHud, hud$, type HudMessage } from '@/core/store/hud.store'

// Matches the exit animation so the next HUD never appears while the previous is leaving.
export const HUD_EXIT_MS = 180

export function useHudPresenter() {
  const current = useValue(hud$.current)
  const [shown, setShown] = useState<HudMessage | null>(current)
  const shownKey = useRef<string | undefined>(current?.key)

  useEffect(() => {
    if (!shownKey.current || current?.key === shownKey.current) {
      shownKey.current = current?.key
      setShown(current)
      return
    }

    shownKey.current = undefined
    setShown(null)
    const id = setTimeout(() => {
      shownKey.current = current?.key
      setShown(current)
    }, HUD_EXIT_MS)
    return () => clearTimeout(id)
  }, [current])

  return {
    hud: shown,
    dismiss: () => {
      if (shown) dismissHud(shown.key)
    },
  }
}
