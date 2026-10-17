import { NativeTabs } from 'expo-router/unstable-native-tabs'
import { useTranslation } from 'react-i18next'

import useTabTheme from '@/core/theme/hooks/useTabTheme'

export default function TabLayout() {
  const { tabTheme } = useTabTheme()
  const { t } = useTranslation()

  return (
    <NativeTabs {...tabTheme}>
      <NativeTabs.Trigger name='(home)'>
        <NativeTabs.Trigger.Label>{t('tabs.items')}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={'list.bullet'} />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='settings'>
        <NativeTabs.Trigger.Label>
          {t('tabs.settings')}
        </NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={'gear'} />
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}
