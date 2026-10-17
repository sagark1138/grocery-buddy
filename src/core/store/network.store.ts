import { observable } from '@legendapp/state'
import NetInfo, { type NetInfoState } from '@react-native-community/netinfo'

export interface NetworkState {
  isConnected: boolean
  // False until reachability is known, so UI doesn't flash "offline" at launch.
  isInitialized: boolean
}

export const network$ = observable<NetworkState>({
  isConnected: false,
  isInitialized: false,
})

export function isOffline(): boolean {
  return network$.isInitialized.peek() && !network$.isConnected.peek()
}

export function initializeNetworkMonitor() {
  return NetInfo.addEventListener((state: NetInfoState) => {
    network$.assign({
      isConnected:
        (state.isConnected ?? false) && (state.isInternetReachable ?? false),
      // NetInfo reports isInternetReachable as null while the first probe runs.
      isInitialized:
        network$.isInitialized.peek() ||
        state.isConnected === false ||
        state.isInternetReachable !== null,
    })
  })
}
