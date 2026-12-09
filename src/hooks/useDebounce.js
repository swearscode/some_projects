import { useRef } from "react"

export function useDebounce(delay = 400) {
  const timeoutRef = useRef(null)

  function debounce(fn) {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(fn, delay)
  }

  return debounce
}
