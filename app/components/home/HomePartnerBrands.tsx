'use client';

import Link from 'next/link';
import AnimateInView from './AnimateInView';
import SectionHeading from './SectionHeading';
import { PARTNER_LABS } from '@/lib/lab-logos';
import LabLogo from '../LabLogo';
import { useI18n } from '@/app/context/I18nContext';

export default function HomePartnerBrands() {
  const { locale } = useI18n();
  const isFr = locale === 'fr';

  return (
    <section
      id="marques"
      className="py-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 relative overflow-hidden scroll-mt-24 border-y border-sky-100/80 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={isFr ? 'Marques' : 'Brands'}
          title={isFr ? 'Nos partenaires' : 'Our partners'}
          subtitle={
            isFr
              ? 'Réactifs Fortress Diagnostics, Hightop, Liofilchem et Bioline — stock et livraison au Cameroun.'
              : 'Fortress Diagnostics, Hightop, Liofilchem and Bioline reagents — stock and delivery in Cameroon.'
          }
          align="center"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PARTNER_LABS.map((lab, index) => (
            <AnimateInView key={lab.id} animation="fade-up" delay={index * 90} duration={1100}>
              <Link
                href={`/products/${lab.slug}`}
                className="group flex flex-col items-center justify-center h-full min-h-[200px] p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-sky-200/70 dark:border-sky-900/50 shadow-lg shadow-sky-500/10 hover:border-sky-400 hover:shadow-xl hover:shadow-sky-500/20 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="w-full max-w-[200px] aspect-[4/3] flex items-center justify-center mb-4">
                  <LabLogo slug={lab.slug} nom={lab.name} size="lg" className="w-full h-full" />
                </div>
                <h3 className="text-center text-lg font-bold text-sky-700 dark:text-sky-300 group-hover:text-sky-600 transition-colors">
                  {lab.name}
                </h3>
              </Link>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  );
}
