import { Metadata } from 'next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AboutSections from '../components/about/AboutSections';
import { absoluteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'À propos | ADS - Angela Diagnostics et Services',
  description:
    'Angela Diagnostics et Services — distributeur de réactifs de laboratoire au Cameroun. Fortress Diagnostics, Bioline, livraison nationale.',
  alternates: { canonical: absoluteUrl('/about') },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Header />
      <main className="flex-1">
        <AboutSections />
      </main>
      <Footer />
    </div>
  );
}
