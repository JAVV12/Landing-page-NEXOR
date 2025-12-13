import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { processContent } from '../content/content';
import { jonathanToroInputs } from '../content/inputs.jonathanToro';

const inter = Inter({ subsets: ['latin'] });

// Procesar el contenido para obtener los metadatos SEO
const { inputs } = processContent(jonathanToroInputs);

export const metadata: Metadata = {
  title: inputs.seo.title,
  description: inputs.seo.description,
  keywords: inputs.seo.keywords?.join(', '),
  authors: [{ name: inputs.brand.name }],
  creator: inputs.brand.name,
  publisher: inputs.brand.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: inputs.seo.title,
    description: inputs.seo.description,
    type: 'website',
    locale: 'es_ES',
    siteName: inputs.brand.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: inputs.seo.title,
    description: inputs.seo.description,
    creator: '@jonathan_toro_oficial',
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
  verification: {
    google: 'TODO: Google Search Console verification code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
