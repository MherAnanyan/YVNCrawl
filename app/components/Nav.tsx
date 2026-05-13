'use client'
import { useEffect, useState } from 'react'
import styles from './Nav.module.css'

const WHATSAPP = 'https://wa.me/37496085999?text=Hi!%20I%20want%20to%20join%20YVN%20Nights'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>
        <span className={styles.logoText}>YVN</span>
        <span className={styles.logoAccent}>NIGHTS</span>
      </div>
      <div className={styles.links}>
        <a href="#how-it-works">How it works</a>
        <a href="#how-to-book">Get a spot</a>
        <a href="#reviews">Reviews</a>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.bookBtn}>Book Now</a>
      </div>
    </nav>
  )
}
