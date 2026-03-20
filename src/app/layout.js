import "./globals.css";
import { Inter } from "next/font/google";
import { Providers } from "./Providers";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata = {
  title: "Modern Landing Page",
  description: "Landing page built with Next.js, Tailwind CSS, Framer Motion",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}