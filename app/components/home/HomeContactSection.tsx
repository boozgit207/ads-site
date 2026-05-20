'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Send, Loader2, MessageCircle } from 'lucide-react';
import AnimateInView from './AnimateInView';
import SectionHeading from './SectionHeading';
import { useI18n } from '@/app/context/I18nContext';
import { CONTACT } from '@/lib/config';
import { showToast } from '../Toast';

const copy = {
  fr: {
    label: 'Devis',
    title: 'Demander un devis',
    subtitle: 'Disponibles du lundi au vendredi de 8h à 18h, samedi de 9h à 13h.',
    formTitle: 'Envoyer un message',
    coordsTitle: 'Nos coordonnées',
    coordsDesc: 'Contactez-nous pour un devis, une commande ou une question technique.',
    name: 'Nom complet',
    email: 'Email',
    phone: 'Téléphone',
    subject: 'Sujet',
    message: 'Message',
    send: 'Envoyer le message',
    sending: 'Envoi en cours…',
    subjects: {
      quote: 'Demande de devis',
      order: 'Commande / disponibilité',
      technical: 'Question technique',
      other: 'Autre',
    },
    success: 'Message envoyé ! Nous vous répondrons rapidement.',
    error: 'Erreur lors de l’envoi. Réessayez ou contactez-nous sur WhatsApp.',
    whatsapp: 'WhatsApp',
  },
  en: {
    label: 'Quote',
    title: 'Request a quote',
    subtitle: 'Available Monday–Friday 8am–6pm, Saturday 9am–1pm.',
    formTitle: 'Send a message',
    coordsTitle: 'Our details',
    coordsDesc: 'Contact us for a quote, an order or a technical question.',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone',
    subject: 'Subject',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    subjects: {
      quote: 'Quote request',
      order: 'Order / availability',
      technical: 'Technical question',
      other: 'Other',
    },
    success: 'Message sent! We will get back to you shortly.',
    error: 'Failed to send. Try again or reach us on WhatsApp.',
    whatsapp: 'WhatsApp',
  },
} as const;

export default function HomeContactSection() {
  const { locale } = useI18n();
  const t = copy[locale === 'en' ? 'en' : 'fr'];
  const whatsappHref = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}`;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: t.subjects.quote,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        showToast(t.success, 'success');
        setForm({
          name: '',
          email: '',
          phone: '',
          subject: t.subjects.quote,
          message: '',
        });
      } else {
        showToast(data.error || t.error, 'error');
      }
    } catch {
      showToast(t.error, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-shadow';

  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-white via-sky-50/30 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label={t.label} title={t.title} subtitle={t.subtitle} align="center" />

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
          <AnimateInView
            animation="fade-up"
            delay={80}
            className="lg:col-span-2 space-y-6"
          >
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-sky-100 dark:border-sky-900/50 shadow-lg shadow-sky-500/5">
              <h3 className="text-xl font-bold text-sky-800 dark:text-sky-300 mb-2">
                {t.coordsTitle}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">{t.coordsDesc}</p>
              <ul className="space-y-5">
                <li className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                  </div>
                  <span className="whitespace-pre-line pt-1">{CONTACT.address}</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                  </div>
                  <div className="flex flex-col">
                    <span>{CONTACT.phoneOrange}</span>
                    <span>{CONTACT.phoneMtn}</span>
                  </div>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                  </div>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                  >
                    {CONTACT.email}
                  </a>
                </li>
              </ul>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors shadow-lg shadow-emerald-600/25"
              >
                <MessageCircle className="w-5 h-5" />
                {t.whatsapp}
              </a>
            </div>
          </AnimateInView>

          <AnimateInView animation="fade-up" delay={160} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="p-8 md:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 shadow-xl shadow-slate-200/40 dark:shadow-black/20"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                {t.formTitle}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {t.name} *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {t.email} *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {t.phone}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    {t.subject} *
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value={t.subjects.quote}>{t.subjects.quote}</option>
                    <option value={t.subjects.order}>{t.subjects.order}</option>
                    <option value={t.subjects.technical}>{t.subjects.technical}</option>
                    <option value={t.subjects.other}>{t.subjects.other}</option>
                  </select>
                </div>
              </div>
              <div className="mb-6">
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  {t.message} *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-y min-h-[120px]`}
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="home-btn-premium inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 text-white font-semibold hover:from-sky-500 hover:to-blue-600 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg shadow-sky-600/25"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t.sending}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t.send}
                  </>
                )}
              </button>
            </form>
          </AnimateInView>
        </div>
      </div>
    </section>
  );
}
