import { observable } from '@legendapp/state'
import type { SymbolViewProps } from 'expo-symbols'

export interface HudMessage {
  key: string
  message: string
  icon: SymbolViewProps['name']
  /** Higher priority preempts the visible HUD; default 0. */
  priority?: number
  /** Auto-dismiss delay; omit for a HUD that stays until dismissed. */
  durationMs?: number
}

interface HudState {
  current: HudMessage | null
}

// Single visible slot: everything else waits in `queue`, so HUDs never overlap.
export const hud$ = observable<HudState>({ current: null })

let queue: HudMessage[] = []
let timer: ReturnType<typeof setTimeout> | null = null

const priorityOf = (hud: HudMessage) => hud.priority ?? 0

function clearTimer() {
  if (timer) clearTimeout(timer)
  timer = null
}

function present(hud: HudMessage) {
  clearTimer()
  hud$.current.set(hud)
  if (hud.durationMs !== undefined) {
    timer = setTimeout(() => dismissHud(hud.key), hud.durationMs)
  }
}

function presentNext() {
  let best = -1
  queue.forEach((hud, i) => {
    const bestHud = queue[best]
    if (!bestHud || priorityOf(hud) > priorityOf(bestHud)) best = i
  })
  const [next] = best >= 0 ? queue.splice(best, 1) : []
  if (next) {
    present(next)
  } else {
    hud$.current.set(null)
  }
}

export function showHud(hud: HudMessage): void {
  const current = hud$.current.peek()

  if (current?.key === hud.key) {
    present(hud)
    return
  }

  queue = queue.filter((queued) => queued.key !== hud.key)

  if (!current) {
    present(hud)
    return
  }

  if (priorityOf(hud) > priorityOf(current)) {
    // A preempted persistent HUD still applies, so it returns afterwards.
    if (current.durationMs === undefined) queue.unshift(current)
    present(hud)
    return
  }

  queue.push(hud)
}

export function dismissHud(key: string): void {
  if (hud$.current.peek()?.key === key) {
    clearTimer()
    presentNext()
    return
  }
  queue = queue.filter((queued) => queued.key !== key)
}
