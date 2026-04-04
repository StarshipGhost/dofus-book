import { useEffect } from "react"

type UseOutsideClickOptions = {
  enabled?: boolean
  event?: "pointerdown" | "mousedown" | "click"
}

/**
 * Calls `onOutside` when the user clicks/taps outside `ref.current`.
 */
export function useOutsideClick<T extends HTMLElement>(
  ref: React.RefObject<T>,
  onOutside: (event: Event) => void,
  options: UseOutsideClickOptions = {}
) {
  const { enabled = true, event = "pointerdown" } = options

  useEffect(() => {
    if (!enabled) return

    const handler = (e: Event) => {
      const el = ref.current
      if (!el) return

      // If the click is inside, do nothing
      if (el.contains(e.target as Node)) return

      onOutside(e)
    }

    window.addEventListener(event, handler)
    return () => window.removeEventListener(event, handler)
  }, [ref, onOutside, enabled, event])
}
