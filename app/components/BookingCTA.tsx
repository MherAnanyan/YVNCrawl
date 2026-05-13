import styles from "./BookingCTA.module.css";
const WA =
  "https://wa.me/37496085999?text=Hi!%20I%20want%20to%20join%20YVN%20Nights.%20Here%20is%20my%20profile%20for%20review%3A%0A%0AInstagram%20%2F%20Facebook%20%2F%20LinkedIn%3A%20%5Bpaste%20your%20link%5D";
export default function BookingCTA() {
  return (
    <section className={styles.section}>
      <div className={styles.glow1} />
      <div className={styles.glow2} />
      <div className={styles.glow3} />
      <div className={styles.inner}>
        <div className={styles.eyebrow}>
          <span className={styles.dot} />
          Running Thu · Fri · Sat
        </div>
        <h2 className={styles.title}>
          <span>Tonight could be</span>
          <span className={styles.accent}>your best night</span>
          <span>in Yerevan.</span>
        </h2>
        <p className={styles.sub}>
          Send us your Instagram, Facebook, or LinkedIn. We reply within hours.
          Pay $59 cash on the night.
        </p>
        <a
          href={WA}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btn}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.126 1.528 5.857L.057 23.486a.5.5 0 0 0 .612.612l5.629-1.471A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.956 9.956 0 0 1-5.193-1.453l-.371-.22-3.843 1.004 1.022-3.731-.243-.384A9.953 9.953 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
          </svg>
          Send my profile for review
        </a>
        <div className={styles.trust}>
          <span>✓ Cash only — $59 on the night</span>
          <span className={styles.sep}>·</span>
          <span>✓ Pay $59 cash on the night</span>
          <span className={styles.sep}>·</span>
          <span>✓ We reply in a few hours</span>
        </div>
      </div>
    </section>
  );
}
