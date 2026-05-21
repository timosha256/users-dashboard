import { useSyncExternalStore } from 'react'

function subscribe(query: string) {
  return (onStoreChange: () => void) => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return () => {}
    }
    const mql = window.matchMedia(query)
    mql.addEventListener('change', onStoreChange)
    return () => mql.removeEventListener('change', onStoreChange)
  }
}

function getSnapshot(query: string) {
  return () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(query).matches
      : false
}

function getServerSnapshot() {
  return false
}

export function useMediaQuery(query: string) {
  return useSyncExternalStore(subscribe(query), getSnapshot(query), getServerSnapshot)
}

export function useIsMobile() {
  return useMediaQuery('(max-width: 767px)')
}

export function useIsTabletOrAbove() {
  return useMediaQuery('(min-width: 768px)')
}

export function useIsDesktop() {
  return useMediaQuery('(min-width: 1024px)')
}
