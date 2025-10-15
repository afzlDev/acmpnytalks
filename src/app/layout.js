import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import Head from "next/head";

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
  ],
  openGraph: {
    title: "Free Text to Speech in Indian Languages - a.cmpny",
    description:
      "Instant AI text to speech for Malayalam, Bangla, Tamil, Hindi and more.",
    url: "https://yourdomain.com",
    siteName: "a.cmpny TTS",
    type: "website",
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
