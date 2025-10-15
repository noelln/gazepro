// src/app/layout.js
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "GazePro",
  description: "Neuromarketing & UX optimization",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} bg-[#0E0B1A] text-white antialiased`}>
        {/* subtle page gradients like the mock */}
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(120%_80%_at_0%_0%,rgba(153,0,255,0.18),transparent_65%),radial-gradient(120%_80%_at_100%_100%,rgba(109,74,255,0.18),transparent_65%)]" />
        <NavBar />
        {/* matches nav height so there’s no visible gap, no overlap */}
        <main className="pt-14">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
