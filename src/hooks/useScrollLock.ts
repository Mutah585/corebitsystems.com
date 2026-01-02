'use client'

import { useEffect, useRef } from 'react'

export function useScrollLock(locked: boolean) {
  const scrollYRef = useRef(0)

  useEffect(() => {
    if (!locked) return

    const html = document.documentElement
    const body = document.body

    // -----------------------------
    // 1. Calculate scrollbar width
    // -----------------------------
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    // -----------------------------
    // 2. Save current scroll position
    // -----------------------------
    scrollYRef.current = window.scrollY || window.pageYOffset || 0

    // -----------------------------
    // 3. Preserve original inline styles
    // -----------------------------
    const original = {
      bodyOverflow: body.style.overflow,
      bodyPaddingRight: body.style.paddingRight,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyWidth: body.style.width,
      htmlScrollBehavior: html.style.scrollBehavior,
    }

    // -----------------------------
    // 4. LOCK scroll
    // -----------------------------

    // Disable smooth scroll to avoid "fly-in" effect on restore
    html.style.scrollBehavior = 'auto'

    // Compensate scrollbar disappearance (desktop)
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    body.style.position = 'fixed'
    body.style.top = `-${scrollYRef.current}px`
    body.style.width = '100%'
    body.style.overflow = 'hidden'

    // -----------------------------
    // 5. CLEANUP (UNLOCK)
    // Runs when:
    // - locked → false
    // - component unmounts
    // -----------------------------
    return () => {
      body.style.position = original.bodyPosition
      body.style.top = original.bodyTop
      body.style.width = original.bodyWidth
      body.style.overflow = original.bodyOverflow
      body.style.paddingRight = original.bodyPaddingRight

      // Instant scroll restore (no smooth)
      window.scrollTo({
        top: scrollYRef.current,
        left: 0,
        behavior: 'auto',
      })

      // Restore original scroll behavior
      html.style.scrollBehavior = original.htmlScrollBehavior
    }
  }, [locked])
}
