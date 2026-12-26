import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  // Shared-link previews need absolute image URLs, built from this address.
  metadataBase: new URL("https://devprogress.vercel.app"),
  title:
    "Yusuf Muftaudeen (Dev. Progress) — AI Engineer & Full-Stack Developer",
  description:
    "Yusuf Muftaudeen builds secure web platforms, mobile apps and practical AI for clinics, schools and growing businesses. See live projects and start yours.",
  openGraph: {
    title:
      "Yusuf Muftaudeen (Dev. Progress) — AI Engineer & Full-Stack Developer",
    description:
      "Secure web platforms, mobile apps and practical AI for clinics, schools and growing businesses.",
    type: "website",
    url: "/",
    siteName: "Dev. Progress",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#080c16",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
