import type { Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { metadata } from "../lib/metaData";
import PageLoader from "../components/animations/PageLoader";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export { metadata };

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050816",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}