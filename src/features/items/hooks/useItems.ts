import { use$ } from '@legendapp/state/react'

import { useSyncStatus } from '@/core/hooks/useSyncStatus'
import {
  activeItemsMap$,
  addItem,
  clearTrash,
  deleteItem,
  fetchItem,
  permanentlyDeleteItem,
  restoreItem,
  updateItem,
} from '../store/items.store'
import type { Item, NewItem, UpdateItem } from '../types'

// Pending creates have a null updated_at until the server trigger fills it in;
// treating them as "now" keeps them at the top of the newest-first list.
const updatedAtMs = (item: Item) =>
  item.updated_at ? new Date(item.updated_at).getTime() : Date.now()

const byUpdatedAtAsc = (a: Item, b: Item) => updatedAtMs(a) - updatedAtMs(b)

export function useItems() {
  // activeItemsMap$ is a computed observable: it subscribes to whichever store
  // is currently active (_syncedItems$ when logged in, localItems$ otherwise).
  // Child writes inside the active store trigger a root-level change on
  // activeItemsMap$, which use$() reliably detects and re-renders on.
  const itemsMap = use$(activeItemsMap$) ?? {}
  const syncStatus = useSyncStatus()

  const all = Object.values(itemsMap)
  const items = all
    .filter((item) => !item.deleted)
    .sort((a, b) => byUpdatedAtAsc(b, a))
  const deletedItems = all.filter((item) => item.deleted).sort(byUpdatedAtAsc)

  return {
    items,
    deletedItems,
    ...syncStatus,
    addItem: (data: NewItem) => addItem(data),
    updateItem: (id: string, patch: UpdateItem) => updateItem(id, patch),
    deleteItem: (id: string) => deleteItem(id),
    restoreItem: (id: string) => restoreItem(id),
    permanentlyDeleteItem: (id: string) => permanentlyDeleteItem(id),
    clearTrash,
    fetchItem: (id: string) => fetchItem(id),
  }
}
