
import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { AuthProvider } from '@/context/auth-provider';
import ToasterProvider from '@/components/toaster-provider';


export const metadata: Metadata = {
  title: 'PMInternMatch',
  description: 'AI-powered internship matching to launch your career.',
  metadataBase: new URL('https://pm-intern-match.com'),
  openGraph: {
    title: 'PMInternMatch',
    description: 'AI-powered internship matching to launch your career.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PMInternMatch - AI-Powered Internship Matching',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
          <AuthProvider>
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
            <ToasterProvider />
          </AuthProvider>
      </body>
    </html>
  );
}
