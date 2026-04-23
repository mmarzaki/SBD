import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Load font lokal
const circular = localFont({
  src: "../public/fonts/circular-std-medium-500.ttf",
  variable: "--font-circular",
});

export const metadata: Metadata = {
  title: "KAI - Booking Ticket",
  description: "Clone UI Booking Ticket KAI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${circular.variable} font-circular bg-white antialiased min-h-screen`}>
        {children}
      </body>
    </html>
  );
}