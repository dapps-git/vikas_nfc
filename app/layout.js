import { Montserrat, Cormorant_Garamond, Playfair_Display } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata = {
  title: "KM Anil Kumar | Malabar Heritage Resorts & Spa",
  description: "Official NFC Digital Business Card of KM Anil Kumar - Businessman, Hospitality Leader, and Former Government Official.",
  authors: [{ name: "Malabar Heritage Resorts and Spa" }],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${cormorant.variable} ${playfair.variable} h-full antialiased`}
    >
      <body
        className="h-full select-none bg-[#f4ede4] text-[#1c2e24]"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
