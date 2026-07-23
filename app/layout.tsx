import type { Metadata, Viewport } from "next";
import { AppProvider } from "@/lib/AppProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyFxBook - Professional Trading Journal",
  description:
    "Track your forex and crypto trades with advanced analytics and performance metrics",
  keywords:
    "trading journal, forex, crypto, trading analytics, performance tracking",
  authors: [{ name: "MyFxBook Team" }],
  creator: "MyFxBook",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0066ff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-background">
      <body className="bg-background text-foreground">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
