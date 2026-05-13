'use client'
import { useEffect, useRef } from 'react'
import styles from './Cursor.module.css'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const trail = trailRef.current
    if (!dot || !trail) return

    let mx = 0, my = 0, tx = 0, ty = 0
    let raf: number

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      dot.style.left = mx + 'px'
      dot.style.top = my + 'px'
    }

    const animate = () => {
      tx += (mx - tx) * 0.1
      ty += (my - ty) * 0.1
      trail.style.left = tx + 'px'
      trail.style.top = ty + 'px'
      raf = requestAnimationFrame(animate)
    }

    const onEnter = () => dot.classList.add(styles.hover)
    const onLeave = () => dot.classList.remove(styles.hover)

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    animate()

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className={styles.dot} />
      <div ref={trailRef} className={styles.trail} />
    </>
  )
}
