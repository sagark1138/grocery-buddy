import { SymbolView } from 'expo-symbols'
import { useTranslation } from 'react-i18next'
import { Text, View } from 'react-native'
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler'
import Animated, {
  FadeInUp,
  FadeOutUp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'

import { useTheme } from '@/core/theme/hooks/useTheme'
import { styles } from './styles'
import { HUD_EXIT_MS, useHudPresenter } from './useHudPresenter'

const DISMISS_DISTANCE = 24
const DISMISS_VELOCITY = 400
// The root view defaults to flex: 1, which would collapse inside the content-sized host.
const gestureRootStyle = { flex: 0 } as const

/** Renders the single active HUD as a floating pill; tap or swipe up dismisses it. */
export default function HudHost() {
  const { hud, dismiss } = useHudPresenter()
  const { colors } = useTheme()
  const { t } = useTranslation()
  const translateY = useSharedValue(0)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }))

  // JS-thread callbacks keep dismiss() callable without worklet plumbing.
  const swipe = Gesture.Pan()
    .runOnJS(true)
    .activeOffsetY(-8)
    .onUpdate((event) => {
      translateY.value = Math.min(0, event.translationY)
    })
    .onEnd((event) => {
      if (
        event.translationY < -DISMISS_DISTANCE ||
        event.velocityY < -DISMISS_VELOCITY
      ) {
        dismiss()
      }
      translateY.value = withSpring(0)
    })
  const tap = Gesture.Tap()
    .runOnJS(true)
    .onEnd((_event, success) => {
      if (success) dismiss()
    })

  return (
    <View style={styles.host}>
      {hud && (
        <GestureHandlerRootView style={gestureRootStyle}>
          <Animated.View
            key={hud.key}
            entering={FadeInUp.duration(HUD_EXIT_MS)}
            exiting={FadeOutUp.duration(HUD_EXIT_MS)}
          >
            <GestureDetector gesture={Gesture.Race(swipe, tap)}>
              <Animated.View
                style={[styles.pill, animatedStyle]}
                accessible
                accessibilityRole='alert'
                accessibilityLabel={hud.message}
                accessibilityHint={t('hud.dismissHint')}
                accessibilityActions={[{ name: 'dismiss' }]}
                onAccessibilityAction={dismiss}
              >
                <SymbolView
                  name={hud.icon}
                  size={14}
                  tintColor={colors.warning}
                />
                <Text style={styles.message}>{hud.message}</Text>
              </Animated.View>
            </GestureDetector>
          </Animated.View>
        </GestureHandlerRootView>
      )}
    </View>
  )
}
