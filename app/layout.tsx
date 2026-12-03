import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "BETr — Your people. Your next play.", template: "%s · BETr" },
  description:
    "A Belize-born social gaming and entertainment platform. Currently a non-monetary demonstration.",
  applicationName: "BETr",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "BETr", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0d0d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
