import styles from "./Footer.module.css";

const WA =
  "https://wa.me/37496085999?text=Hi!%20I%20want%20to%20join%20YVN%20Crawl";
const TG = "https://t.me/@yvnafterdark";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.logo}>
          <span className={styles.logoText}>YVN</span>
          <span className={styles.logoGrad}>CRAWL</span>
        </div>
        <div className={styles.tagline}>
          Yerevan's best pub crawl · Every Thursday – Saturday
        </div>
      </div>

      <div className={styles.mid}>
        <div className={styles.col}>
          <div className={styles.colTitle}>The night</div>
          <a href="#how-it-works">How it works</a>
          <a href="#how-to-book">How to get a spot</a>
          <a href="#reviews">Reviews</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>Contact us</div>
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}
          >
            <span
              className={styles.contactDot}
              style={{ background: "#25d366" }}
            />
            WhatsApp
          </a>
          <a
            href={TG}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}
          >
            <span
              className={styles.contactDot}
              style={{ background: "#2aabee" }}
            />
            Telegram · @yvnafterdark
          </a>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>Follow us</div>
          <a
            href="https://instagram.com/yvnafterdark"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.59.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            @yvnafterdark
          </a>
          <a
            href="https://tiktok.com/@yvnafterdark"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.59 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.17 8.17 0 0 0 4.77 1.52V6.75a4.85 4.85 0 0 1-1-.06z" />
            </svg>
            @yvnafterdark
          </a>
          <a
            href="https://facebook.com/yvnafterdark"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            YVN Crawl
          </a>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>Details</div>
          <span>📍 Republic Square, Yerevan</span>
          <span>🕣 8:30 PM start</span>
          <span>💵 $59 cash on the night</span>
          <span>🔞 Ages 18+</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© 2026 YVN Crawl · Yerevan, Armenia</span>
        <span className={styles.heart}>Made with ✦ in Yerevan</span>
      </div>
    </footer>
  );
}
