import { Inter, Jersey_25, Jockey_One, Hanalei_Fill } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--inter" });
const jersey = Jersey_25({ weight: "400", subsets: ["latin"], variable: "--jersey" });
const jockey = Jockey_One({ weight: "400", subsets: ["latin"], variable: "--jockey" });
const hanalei = Hanalei_Fill({ weight: "400", subsets: ["latin"], variable: "--hanalei" });

export const metadata = { title: "Nike — Which One?" };

export default function Root({ children }) {
  const fonts = [inter, jersey, jockey, hanalei].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body>{children}</body>
    </html>
  );
}
