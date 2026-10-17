import type { TFunction } from 'i18next'

export function formatLastSync(
  t: TFunction,
  lastSync: number | undefined,
): string {
  if (!lastSync) return t('settings.neverSynced')

  const date = new Date(lastSync)
  const isToday = date.toDateString() === new Date().toDateString()
  const time = date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
  return isToday
    ? t('settings.lastSyncedToday', { time })
    : t('settings.lastSyncedOn', {
        date: date.toLocaleDateString([], {
          month: 'short',
          day: 'numeric',
        }),
        time,
      })
}

export function buildSyncFooter(
  t: TFunction,
  isAuthenticated: boolean,
  lastSync: number | undefined,
  pendingCount: number,
): string {
  if (!isAuthenticated) return t('settings.signInToSync')

  let text = formatLastSync(t, lastSync)

  if (pendingCount > 0) {
    text += ` · ${t('settings.unsyncedChanges', { count: pendingCount })}`
  }

  return text
}
