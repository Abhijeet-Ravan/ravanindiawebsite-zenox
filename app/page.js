import LandingPage from './_components/LandingPage';

const homeStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Agni India',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: 'https://ravan.ai/',
  publisher: {
    '@type': 'Organization',
    name: 'Ravan.ai',
    url: 'https://ravan.ai/',
  },
  description:
    "India's real-time voice AI for Hinglish, Hindi, Tamil, and regional-language business calls.",
  offers: {
    '@type': 'Offer',
    price: '2999',
    priceCurrency: 'INR',
    url: 'https://ravan.ai/pricing',
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <LandingPage />
    </>
  );
}
