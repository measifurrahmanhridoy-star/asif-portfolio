import "./globals.css";
import { Inter } from "next/font/google";
import { site } from "@/lib/content";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Engineering, Operations & Digital Growth`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  icons: {
    icon: "/logo-mark.svg",
  },
  openGraph: {
    title: `${site.name} | Engineering, Operations & Digital Growth`,
    description: site.description,
    url: site.url,
    siteName: site.brand,
    type: "website",
    images: ["/logo-profile.svg"],
  },
  twitter: {
    card: "summary",
    title: `${site.name} | Engineering, Operations & Digital Growth`,
    description: site.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
