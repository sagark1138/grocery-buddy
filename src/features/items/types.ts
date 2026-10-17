export interface Item {
  id: string
  title: string
  user_id: string | null
  created_at: string
  updated_at: string
  deleted: boolean
}

export type ItemsMap = Record<string, Item>

export type NewItem = Pick<Item, 'title'>

export type UpdateItem = Partial<Pick<Item, 'title'>>
