import { siteUrl } from './seo'
import Script from 'next/script'
import './globals.css'
import './site-fonts.css'
import type { Metadata, Viewport } from 'next'
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'LeadWise Foundation',
  description: 'Transforming industries by addressing STEM leadership barriers and empowering marginalized voices.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preload" href="/fonts/cinzel-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/oswald-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>

      <body className="font-oswald font-sans bg-cream text-navy overflow-x-hidden" suppressHydrationWarning>

        {/* Google Analytics & Google Ads */}
        {process.env.VERCEL_ENV === "production" && <>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-T9GJJL0N2V"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-T9GJJL0N2V');
            gtag('config', 'AW-17987808548');
          `}
        </Script>
        </>}

        {children}
        <Analytics />

      </body>
    </html>
  )
}
