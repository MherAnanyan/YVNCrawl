import styles from "./WhatsIncluded.module.css";

const included = [
  {
    icon: "🥃",
    title: "Welcome shot at each bar",
    sub: "One per stop, included in price",
  },
  {
    icon: "🎟️",
    title: "VIP club entry",
    sub: "Skip the line, no cover charge",
  },
  {
    icon: "🗺️",
    title: "Local expert guide",
    sub: "Born and raised in Yerevan",
  },
  {
    icon: "👥",
    title: "Small group max 20 pax",
    sub: "Never a faceless crowd",
  },
  {
    icon: "📍",
    title: "Hidden bar access",
    sub: "Places tourists never find alone",
  },
  {
    icon: "🎮",
    title: "Group games & icebreakers",
    sub: "You will talk to strangers. Nicely.",
  },
];

const notIncluded = [
  "Additional drinks at bars",
  "Transport between stops (all walking)",
  "Food",
];

export default function WhatsIncluded() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.label}>The package</div>
          <h2 className={styles.title}>What's included</h2>

          <div className={styles.grid}>
            {included.map((item, i) => (
              <div key={i} className={styles.item}>
                <div className={styles.icon}>{item.icon}</div>
                <div>
                  <div className={styles.itemTitle}>{item.title}</div>
                  <div className={styles.itemSub}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.notIncluded}>
            <div className={styles.niLabel}>Not included</div>
            {notIncluded.map((item, i) => (
              <div key={i} className={styles.niItem}>
                <span className={styles.niX}>×</span>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.priceCard}>
            <div className={styles.priceBadge}>Most popular</div>
            <div className={styles.priceLabel}>Standard ticket</div>
            <div className={styles.price}>
              <span className={styles.priceAmt}>$59</span>
              <span className={styles.pricePer}>/ person</span>
            </div>
            <div className={styles.priceDesc}>
              Everything above included. Book via WhatsApp and pay cash on the
              night — no card needed.
            </div>
            <a
              href="https://wa.me/37496085999?text=Hi!%20I%20want%20to%20book%20the%20YVN%20Nights%20pub%20crawl"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.priceBtn}
            >
              Book on WhatsApp
            </a>
            <div className={styles.priceNote}>Cash payment on the night</div>

            <div className={styles.divider} />

            <div className={styles.priceLabel} style={{ marginBottom: "12px" }}>
              Private group?
            </div>
            <div className={styles.priceDesc}>
              Birthday, corporate, bachelor party? We do private tours from 6
              people. Custom route, custom vibe.
            </div>
            <a
              href="https://wa.me/37496085999?text=Hi!%20I%20want%20to%20inquire%20about%20a%20private%20group%20tour"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.privateBtn}
            >
              Ask about private tours →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
