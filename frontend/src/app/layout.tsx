import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Food Stack",
  description: "Food Stack ordering frontend",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
