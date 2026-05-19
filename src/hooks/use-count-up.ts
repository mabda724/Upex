"use client"

import { useEffect, useState } from "react"
import { useIntersection } from "./use-intersection"

interface UseCountUpOptions {
  end: number
  duration?: number
  delay?: number
  startOnView?: boolean
}

export function useCountUp({ end, duration = 2000, delay = 0, startOnView = true }: UseCountUpOptions) {
  const [count, setCount] = useState(0)
  const { ref, isVisible } = useIntersection({ triggerOnce: true })
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (startOnView && !isVisible) return
    if (started) return

    const timer = setTimeout(() => {
      setStarted(true)
      const startTime = performance.now()

      const animate = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setCount(Math.floor(eased * end))

        if (progress < 1) requestAnimationFrame(animate)
      }

      requestAnimationFrame(animate)
    }, delay)

    return () => clearTimeout(timer)
  }, [end, duration, delay, startOnView, isVisible, started])

  return { count, ref }
}
