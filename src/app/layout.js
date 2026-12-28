import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });

const title = "Muhammad Bilal, full stack developer in Islamabad";
const description =
  "Full stack developer working in Next.js, React, Node.js and MongoDB. Currently building Rinova, an AI product for healthcare billing, at Edge.";

export const metadata = {
  metadataBase: new URL("https://protfolio-umber-theta.vercel.app"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website", images: ["/work/leads-pedio.webp"] },
};

// Runs before paint so a saved dark theme does not flash light.
const theme = `try{document.documentElement.dataset.theme=localStorage.getItem("theme")||"light"}catch{}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        <noscript><style>{`.leaf,.back{display:none}.room{display:block;position:static;height:auto}`}</style></noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
