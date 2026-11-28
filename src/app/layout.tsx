import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { Preloader } from "@/components/preloader/preloader";
import { CommandTerminal } from "@/components/terminal/command-terminal";
import { SiteCursor } from "@/components/cursor/site-cursor";
import { LinkClickTracker } from "@/components/analytics/link-click-tracker";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const description = `${site.name} — ${site.role} in ${site.location}. ${site.tagline}`;
// Umami's website ID is public; an env var can override it for another deployment.
const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || "c7f535de-adb4-49d5-9a28-b0242ce434c5";
const analyticsEnabled = process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} — ${site.role}`, template: `%s — ${site.name}` },
  description,
  applicationName: `${site.name} — Portfolio`,
  authors: [{ name: site.name, url: site.contact.github.url }],
  creator: site.name,
  keywords: [site.name, "Frontend Engineer", "React", "Next.js", "TypeScript", "Portfolio", "Cairo", "Egypt"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.role}`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B1D32",
  colorScheme: "dark light",
};

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-preloading=""
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}` }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-[200] rounded-md bg-accent px-4 py-2 font-mono text-sm text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <noscript>
          <style>{`#preloader{display:none!important}html[data-preloading]{overflow:auto}html[data-preloading] main,html[data-preloading] [data-logo-target] svg{opacity:1}`}</style>
        </noscript>
        <SmoothScroll>
          <Preloader />
          {children}
          {modal}
          <CommandTerminal />
          <SiteCursor />
          {analyticsEnabled && (
            <>
              <LinkClickTracker />
              <Script src="https://cloud.umami.is/script.js" data-website-id={umamiWebsiteId} strategy="afterInteractive" />
            </>
          )}
        </SmoothScroll>
      </body>
    </html>
  );
}
