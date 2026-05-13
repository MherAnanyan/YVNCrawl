import type { Metadata } from "next";
import "../app/globals.css";

export const metadata: Metadata = {
  title: "YVN Crawl — Yerevan Pub Crawl",
  description:
    "The best pub crawl in Yerevan. 3 local bars + VIP club entry. Meet people, see the real city.",
  openGraph: {
    title: "YVN Crawl — Yerevan Pub Crawl",
    description:
      "The best pub crawl in Yerevan. 3 local bars + VIP club entry.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;500;700;800&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
