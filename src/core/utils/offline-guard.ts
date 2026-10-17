import { isOffline } from '@/core/store/network.store'

export class OfflineError extends Error {
  constructor() {
    super('offline')
    this.name = 'OfflineError'
  }
}

/** Throws before any local state is touched by an action that needs the server. */
export function assertOnline(): void {
  if (isOffline()) throw new OfflineError()
}
