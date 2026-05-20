'use client';

import SiteImage from '@/app/components/SiteImage';
import Link from 'next/link';
import {
  HelpCircle,
  CreditCard,
  Phone,
  MessageCircle,
  ChevronRight,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import AnimateInView from './AnimateInView';
import SectionHeading from './SectionHeading';
import { useI18n } from '@/app/context/I18nContext';
import { CONTACT } from '@/lib/config';

const copy = {
  fr: {
    label: 'Services',
    title: 'Aide & paiement',
    subtitle:
      'Commandez en ligne, payez en toute sécurité et contactez notre équipe pour toute question.',
    helpTitle: 'Centre d’aide',
    helpDesc:
      'FAQ commandes, livraison, retours et support technique pour vos réactifs de laboratoire.',
    helpCta: 'Consulter l’aide',
    paymentTitle: 'Modes de paiement',
    paymentDesc:
      'Orange Money et MTN Mobile Money. Instructions détaillées et reçu après confirmation de commande.',
    orangeSteps: [
      'Composez #150#',
      'Transfert d’argent → marchand 697 12 13 28',
      'Montant de la commande + code secret',
    ],
    mtnSteps: [
      'Composez *126#',
      'Transfert vers le numéro marchand ADS',
      'Conservez la confirmation de paiement',
    ],
    deliveryNote: 'Retrait gratuit à Yaoundé · Livraison nationale sous 72h',
    secureNote: 'Paiements traités par les opérateurs · Données protégées',
  },
  en: {
    label: 'Services',
    title: 'Help & payment',
    subtitle: 'Order online, pay securely and reach our team for any question.',
    helpTitle: 'Help center',
    helpDesc: 'FAQ on orders, delivery, returns and technical support for lab reagents.',
    helpCta: 'Browse help',
    paymentTitle: 'Payment methods',
    paymentDesc: 'Orange Money and MTN Mobile Money. Full instructions and receipt after confirmation.',
    orangeSteps: [
      'Dial #150#',
      'Money transfer → merchant 697 12 13 28',
      'Order amount + secret code',
    ],
    mtnSteps: [
      'Dial *126#',
      'Transfer to ADS merchant number',
      'Keep payment confirmation',
    ],
    deliveryNote: 'Free pickup in Yaoundé · Nationwide delivery within 72h',
    secureNote: 'Payments via operators · Protected data',
  },
} as const;

export default function HomeHelpPaymentSection() {
  const { locale } = useI18n();
  const t = copy[locale === 'en' ? 'en' : 'fr'];
  const whatsappHref = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}`;

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.label} title={t.title} subtitle={t.subtitle} align="center" />

        <div className="grid lg:grid-cols-2 gap-8">
          <AnimateInView animation="fade-up" delay={0}>
            <div className="h-full p-8 rounded-3xl bg-white dark:bg-slate-900 border border-violet-200/70 dark:border-violet-900/40 shadow-lg shadow-violet-500/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-violet-100 dark:bg-violet-950 flex items-center justify-center">
                  <HelpCircle className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                </div>
                <h3 className="text-xl font-bold text-violet-800 dark:text-violet-300">
                  {t.helpTitle}
                </h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">{t.helpDesc}</p>
              <ul className="space-y-3 mb-6 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-sky-500 flex-shrink-0" />
                  {t.deliveryNote}
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  {t.secureNote}
                </li>
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/help"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-colors"
                >
                  {t.helpCta}
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </AnimateInView>

          <AnimateInView animation="fade-up" delay={100}>
            <div className="h-full p-8 rounded-3xl bg-white dark:bg-slate-900 border border-amber-200/70 dark:border-amber-900/40 shadow-lg shadow-amber-500/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300">
                  {t.paymentTitle}
                </h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-6">{t.paymentDesc}</p>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200/60 dark:border-orange-900/40">
                  <div className="flex items-center gap-3 mb-3">
                    <SiteImage
                      src="/images/logo_orange_money.jpg"
                      alt="Orange Money"
                      width={72}
                      height={36}
                      className="h-9 w-auto object-contain rounded"
                    />
                    <span className="font-semibold text-orange-800 dark:text-orange-300 text-sm">
                      Orange Money
                    </span>
                  </div>
                  <ol className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 list-decimal list-inside">
                    {t.orangeSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
                <div className="p-4 rounded-2xl bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200/60 dark:border-yellow-900/40">
                  <div className="flex items-center gap-3 mb-3">
                    <SiteImage
                      src="/images/logo_mtn_money.png"
                      alt="MTN Mobile Money"
                      width={72}
                      height={36}
                      className="h-9 w-auto object-contain rounded"
                    />
                    <span className="font-semibold text-yellow-800 dark:text-yellow-300 text-sm">
                      MTN MoMo
                    </span>
                  </div>
                  <ol className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 list-decimal list-inside">
                    {t.mtnSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <Phone className="w-4 h-4 text-sky-500" />
                <span>
                  Orange {CONTACT.phoneOrange} · MTN {CONTACT.phoneMtn}
                </span>
              </div>
            </div>
          </AnimateInView>
        </div>
      </div>
    </section>
  );
}
