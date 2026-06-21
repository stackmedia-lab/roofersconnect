import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RoofConnect — Find Trusted Local Roofers",
  description: "Connect with verified local roofing contractors. Get free quotes, read reviews, and hire with confidence.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
