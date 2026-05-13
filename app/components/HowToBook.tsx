import styles from "./HowToBook.module.css";

const WA_LINK =
  "https://wa.me/37496085999?text=" +
  encodeURIComponent(
    "Hi! I want to join YVN Crawl.\n\nMy profile (Instagram / Facebook / LinkedIn):\n[paste your link here]",
  );
const TG_LINK = "https://t.me/yvnafterdark";

const steps = [
  {
    num: "01",
    color: "orange",
    icon: "📱",
    title: "Send us your profile",
    desc: "Message us on WhatsApp or Telegram with a link to your Instagram, Facebook, or LinkedIn. Takes 30 seconds.",
    cta: true,
    note: "Any one profile is enough.",
  },
  {
    num: "02",
    color: "pink",
    icon: "👀",
    title: "We take a quick look",
    desc: "Just checking you're a real person and a good fit for the group. No interview, no judgment — just a vibe check. We reply within a few hours.",
    cta: false,
    note: "95% of people are approved.",
  },
  {
    num: "03",
    color: "purple",
    icon: "✅",
    title: "You get the green light",
    desc: "We confirm you're in and send the meeting point, time, and everything you need to know for the night.",
    cta: false,
    note: "Usually within 2–3 hours.",
  },
  {
    num: "04",
    color: "coral",
    icon: "🎉",
    title: "Show up & pay $59 cash",
    desc: "Republic Square, 8:30 PM. Pay $59 cash on the night — no cards, no apps, no fuss. Just show up and enjoy.",
    cta: false,
    note: "Cash only. $59 per person.",
  },
];

export default function HowToBook() {
  return (
    <section id="how-to-book" className={styles.section}>
      <div className={styles.topLine} />
      <div className={styles.bg1} />
      <div className={styles.bg2} />

      <div className={styles.header}>
        <div className={styles.label}>Booking process</div>
        <h2 className={styles.title}>How to get your spot</h2>
        <p className={styles.desc}>
          We keep our groups tight and the energy right. Before you join, we
          take a quick look at your social media — just to make sure you're a
          real person. It takes 2 minutes.
        </p>
      </div>

      <div className={styles.body}>
        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div key={i} className={`${styles.step} ${styles[s.color]}`}>
              <div className={styles.stepLeft}>
                <div className={styles.stepNum}>{s.num}</div>
                <div className={styles.stepIcon}>{s.icon}</div>
                {i < steps.length - 1 && <div className={styles.stepLine} />}
              </div>
              <div className={styles.stepRight}>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
                {s.cta && (
                  <div className={styles.ctaRow}>
                    <a
                      href={WA_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.waBtn}
                    >
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.126 1.528 5.857L.057 23.486a.5.5 0 0 0 .612.612l5.629-1.471A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.956 9.956 0 0 1-5.193-1.453l-.371-.22-3.843 1.004 1.022-3.731-.243-.384A9.953 9.953 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                      </svg>
                      WhatsApp
                    </a>
                    <a
                      href={TG_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.tgBtn}
                    >
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                      </svg>
                      Telegram
                    </a>
                  </div>
                )}
                <div className={styles.stepNote}>{s.note}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.sidebar}>
          <div className={styles.sideCard}>
            <div className={styles.sideLabel}>Contact us directly</div>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactBtn + " " + styles.waFull}
            >
              <div className={styles.contactIcon}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.126 1.528 5.857L.057 23.486a.5.5 0 0 0 .612.612l5.629-1.471A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.956 9.956 0 0 1-5.193-1.453l-.371-.22-3.843 1.004 1.022-3.731-.243-.384A9.953 9.953 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
              </div>
              <div className={styles.contactText}>
                <span className={styles.contactName}>WhatsApp</span>
                <span className={styles.contactHandle}>+374 96 085 999</span>
              </div>
              <svg
                className={styles.contactArrow}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            <a
              href={TG_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactBtn + " " + styles.tgFull}
            >
              <div className={styles.contactIcon}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </div>
              <div className={styles.contactText}>
                <span className={styles.contactName}>Telegram</span>
                <span className={styles.contactHandle}>@yvnafterdark</span>
              </div>
              <svg
                className={styles.contactArrow}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            <div className={styles.divider} />

            <div className={styles.whyBox}>
              <div className={styles.whyTitle}>Why do we check profiles?</div>
              <p className={styles.whyText}>
                Our tours work because the group has good energy. A quick
                profile check keeps it that way. Real person? Good vibe? You're
                in.
              </p>
            </div>

            <div className={styles.divider} />

            <div className={styles.guarantee}>
              <span className={styles.guaranteeIcon}>🛡️</span>
              <div>
                <div className={styles.guaranteeTitle}>95% approval rate</div>
                <div className={styles.guaranteeDesc}>
                  Normal profile = you're in. Simple as that.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
