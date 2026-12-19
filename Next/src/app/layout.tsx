import type { Metadata } from "next";
import appConfig from "../../../vex.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:" + appConfig.next.port),
  title: {
    default: "Vex",
    template: "Vex | %s",
  },
  description: "Self hosted Link and URL stuff",
  applicationName: "Vex",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Vex",
    description: "Self hosted Link and URL stuff",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Vex" }],
  },
  twitter: {
    card: "summary",
    title: "Vex",
    description: "Self hosted Link and URL stuff",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
