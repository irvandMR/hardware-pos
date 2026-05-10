import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HardwarePOS",
  description: "Point of Sale System for Hardware Shops",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${onest.variable} font-sans bg-page text-primary antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
