import type { Metadata, Viewport } from "next";
import { Caveat, Hanken_Grotesk, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin", "latin-ext"], variable: "--font-serif", weight: ["400", "500"], style: ["normal", "italic"] });
const sans = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-sans", weight: ["400", "500", "600"] });
const hand = Caveat({ subsets: ["latin", "latin-ext"], variable: "--font-hand", weight: ["500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://muzeyyenmerve.com"),
};

export const viewport: Viewport = {
  themeColor: "#F7F4EC",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${serif.variable} ${sans.variable} ${hand.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
