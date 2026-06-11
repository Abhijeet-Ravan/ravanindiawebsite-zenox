import Script from 'next/script'
import './globals.css';

export const metadata = {
  metadataBase: new URL('https://ravan.ai'),
  title: 'Agni India - Voice AI Built for Bharat | Ravan.ai',
  description:
    "India's most natural real-time voice AI. Hinglish, Hindi, Tamil + 8 more languages. Sub-300ms latency. Starting Rs 2,999/month.",
  keywords:
    'voice AI India, Hindi voice AI, Hinglish AI, voice bot India, conversational AI India',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: 'https://assets.cdn.filesafe.space/LK2LrQP5tkIZ3ahmumnr/media/69fe91bde4086e455f87044c.png',
    apple: 'https://assets.cdn.filesafe.space/LK2LrQP5tkIZ3ahmumnr/media/69fe91bde4086e455f87044c.png',
  },
  openGraph: {
    title: 'Agni India - Voice AI Built for Bharat',
    description:
      "India's most natural voice AI. Hinglish, Hindi, Tamil + 8 more. Sub-300ms. Rs 2,999/month.",
    url: '/',
    siteName: 'Ravan.ai',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary',
    title: 'Agni India - Voice AI Built for Bharat | Ravan.ai',
    description:
      "India's most natural real-time voice AI. Hinglish, Hindi, Tamil + 8 more languages. Sub-300ms latency.",
  },
};

export const viewport = {
  themeColor: '#060606',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        {children}

        <Script
          src="/ravan-attribution-keeper.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}