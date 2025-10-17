import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevTunnel - Developer Communication Platform",
  description: "Real-time communication platform built for developers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
