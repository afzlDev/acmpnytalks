import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
    "Supports Indian languages like Malayalam, Bangla, Tamil, Hindi, Telugu, Kannada, Gujarati, Marathi, Odia, Urdu, Punjabi. Convert text to voice instantly with natural AI voices.",
  keywords: [
    "text to speech malayalam",
    "bangla tts",
    "indian voices",
    "tamil text to speech",
    "hindi voice generator",
    "ai voice india",
    "free tts tool",
    "text to audio converter"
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
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#0d0d0d" />
        <link rel="canonical" href="https://acmpny.in" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "a.cmpny Talks - Text to Speech",
              "applicationCategory": "Multimedia",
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
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
