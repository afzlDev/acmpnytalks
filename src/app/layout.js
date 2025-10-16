import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Free Text to Speech | Malayalam, Bangla, Tamil & More - a.cmpny",
  description:
    "Convert text to natural AI voices in Malayalam, Bangla, Tamil, Hindi, Telugu, and more Indian languages instantly.",
  keywords: [
    "text to speech malayalam",
    "bangla tts",
    "indian voices",
    "tamil text to speech",
    "hindi voice generator",
    "ai voice india",
    "free tts tool",
    "text to audio converter",
    "tts maker",
    "online text to speech",
    "tts",
    
  ],
  openGraph: {
    title: "Free Text to Speech in Indian Languages - a.cmpny",
    description:
      "Instant AI text to speech for Malayalam, Bangla, Tamil, Hindi and more.",
    url: "https://acmpny.in",
    siteName: "a.cmpny TTS",
    type: "website",
    images: [
      {
        url: "https://acmpny.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "a.cmpny - Free Text to Speech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Text to Speech | a.cmpny",
    description: "Convert text to natural AI voice instantly in Indian languages.",
    images: ["https://acmpny.in/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Basic SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#0d0d0d" />
        <link rel="canonical" href="https://acmpny.in" />
        <meta name="keywords" content={metadata.keywords.join(", ")} />

        {/* Open Graph */}
        <meta property="og:title" content={metadata.openGraph.title} />
        <meta property="og:description" content={metadata.openGraph.description} />
        <meta property="og:type" content={metadata.openGraph.type} />
        <meta property="og:url" content={metadata.openGraph.url} />
        <meta property="og:site_name" content={metadata.openGraph.siteName} />
        <meta property="og:image" content={metadata.openGraph.images[0].url} />
        <meta property="og:image:width" content={metadata.openGraph.images[0].width} />
        <meta property="og:image:height" content={metadata.openGraph.images[0].height} />
        <meta property="og:image:alt" content={metadata.openGraph.images[0].alt} />

        {/* Twitter Card */}
        <meta name="twitter:card" content={metadata.twitter.card} />
        <meta name="twitter:title" content={metadata.twitter.title} />
        <meta name="twitter:description" content={metadata.twitter.description} />
        <meta name="twitter:image" content={metadata.twitter.images[0]} />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-J5N5SDXK19"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"       // <-- required
          strategy="afterInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-J5N5SDXK19');
          `}
        </Script>

        {/* JSON-LD Structured Data */}
        <Script
          id="JSON-LD"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "a.cmpny Talks - Text to Speech",
              "applicationCategory": "MultimediaApplication",
              "operatingSystem": "Web",
              "url": "https://acmpny.in",
              "description":
                "Free text-to-speech converter supporting Malayalam, Bangla, Tamil, Hindi, Telugu, and more Indian languages.",
              "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
              "author": { "@type": "Organization", "name": "a.cmpny" },
              "publisher": { "@type": "Organization", "name": "a.cmpny" },
            }),
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {/* Main H1 should be in the page content, not layout */}
        {children}

        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
