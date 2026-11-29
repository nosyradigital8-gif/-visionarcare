import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Visionar Care | Property Management in Naro Moru, Nyeri',
  description: 'Trusted property management, houses for rent and tenant support in Naro Moru, Nyeri County and nearby towns.',
  keywords: ['property management Naro Moru', 'houses for rent Nyeri', 'property manager Naro Moru', 'rental homes Nanyuki'],
  openGraph: {
    title: 'Visionar Care | Property Management in Naro Moru',
    description: 'Thoughtful property management and well-kept homes across Naro Moru and Nyeri County.',
    type: 'website',
    locale: 'en_KE',
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'RealEstateAgent'],
  name: 'Visionar Care',
  description: 'Property management and rental services in Naro Moru, Nyeri County, Kenya.',
  telephone: '+254711843542',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Opposite Chieni Supermarket',
    addressLocality: 'Naro Moru',
    addressRegion: 'Nyeri County',
    addressCountry: 'KE',
  },
  areaServed: ['Naro Moru', 'Nyeri', 'Karatina', 'Nanyuki'],
  openingHours: 'Mo-Sa 08:00-18:00',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        {children}
      </body>
    </html>
  );
}
