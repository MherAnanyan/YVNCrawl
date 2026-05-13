"use client";
import { useEffect, useRef } from "react";
import QRCode from "qrcode";
import styles from "./QRCodes.module.css";

const contacts = [
  {
    label: "WhatsApp",
    handle: "+374 96 085 999",
    value:
      "https://wa.me/37496085999?text=Hi!%20I%20want%20to%20join%20YVN%20Crawl",
    color: "#25d366",
    glow: "rgba(37,211,102,0.35)",
    border: "rgba(37,211,102,0.25)",
    bg: "rgba(37,211,102,0.06)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.126 1.528 5.857L.057 23.486a.5.5 0 0 0 .612.612l5.629-1.471A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.956 9.956 0 0 1-5.193-1.453l-.371-.22-3.843 1.004 1.022-3.731-.243-.384A9.953 9.953 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
      </svg>
    ),
    tip: "Scan to open a WhatsApp chat",
  },
  {
    label: "Telegram",
    handle: "@yvnafterdark",
    value: "https://t.me/yvnafterdark",
    color: "#2aabee",
    glow: "rgba(42,171,238,0.35)",
    border: "rgba(42,171,238,0.25)",
    bg: "rgba(42,171,238,0.06)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
    tip: "Scan to open Telegram",
  },
];

function QRCanvas({
  value,
  color,
  bg,
}: {
  value: string;
  color: string;
  bg: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, value, {
      width: 160,
      margin: 2,
      color: { dark: color, light: "#00000000" },
    });
  }, [value, color]);
  return (
    <div className={styles.qrWrap} style={{ background: bg }}>
      <canvas ref={canvasRef} className={styles.qrCanvas} />
    </div>
  );
}

export default function QRCodes() {
  return (
    <section className={styles.section}>
      <div className={styles.topLine} />
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.label}>Scan & reach us</div>
          <h2 className={styles.title}>Find us on your phone</h2>
          <p className={styles.desc}>
            No typing needed. Point your camera at either code and you're in a
            conversation with us in 3 seconds.
          </p>
        </div>

        <div className={styles.cards}>
          {contacts.map((c, i) => (
            <a
              key={i}
              href={c.value}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
              style={{ borderColor: c.border, background: c.bg }}
            >
              <div className={styles.cardTop}>
                <div
                  className={styles.iconWrap}
                  style={{
                    color: c.color,
                    background: `${c.color}18`,
                    border: `1px solid ${c.border}`,
                  }}
                >
                  {c.icon}
                </div>
                <div className={styles.cardInfo}>
                  <div className={styles.cardLabel}>{c.label}</div>
                  <div className={styles.cardHandle} style={{ color: c.color }}>
                    {c.handle}
                  </div>
                </div>
              </div>

              <QRCanvas value={c.value} color={c.color} bg="transparent" />

              <div className={styles.tip}>{c.tip}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
