import { ProgressView, VStack } from '@expo/ui/swift-ui'
import type { SFSymbol } from 'expo-symbols'

import { formatBytes } from '@/core/utils/format-bytes'
import DiagnosticRow from '../DiagnosticRow'

interface StorageRowProps {
  icon: SFSymbol
  title: string
  bytes: number
  /** Value the bar is measured against; 0 renders an empty bar. */
  total: number
}

export default function StorageRow({
  icon,
  title,
  bytes,
  total,
}: StorageRowProps) {
  return (
    <VStack>
      <DiagnosticRow icon={icon} title={title} value={formatBytes(bytes)} />
      <ProgressView value={total > 0 ? bytes / total : 0} />
    </VStack>
  )
}
