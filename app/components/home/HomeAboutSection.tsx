'use client';

import SiteImage from '@/app/components/SiteImage';
import { CheckCircle2, Sparkles } from 'lucide-react';
import AnimateInView from './AnimateInView';
import { useI18n } from '@/app/context/I18nContext';
import { getHomeContent } from '@/lib/home-content';
import { SITE_IMAGES, imageAlt } from '@/lib/image-seo';

export default function HomeAboutSection() {
  const { locale } = useI18n();
  const copy = getHomeContent(locale);

  return (
    <section
      id="a-propos"
      className="relative overflow-hidden scroll-mt-24 py-20 sm:py-28 home-mesh bg-white dark:bg-slate-950"
    >
      <div
        className="pointer-events-none absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-sky-400/10 blur-3xl dark:bg-sky-500/15"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <AnimateInView animation="slide-right" className="order-2 lg:order-1">
            <div className="space-y-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-sky-800 dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-200">
                <Sparkles className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden />
                ADS
              </span>

              <div className="space-y-4">
                <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] dark:text-white">
                  {copy.about.title}
                </h2>
                <div
                  className="h-1 w-20 rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500"
                  aria-hidden
                />
              </div>

              <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                <p>{copy.about.p1}</p>
                <p>{copy.about.p2}</p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                {[copy.about.badge1, copy.about.badge2].map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/60"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-blue-700 text-white">
                      <CheckCircle2 className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateInView>

          {/* Photo — cadre classique arrondi */}
          <AnimateInView animation="slide-left" delay={150} className="order-1 lg:order-2">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:ml-auto">
              <div
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-sky-200/60 via-blue-100/40 to-indigo-200/50 blur-xl dark:from-sky-900/40 dark:via-blue-950/30 dark:to-indigo-900/40"
                aria-hidden
              />

              <div className="relative rounded-[1.75rem] border border-sky-200/80 bg-white p-3 shadow-xl shadow-slate-300/30 dark:border-slate-600 dark:bg-slate-900 dark:shadow-black/40 sm:rounded-[2rem] sm:p-4">
                <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200/80 dark:ring-slate-700 sm:rounded-3xl">
                  <div className="aspect-[4/5] w-full sm:aspect-square">
                    <SiteImage
                      src={SITE_IMAGES.aboutTeam.path}
                      alt={imageAlt('aboutTeam', locale)}
                      width={600}
                      height={600}
                      className="h-full w-full object-cover object-center"
                      sizes="(max-width: 1024px) 90vw, 480px"
                      quality={85}
                    />
                  </div>
                </div>
              </div>
            </div>
          </AnimateInView>
        </div>
      </div>
    </section>
  );
}
