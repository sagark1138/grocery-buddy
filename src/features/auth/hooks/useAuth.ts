import {
    auth$,
    deleteAccount,
    globalSignOut,
    resetPasswordForEmail,
    signInWithEmail,
    signOut,
    signUpWithEmail,
    updatePassword,
} from '@/features/auth/store/auth.store'
import { useValue } from '@legendapp/state/react'

export function useAuth() {
  const user = useValue(auth$.user)
  const session = useValue(auth$.session)
  const isLoading = useValue(auth$.isLoading)
  const isInitialized = useValue(auth$.isInitialized)
  const error = useValue(auth$.error)

  return {
    user,
    session,
    isLoading,
    isInitialized,
    isAuthenticated: user !== null,
    error,

    // Actions
    signInWithEmail,
    signUpWithEmail,
    signOut,
    globalSignOut,
    resetPasswordForEmail,
    updatePassword,
    deleteAccount,
  }
}
