import { Label, LabeledContent, Text } from '@expo/ui/swift-ui'
import { foregroundStyle } from '@expo/ui/swift-ui/modifiers'
import type { SFSymbol } from 'expo-symbols'

interface DiagnosticRowProps {
  icon: SFSymbol
  title: string
  value: string
  valueColor?: string
}

export default function DiagnosticRow({
  icon,
  title,
  value,
  valueColor,
}: DiagnosticRowProps) {
  return (
    <LabeledContent label={<Label systemImage={icon} title={title} />}>
      <Text modifiers={[foregroundStyle(valueColor ?? 'secondary')]}>
        {value}
      </Text>
    </LabeledContent>
  )
}
