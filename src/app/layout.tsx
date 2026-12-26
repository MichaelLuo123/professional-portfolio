import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

const title = `${DATA.name} | Research & Projects`;

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: { default: title, template: `%s | ${DATA.name}` },
  description: DATA.description,
  authors: [{ name: DATA.name }],
  openGraph: {
    title,
    description: DATA.description,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { title, description: DATA.description, card: "summary" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body id="top" className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange>
          <Navbar />
          <main id="main" className="page-width">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
