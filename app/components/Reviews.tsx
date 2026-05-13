import styles from './Reviews.module.css'

const reviews = [
  {
    name: 'Sophie M.',
    country: '🇫🇷 France',
    text: 'I was traveling solo and had zero expectations. By bar number two I had four new friends. The guide knew literally every bar owner. Felt like being shown the city by someone who actually loves it.',
    stars: 5,
    platform: 'GetYourGuide',
  },
  {
    name: 'Armen K.',
    country: '🇺🇸 Armenian-American',
    text: 'I visit Yerevan every summer to see family. This was the first time I actually saw the city the way my cousins live it. The oghee stop alone was worth the price. I went twice.',
    stars: 5,
    platform: 'TripAdvisor',
  },
  {
    name: 'Max T.',
    country: '🇩🇪 Germany',
    text: 'Came for a conference, stayed for the nightlife. Our guide had this energy that made the whole group click within 15 minutes. Club entry was flawless — no queue, straight in.',
    stars: 5,
    platform: 'Viator',
  },
  {
    name: 'Nino G.',
    country: '🇬🇪 Georgia',
    text: 'I live in Tbilisi and come to Yerevan every few months. This pub crawl showed me bars I had walked past a hundred times without going in. 100% doing this again.',
    stars: 5,
    platform: 'GetYourGuide',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className={styles.stars}>
      {Array(count).fill(null).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className={styles.section}>
      <div className={styles.header}>
        <div className={styles.label}>What people say</div>
        <h2 className={styles.title}>Reviews</h2>
        <div className={styles.aggregate}>
          <span className={styles.aggScore}>5.0</span>
          <Stars count={5} />
          <span className={styles.aggCount}>from 40+ verified bookings</span>
        </div>
      </div>

      <div className={styles.grid}>
        {reviews.map((r, i) => (
          <div key={i} className={styles.card}>
            <div className={styles.cardTop}>
              <Stars count={r.stars} />
              <span className={styles.platform}>{r.platform}</span>
            </div>
            <p className={styles.text}>"{r.text}"</p>
            <div className={styles.reviewer}>
              <div className={styles.avatar}>{r.name[0]}</div>
              <div>
                <div className={styles.reviewerName}>{r.name}</div>
                <div className={styles.reviewerCountry}>{r.country}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
