'use client'
import { useState } from 'react'
import styles from './FAQ.module.css'

const faqs = [
  {
    q: 'Do I need to book in advance?',
    a: 'Yes — message us on WhatsApp at least a few hours before the tour. We have a max of 20 spots per night and popular nights fill up fast, especially on weekends.'
  },
  {
    q: 'How do I pay?',
    a: 'Cash on the night, in USD or AMD. No card machine, no apps. We confirm your spot via WhatsApp and you pay when we meet.'
  },
  {
    q: 'I\'m traveling solo — is this good for me?',
    a: 'This tour was literally designed for solo travelers. Half of our guests come alone. By the first bar you\'ll be talking to everyone. It\'s the fastest way to meet people in Yerevan.'
  },
  {
    q: 'What\'s the age limit?',
    a: 'You must be 18+. The tour is designed for adults 18–45. Bring your passport or ID — clubs may check.'
  },
  {
    q: 'Is it safe?',
    a: 'Yerevan is one of the safest cities in the region for nightlife. Our guide knows every spot we go to and you\'re always with a group. We walk everywhere — no sketchy taxis needed.'
  },
  {
    q: 'What if I don\'t drink alcohol?',
    a: 'No problem. Your guide can arrange non-alcoholic welcome drinks at each bar. The social experience is the same — the drinks are just part of the setting, not the point.'
  },
  {
    q: 'Can I join mid-tour?',
    a: 'Not recommended — you\'ll miss the group bonding at bar #1 which makes the whole night work. Join from the start or book the next night.'
  },
  {
    q: 'What if the group is too small?',
    a: 'We need minimum 5 people to run the tour. If we are under that number 2 hours before start time, we will message you on WhatsApp to reschedule for the next available night.'
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.label}>Questions</div>
          <h2 className={styles.title}>FAQ</h2>
          <p className={styles.desc}>
            Still have questions? Message us directly on WhatsApp — we reply fast.
          </p>
          <a
            href="https://wa.me/37496085999?text=Hi!%20I%20have%20a%20question%20about%20YVN%20Nights"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.waLink}
          >
            Ask on WhatsApp →
          </a>
        </div>

        <div className={styles.right}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`${styles.item} ${open === i ? styles.open : ''}`}
              onClick={() => setOpen(open === i ? null : i)}
              data-hover
            >
              <div className={styles.question}>
                <span>{faq.q}</span>
                <div className={`${styles.icon} ${open === i ? styles.rotated : ''}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </div>
              </div>
              <div className={styles.answer}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
