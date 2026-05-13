import styles from './Payments.module.css'

const options = [
  {
    name: 'Stripe',
    badge: 'Best for cards',
    badgeColor: 'orange',
    icon: '💳',
    desc: 'Accept Visa, Mastercard, Amex from any country. Professional checkout page. Industry standard.',
    pros: ['Works worldwide — tourists from any country can pay', 'Instant setup, no bank visit needed', 'Dashboard shows all your bookings + revenue', 'Can embed a "Buy Now" button on this page'],
    cons: ['2.9% + $0.30 per transaction fee', 'Needs EU/US company OR Stripe Atlas ($500 setup) from Armenia', 'Monthly payouts to your bank'],
    link: 'https://stripe.com',
    linkLabel: 'stripe.com',
    color: 'purple',
  },
  {
    name: 'PayPal',
    badge: 'Easiest to start',
    badgeColor: 'pink',
    icon: '🅿️',
    desc: 'Tourists already have PayPal accounts. One-click payment, very familiar to Western travelers.',
    pros: ['Free to create a PayPal business account', 'Works in Armenia (with limitations)', 'Customers trust it immediately', 'Can send payment request links via WhatsApp'],
    cons: ['3.49% + fee per transaction', 'Payout to Armenian bank can be tricky', 'Account holds are common for new businesses', 'Limited customer support'],
    link: 'https://paypal.com/business',
    linkLabel: 'paypal.com/business',
    color: 'pink',
  },
  {
    name: 'Revolut Business',
    badge: 'Best for Armenia',
    badgeColor: 'coral',
    icon: '⚡',
    desc: 'European fintech — works well for Armenian founders. Accept cards, send payment links, low fees.',
    pros: ['Easy to open from Armenia', 'Low transaction fees (0.8% + flat rate)', 'Payment links shareable via WhatsApp', 'Multi-currency — hold USD, EUR, AMD'],
    cons: ['Less known than Stripe/PayPal to customers', 'Business accounts need verification documents', 'Some features limited by country'],
    link: 'https://business.revolut.com',
    linkLabel: 'business.revolut.com',
    color: 'coral',
  },
  {
    name: 'Idram / Telcell',
    badge: 'Armenian local',
    badgeColor: 'green',
    icon: '🇦🇲',
    desc: 'Local Armenian payment systems. Good for Armenian diaspora visitors who already have accounts.',
    pros: ['Zero friction for Armenian customers', 'No international transfer issues', 'Widely used and trusted locally', 'Instant AMD settlement'],
    cons: ['Foreign tourists rarely have Idram', 'Not useful for your core tourist market', 'Add as secondary option only', 'Limited to Armenian payment cards'],
    link: 'https://idram.am',
    linkLabel: 'idram.am',
    color: 'green',
  },
]

const recommendation = [
  { step: '1', title: 'Start now', desc: 'Keep taking cash. Nothing to set up. Works for first 20 tours.', color: 'orange' },
  { step: '2', title: 'Add PayPal', desc: 'Open a business account this week. Share payment request links via WhatsApp for advance bookings.', color: 'pink' },
  { step: '3', title: 'Add Stripe later', desc: 'Once you hit 30+ tours/month, set up Stripe for a real online checkout. Use Stripe Atlas ($500) if needed.', color: 'purple' },
]

export default function Payments() {
  return (
    <section id="payments" className={styles.section}>
      <div className={styles.topLine} />
      <div className={styles.bg1} /><div className={styles.bg2} />

      <div className={styles.header}>
        <div className={styles.label}>Online payments</div>
        <h2 className={styles.title}>How to take money online</h2>
        <p className={styles.desc}>Right now you take cash on the night. That works — but you lose bookings from people who want to pay in advance. Here are your options, honestly explained.</p>
      </div>

      <div className={styles.cards}>
        {options.map((opt, i) => (
          <div key={i} className={`${styles.card} ${styles[opt.color]}`}>
            <div className={styles.cardTop}>
              <div className={styles.cardIcon}>{opt.icon}</div>
              <div className={styles.cardBadge}>{opt.badge}</div>
            </div>
            <h3 className={styles.cardName}>{opt.name}</h3>
            <p className={styles.cardDesc}>{opt.desc}</p>
            <div className={styles.lists}>
              <div className={styles.listBlock}>
                {opt.pros.map((p, j) => (
                  <div key={j} className={styles.pro}><span className={styles.proIcon}>✓</span>{p}</div>
                ))}
              </div>
              <div className={styles.listBlock}>
                {opt.cons.map((c, j) => (
                  <div key={j} className={styles.con}><span className={styles.conIcon}>×</span>{c}</div>
                ))}
              </div>
            </div>
            <a href={opt.link} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
              {opt.linkLabel} →
            </a>
          </div>
        ))}
      </div>

      <div className={styles.rec}>
        <div className={styles.recLabel}>Our recommendation</div>
        <h3 className={styles.recTitle}>Start simple. Add complexity as you grow.</h3>
        <div className={styles.recSteps}>
          {recommendation.map((r, i) => (
            <div key={i} className={`${styles.recStep} ${styles[r.color]}`}>
              <div className={styles.recNum}>{r.step}</div>
              <div>
                <div className={styles.recStepTitle}>{r.title}</div>
                <div className={styles.recStepDesc}>{r.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
