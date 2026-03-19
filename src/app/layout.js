
import { Poppins } from "next/font/google";
import "./globals.css";

import { Providers } from "./providers";
import AOSInit from "@/components/AOSInit";
import Navbar from "@/components/layout/Navbar";
import FooterSection from "./footer/FooterSection";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={poppins.className}>
        <Providers>
          <AOSInit />
          <Navbar />
          <main className="pt-20">{children}</main>
          <FooterSection/>
        </Providers>
      </body>
    </html>
  );
}

