import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://medixpromexico.com/'), // CAMBIAR: Usar el dominio final de producción
  title: {
    default: 'MedixPro S.A. de C.V. - Tecnología Médica Certificada',
    template: '%s | MedixPro S.A. de C.V.',
  },
  description:
    'Distribuidor líder de equipos médicos, mobiliario hospitalario y suministros de laboratorio en México. Venta, renta y soporte técnico especializado.',
  keywords: [
    'equipos médicos',
    'suministros médicos',
    'hospitales',
    'laboratorios',
    'MedixPro',
    'tecnología médica',
    'insumos para la salud',
    'mobiliario médico',
    'México',
  ],
  authors: [{ name: 'MedixPro S.A. de C.V.' }],
  creator: 'MedixPro S.A. de C.V.',
  publisher: 'MedixPro S.A. de C.V.',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://medixpro.com.mx',
    title: 'MedixPro S.A. de C.V. - Tecnología Médica Certificada',
    description: 'Distribuidor líder de equipos médicos y suministros para hospitales y laboratorios en México.',
    siteName: 'MedixPro S.A. de C.V.',
    images: [
      {
        url: '/images/medix.jpg',
        width: 1200,
        height: 630,
        alt: 'MedixPro - Tecnología Médica Certificada',
      },
    ],
  },
  icons: {
    icon: '/images/logo.jpeg',
    shortcut: '/images/logo.jpeg',
    apple: '/images/logo.jpeg',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MedixPro S.A. de C.V. - Tecnología Médica',
    description: 'Distribuidor de equipos médicos y suministros certificados en México.',
    images: ['/images/medix.jpg'],
    creator: '@medixpro',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
