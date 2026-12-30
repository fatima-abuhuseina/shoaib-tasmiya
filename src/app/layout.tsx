import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Pinyon_Script,
  Alex_Brush,
  Montserrat,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-card-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const pinyon = Pinyon_Script({
  variable: "--font-card-pinyon",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const alexBrush = Alex_Brush({
  variable: "--font-card-alex",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-card-sans",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF4EE",
};

export const metadata: Metadata = {
  title: "Shoaib & Tasmiya — Engagement Celebration",
  description:
    "You are cordially invited to the Engagement Celebration of Shoaib & Tasmiya at Woodrose, Belagavi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${pinyon.variable} ${alexBrush.variable} ${montserrat.variable}`}
    >
      <body className="min-h-screen bg-[#FBF7F2] text-[#2C2420] antialiased selection:bg-[#E8D8BF] selection:text-[#2C2420]">
        {children}
      </body>
    </html>
  );
}
