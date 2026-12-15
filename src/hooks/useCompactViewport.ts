import { useMediaQuery } from './useMediaQuery'

export function useCompactViewport(maxWidth = 700) {
  return useMediaQuery(`(max-width: ${maxWidth}px)`)
}
