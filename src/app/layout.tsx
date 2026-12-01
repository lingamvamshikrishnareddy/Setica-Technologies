import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://services.setica.in'),
  title: {
    default: 'Setica Services — AI Engineering, Fine-Tuning, Deployment & App Development',
    template: '%s | Setica Services',
  },
  description:
    'Setica Services (services.setica.in) delivers enterprise AI data preparation & cleaning, pre/post-training, model fine-tuning, deployment assistance, Forward Deployment Engineers (FDE), and full-stack software development.',
  keywords:
    'Setica Services, services.setica.in, AI fine-tuning, AI data prep, pre-training, post-training, AI model deployment, Forward Deployment Engineer, enterprise AI services, app development',
  authors: [{ name: 'Setica' }],
  alternates: {
    canonical: 'https://services.setica.in',
  },
  openGraph: {
    title: 'Setica Services — Enterprise AI Engineering & Development Services',
    description:
      'AI data prep, pre/post-training, fine-tuning, model deployment, Forward Deployment Engineers, and custom software delivery.',
    url: 'https://services.setica.in',
    siteName: 'Setica Services',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className={inter.variable}>
        {/* Loader */}
        <div className="loader-wrapper">
          <div className="loader"></div>
        </div>

        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}