'use client'
import { useEffect, useRef } from 'react'
import styles from './HowItWorks.module.css'

const stops = [
  { time: '8:30 PM', number: '01', title: 'The Icebreaker', desc: "We meet, introductions are made, the first welcome shot is poured. You'll know everyone's name before you finish the glass.", tag: 'Bar #1', color: 'orange' },
  { time: '9:30 PM', number: '02', title: 'The Local Gem', desc: "A bar tourists never find on their own. Local music, oghee shots, real Armenian bar culture. This is the moment people remember.", tag: 'Bar #2', color: 'pink' },
  { time: '10:30 PM', number: '03', title: 'The Energy Shift', desc: "Louder. More crowded. Better music. The group is warm now. Group games, group energy, dancing optional.", tag: 'Bar #3', color: 'purple' },
  { time: '11:30 PM', number: '04', title: 'VIP Club Finale', desc: "Skip the line. Walk straight in. Free entry included. Your night doesn't end here — it truly begins.", tag: 'Club', color: 'coral' },
]

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add(styles.visible) }), { threshold: 0.15 })
    ref.current?.querySelectorAll(`.${styles.stop}`).forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.bg} />
      <div className={styles.header}>
        <div className={styles.label}>The night</div>
        <h2 className={styles.title}>How it goes</h2>
        <p className={styles.desc}>Five hours. Four stops. One city you'll never forget.</p>
      </div>
      <div className={styles.stops} ref={ref}>
        {stops.map((s, i) => (
          <div key={i} className={`${styles.stop} ${styles[s.color]}`} style={{ transitionDelay: `${i * 0.08}s` }}>
            <div className={styles.stopLeft}>
              <div className={styles.time}>{s.time}</div>
              <div className={styles.num}>{s.number}</div>
            </div>
            <div className={styles.line}>
              <div className={styles.lineDot} />
              {i < stops.length - 1 && <div className={styles.lineBar} />}
            </div>
            <div className={styles.stopRight}>
              <div className={styles.tag}>{s.tag}</div>
              <h3 className={styles.stopTitle}>{s.title}</h3>
              <p className={styles.stopDesc}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
