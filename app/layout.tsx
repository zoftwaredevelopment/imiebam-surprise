import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A little question for you 💌",
  description: "A tiny, very important question.",
  openGraph: {
    title: "A little question for you 💌",
    description: "Someone has a very important question for you."
  }
};

export const viewport: Viewport = {
  themeColor: "#160f22",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
