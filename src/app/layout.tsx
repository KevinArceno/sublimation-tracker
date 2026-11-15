
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CIAGARS Order Tracker",
  description:
    "Track your sublimation orders and production progress online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
