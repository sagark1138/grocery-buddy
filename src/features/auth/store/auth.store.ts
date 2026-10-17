import { i18n } from '@/core/i18n'
import { supabase } from '@/core/supabase/client'
import { getSyncTargets } from '@/core/sync/sync-registry'
import { assertOnline } from '@/core/utils/offline-guard'
import { toUserMessage } from '@/core/utils/user-error'
import { observable } from '@legendapp/state'
import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Session, User } from '@supabase/supabase-js'
import * as Linking from 'expo-linking'

export interface AuthState {
  user: User | null
  session: Session | null
  isLoading: boolean
  isInitialized: boolean
  error: string | null
}

export const auth$ = observable<AuthState>({
  user: null,
  session: null,
  isLoading: false,
  isInitialized: false,
  error: null,
})

export async function initializeAuth(): Promise<void> {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession()
    if (error) throw error

    auth$.set({
      session,
      user: session?.user ?? null,
      isLoading: false,
      isInitialized: true,
      error: null,
    })
  } catch (err) {
    auth$.set({
      session: null,
      user: null,
      isLoading: false,
      isInitialized: true,
      error: toUserMessage(err, i18n.t('errors.generic')),
    })
  }

  supabase.auth.onAuthStateChange((event, session) => {
    auth$.session.set(session)
    auth$.user.set(session?.user ?? null)
  })
}

export async function signInWithEmail(
  email: string,
  password: string,
): Promise<void> {
  auth$.isLoading.set(true)
  auth$.error.set(null)

  try {
    assertOnline()
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error
    // Session is automatically set via onAuthStateChange
  } catch (err) {
    auth$.error.set(toUserMessage(err, i18n.t('auth.signInFailed')))
    throw err
  } finally {
    auth$.isLoading.set(false)
  }
}

export async function signUpWithEmail(
  email: string,
  password: string,
): Promise<void> {
  auth$.isLoading.set(true)
  auth$.error.set(null)

  try {
    assertOnline()
    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) throw error
    // If email confirmation required, user won't be signed in yet
  } catch (err) {
    auth$.error.set(toUserMessage(err, i18n.t('auth.signUpFailed')))
    throw err
  } finally {
    auth$.isLoading.set(false)
  }
}

export async function resetPasswordForEmail(email: string): Promise<void> {
  auth$.isLoading.set(true)
  auth$.error.set(null)

  try {
    assertOnline()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: Linking.createURL('reset-password'),
    })

    if (error) throw error
  } catch (err) {
    auth$.error.set(toUserMessage(err, i18n.t('auth.resetRequestFailed')))
    throw err
  } finally {
    auth$.isLoading.set(false)
  }
}

export async function updatePassword(newPassword: string): Promise<void> {
  auth$.isLoading.set(true)
  auth$.error.set(null)

  try {
    assertOnline()
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    })

    if (error) throw error
  } catch (err) {
    auth$.error.set(toUserMessage(err, i18n.t('auth.passwordUpdateFailed')))
    throw err
  } finally {
    auth$.isLoading.set(false)
  }
}

// Explicit sign-out wipes the user's local cache, including unsynced writes;
// callers must flush or get the user's consent first. Involuntary sign-outs
// (expired session) skip this so pending changes survive until re-login.
async function endSession(scope: 'local' | 'global'): Promise<void> {
  // Must run before the cache is discarded: a failed sign-out would otherwise
  // leave the user signed in with their local data wiped.
  assertOnline()

  const userId = auth$.user.peek()?.id
  if (userId) {
    await Promise.all(
      getSyncTargets().map((target) => target.discardCache(userId)),
    )
  }

  // 'local' revokes only this session; the SDK default is 'global'.
  await supabase.auth.signOut({ scope })
}

export async function signOut(): Promise<void> {
  await endSession('local')
}

export async function globalSignOut(): Promise<void> {
  await endSession('global')
}

export async function deleteAccount(): Promise<void> {
  const userId = auth$.user.peek()?.id
  if (!userId) throw new Error('No active session')

  assertOnline()

  // SECURITY DEFINER function — runs as postgres role, deletes auth.users row.
  // ON DELETE CASCADE cleans up the user's rows automatically.
  const { error } = await supabase.rpc('delete_user')
  if (error) throw error

  // Clear local cache before the auth observer fires (belt-and-suspenders)
  await AsyncStorage.multiRemove(
    getSyncTargets().map((target) => target.syncedPersistKey(userId)),
  )

  // Clear the now-invalid session from SecureStore
  await supabase.auth.signOut()
}
