'use client';

import SiteImage from '@/app/components/SiteImage';
import { CheckCircle2, Shield, Headphones } from 'lucide-react';
import AnimateInView from '../home/AnimateInView';
import { useI18n } from '@/app/context/I18nContext';
import { getHomeContent } from '@/lib/home-content';
import { SITE_IMAGES, imageAlt } from '@/lib/image-seo';
import HomeHelpPaymentSection from '../home/HomeHelpPaymentSection';

export default function AboutSections() {
  const { locale } = useI18n();
  const copy = getHomeContent(locale);

  return (
    <>
      <section className="py-24 home-mesh relative overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
          aria-hidden
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimateInView animation="slide-right" className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
                ADS
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                {copy.about.title}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{copy.about.p1}</p>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{copy.about.p2}</p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-500/10 border border-sky-500/15">
                  <CheckCircle2 className="w-5 h-5 text-sky-500" />
                  <span className="text-slate-700 dark:text-slate-300 text-sm font-medium">
                    {copy.about.badge1}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-500/10 border border-sky-500/15">
                  <CheckCircle2 className="w-5 h-5 text-sky-500" />
                  <span className="text-slate-700 dark:text-slate-300 text-sm font-medium">
                    {copy.about.badge2}
                  </span>
                </div>
              </div>
            </AnimateInView>
            <AnimateInView animation="slide-left" delay={150} className="relative">
              <div
                className="absolute -inset-4 bg-gradient-to-br from-sky-400/30 to-blue-600/20 rounded-[2rem] blur-2xl home-float pointer-events-none"
                aria-hidden
              />
              <div className="relative bg-white/80 dark:bg-slate-800/90 backdrop-blur-sm rounded-3xl p-4 shadow-2xl border border-white/50 dark:border-slate-700 home-card-glow">
                <div className="w-full aspect-square rounded-2xl overflow-hidden home-image-frame">
                  <SiteImage
                    src={SITE_IMAGES.aboutTeam.path}
                    alt={imageAlt('aboutTeam', locale)}
                    width={600}
                    height={600}
                    className="object-cover w-full h-full"
                    sizes="(max-width: 1024px) 100vw, 480px"
                    quality={75}
                  />
                </div>
              </div>
            </AnimateInView>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimateInView animation="slide-right" delay={100} className="relative order-2 lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-green-500 rounded-3xl transform -rotate-3 opacity-20" />
              <div className="relative bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-2xl home-image-frame">
                <div className="w-full aspect-square rounded-3xl overflow-hidden">
                  <SiteImage
                    src={SITE_IMAGES.aboutMission.path}
                    alt={imageAlt('aboutMission', locale)}
                    width={600}
                    height={600}
                    className="object-cover w-full h-full"
                    sizes="(max-width: 1024px) 100vw, 480px"
                    quality={75}
                  />
                </div>
              </div>
            </AnimateInView>
            <AnimateInView animation="slide-left" delay={200} className="space-y-6 order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">{copy.mission.title}</h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{copy.mission.p1}</p>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{copy.mission.p2}</p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-sky-50 dark:bg-slate-800 p-4 rounded-xl home-card-glow">
                  <Shield className="w-8 h-8 text-sky-500 mb-2" />
                  <h3 className="font-semibold text-slate-900 dark:text-white">{copy.mission.card1}</h3>
                </div>
                <div className="bg-emerald-50 dark:bg-slate-800 p-4 rounded-xl home-card-glow">
                  <Headphones className="w-8 h-8 text-emerald-500 mb-2" />
                  <h3 className="font-semibold text-slate-900 dark:text-white">{copy.mission.card2}</h3>
                </div>
              </div>
            </AnimateInView>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimateInView animation="slide-right" className="space-y-6">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">{copy.offer.title}</h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{copy.offer.p1}</p>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{copy.offer.p2}</p>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg mt-6 home-card-glow">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-3">{copy.offer.listTitle}</h3>
                <ul className="space-y-2">
                  {copy.offer.list.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-violet-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateInView>
            <AnimateInView animation="slide-left" delay={150} className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-400 to-purple-500 rounded-3xl transform rotate-3 opacity-20" />
              <div className="relative bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-2xl home-image-frame">
                <div className="w-full aspect-square rounded-3xl overflow-hidden">
                  <SiteImage
                    src={SITE_IMAGES.aboutSolutions.path}
                    alt={imageAlt('aboutSolutions', locale)}
                    width={600}
                    height={600}
                    className="object-cover w-full h-full"
                    sizes="(max-width: 1024px) 100vw, 480px"
                    quality={75}
                  />
                </div>
              </div>
            </AnimateInView>
          </div>
        </div>
      </section>

      <HomeHelpPaymentSection />
    </>
  );
}
