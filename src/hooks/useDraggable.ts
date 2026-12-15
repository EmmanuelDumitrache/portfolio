import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'

type Position = { x: number; y: number }

type VersionedPosition = Position & { version: number }

type UseDraggableOptions = {
  resetVersion?: number
  onDragEnd?: (moved: boolean) => void
}

export function useDraggable(options: UseDraggableOptions = {}) {
  const { resetVersion = 0, onDragEnd } = options
  const [state, setState] = useState<VersionedPosition>({
    x: 0,
    y: 0,
    version: resetVersion,
  })
  const [isDragging, setIsDragging] = useState(false)
  const pos: Position =
    state.version === resetVersion ? { x: state.x, y: state.y } : { x: 0, y: 0 }
  const dragging = useRef(false)
  const sx = useRef(0)
  const sy = useRef(0)
  const ox = useRef(0)
  const oy = useRef(0)
  const dragDistanceRef = useRef(0)
  const cleanupRef = useRef<(() => void) | null>(null)

  const removeListeners = useCallback(() => {
    cleanupRef.current?.()
    cleanupRef.current = null
  }, [])

  useEffect(() => () => cleanupRef.current?.(), [])

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (event.button !== 0 || event.pointerType === 'touch') return

      event.preventDefault()
      removeListeners()

      dragging.current = true
      setIsDragging(true)
      dragDistanceRef.current = 0
      sx.current = event.clientX
      sy.current = event.clientY
      ox.current = pos.x
      oy.current = pos.y

      const onPointerMove = (moveEvent: PointerEvent) => {
        if (!dragging.current) return

        const dx = moveEvent.clientX - sx.current
        const dy = moveEvent.clientY - sy.current
        const next = { x: ox.current + dx, y: oy.current + dy }

        dragDistanceRef.current = Math.max(
          dragDistanceRef.current,
          Math.hypot(dx, dy),
        )

        setState({ ...next, version: resetVersion })
      }

      const onPointerUp = () => {
        const moved = dragDistanceRef.current >= 5
        dragging.current = false
        setIsDragging(false)
        removeListeners()
        if (moved) {
          onDragEnd?.(true)
        }
      }

      window.addEventListener('pointermove', onPointerMove)
      window.addEventListener('pointerup', onPointerUp)
      window.addEventListener('pointercancel', onPointerUp)

      cleanupRef.current = () => {
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerup', onPointerUp)
        window.removeEventListener('pointercancel', onPointerUp)
      }
    },
    [onDragEnd, pos.x, pos.y, removeListeners, resetVersion],
  )

  return { pos, isDragging, onPointerDown, dragDistanceRef }
}
