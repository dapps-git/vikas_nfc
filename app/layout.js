import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata = {
  title: "Pradeep Menon A | Managing Director - Vikas Money Limited",
  description: "Official NFC Digital Business Card of Pradeep Menon A, Managing Director at Vikas Money Limited, Cherpulassery, Kerala.",
  authors: [{ name: "Vikas Money Limited" }],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} h-full antialiased`}
    >
      <body
        className="h-full overflow-hidden select-none"
        style={{ background: '#ffffff', fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
      >
        {children}
      </body>
    </html>
  );
}
