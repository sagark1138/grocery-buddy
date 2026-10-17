import { HStack, Text } from '@expo/ui/swift-ui'
import { foregroundStyle } from '@expo/ui/swift-ui/modifiers'

import type { Item } from '../../types'

export default function ItemRow({ item }: { item: Item }) {
  return (
    <HStack spacing={12} modifiers={[foregroundStyle('primary')]}>
      <Text>{item.title}</Text>
    </HStack>
  )
}
