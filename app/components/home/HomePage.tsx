'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '../Header';
import HeroCarousel from './HeroCarousel';
import AnimateInView from './AnimateInView';
import SectionHeading from './SectionHeading';
import HomeCategoriesGrid from './HomeCategoriesGrid';
import HomePartnerBrands from './HomePartnerBrands';
import HomeAboutSection from './HomeAboutSection';
import HomeContactSection from './HomeContactSection';
import Footer from '../Footer';
import StarRating from '../StarRating';
import {
  Shield,
  Truck,
  Headphones,
  ArrowRight,
  CheckCircle2,
  Award,
} from 'lucide-react';

import { useI18n } from '../../context/I18nContext';
import { useCart } from '../../context/CartContext';
import { optimizeCloudinaryUrl } from '@/lib/cloudinary-image';
import { getProductDisplayName, getProductImageAlt } from '@/lib/image-seo';
import { getHomeContent } from '@/lib/home-content';
import { pickHomeCatalogCategories } from '@/lib/home-categories-order';
import { CONTACT } from '@/lib/config';
import ProductCardActions from '../products/ProductCardActions';

import type { HomeCategoryItem } from './HomeCategoriesGrid';

interface HomePageProps {
  categories?: HomeCategoryItem[];
}

const featureMeta = [
  {
    icon: Shield,
    color: 'text-sky-600 dark:text-sky-300',
    bgColor: 'bg-sky-100 dark:bg-sky-950/80',
    ring: 'ring-sky-400/40',
    borderAccent: 'border-sky-400/70',
    titleClass:
      'bg-gradient-to-r from-sky-700 via-cyan-600 to-teal-600 dark:from-sky-300 dark:via-cyan-300 dark:to-teal-300 bg-clip-text text-transparent',
  },
  {
    icon: Truck,
    color: 'text-emerald-600 dark:text-emerald-300',
    bgColor: 'bg-emerald-100 dark:bg-emerald-950/80',
    ring: 'ring-emerald-400/40',
    borderAccent: 'border-emerald-400/70',
    titleClass:
      'bg-gradient-to-r from-emerald-700 via-green-600 to-lime-600 dark:from-emerald-300 dark:via-green-300 dark:to-lime-300 bg-clip-text text-transparent',
  },
  {
    icon: Headphones,
    color: 'text-violet-600 dark:text-violet-300',
    bgColor: 'bg-violet-100 dark:bg-violet-950/80',
    ring: 'ring-violet-400/40',
    borderAccent: 'border-violet-400/70',
    titleClass:
      'bg-gradient-to-r from-violet-700 via-fuchsia-600 to-pink-600 dark:from-violet-300 dark:via-fuchsia-300 dark:to-pink-300 bg-clip-text text-transparent',
  },
  {
    icon: Award,
    color: 'text-amber-600 dark:text-amber-300',
    bgColor: 'bg-amber-100 dark:bg-amber-950/80',
    ring: 'ring-amber-400/40',
    borderAccent: 'border-amber-400/70',
    titleClass:
      'bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 dark:from-amber-300 dark:via-orange-300 dark:to-rose-300 bg-clip-text text-transparent',
  },
];

export default function HomePage({ categories }: HomePageProps) {
  const { locale } = useI18n();
  const { addToCart } = useCart();
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const copy = getHomeContent(locale);

  const features = featureMeta.map((meta, i) => ({
    ...meta,
    title: copy.features.items[i].title,
    description: copy.features.items[i].description,
  }));

  const catalogCategories = pickHomeCatalogCategories(categories ?? []);
  const whatsappHref = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}`;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const savedDarkMode = localStorage.getItem('ads-dark-mode');
    const isDarkMode =
      savedDarkMode === 'true' ||
      (!savedDarkMode && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setIsDark(isDarkMode);
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    const loadFeaturedProducts = async () => {
      try {
        const response = await fetch('/api/featured-products', { cache: 'no-store' });
        if (!response.ok) return;
        const data = await response.json();
        if (data.products) {
          setFeaturedProducts(data.products.filter((p: { image?: string | null }) => p.image));
        }
      } catch (error) {
        console.error('Erreur lors du chargement des produits vedettes:', error);
      } finally {
        setIsLoadingProducts(false);
      }
    };
    loadFeaturedProducts();
  }, [isMounted]);

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950 home-page-root">
      <Header />

      <div className="relative">
        <div className="relative z-10">
          <HeroCarousel
            badge={copy.heroBadge}
            translations={{
              title1: copy.hero.slide1.title,
              subtitle1: copy.hero.slide1.subtitle,
              cta1: copy.hero.slide1.cta,
              title2: copy.hero.slide2.title,
              subtitle2: copy.hero.slide2.subtitle,
              cta2: copy.hero.slide2.cta,
              title3: copy.hero.slide3.title,
              subtitle3: copy.hero.slide3.subtitle,
              cta3: copy.hero.slide3.cta,
              contact: 'WhatsApp',
              contactHref: whatsappHref,
            }}
            isDark={isDark}
            locale={locale}
          />
        </div>

        <div id="accueil-contenu" className="scroll-mt-20 relative z-10" aria-hidden />

        {/* Pourquoi nous choisir (remplace ADS en chiffres) */}
        <section className="py-24 bg-gradient-to-b from-white via-sky-50/40 to-violet-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title={locale === 'fr' ? 'Pourquoi nous choisir' : 'Why choose us'}
              subtitle={copy.features.title}
              label={locale === 'fr' ? 'Nos engagements' : 'Our commitments'}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <AnimateInView
                  key={index}
                  animation="fade-up"
                  delay={index * 80}
                  className={`group p-6 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-l-4 ${feature.borderAccent} border border-slate-200/90 dark:border-slate-700/80 shadow-lg shadow-slate-200/50 dark:shadow-black/30 ring-1 ${feature.ring} home-card-glow`}
                >
                  <div
                    className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 ring-2 ring-white/60 dark:ring-slate-800/80 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <h3 className={`text-lg font-bold mb-2 ${feature.titleClass}`}>{feature.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {feature.description}
                  </p>
                </AnimateInView>
              ))}
            </div>
          </div>
        </section>

        <HomePartnerBrands />

        <HomeAboutSection />

        <HomeCategoriesGrid categories={catalogCategories} />

        {/* Featured Products Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-900">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                  {copy.featured.title}
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl">{copy.featured.subtitle}</p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sky-700 hover:text-sky-800 font-semibold mt-4 md:mt-0"
              >
                {copy.sectionTitles.viewAll}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {isLoadingProducts ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-slate-200 dark:bg-slate-700 h-64 rounded-2xl" />
                  </div>
                ))}
              </div>
            ) : featuredProducts.length === 0 ? (
              <p className="text-center text-slate-500 py-8">
                {locale === 'fr'
                  ? 'Aucun produit vedette avec image pour le moment.'
                  : 'No featured products with images yet.'}
              </p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {featuredProducts
                  .filter((p) => p.image)
                  .slice(0, 8)
                  .map((product) => (
                    <div
                      key={product.id}
                      className="product-card group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.1)] hover:-translate-y-2.5 transition-all duration-400"
                    >
                      <Link
                        href={`/product/${product.slug || product.id}`}
                        className="block relative h-48 bg-slate-100 overflow-hidden"
                      >
                        <img
                          src={optimizeCloudinaryUrl(product.image, 400)}
                          alt={getProductImageAlt(product, locale)}
                          width={400}
                          height={300}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                          <div className="px-3 py-1.5 bg-green-700 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            En stock
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                          <span className="text-white text-sm font-medium bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                            Voir détails
                          </span>
                        </div>
                      </Link>
                      <div className="p-4">
                        <div className="text-xs font-medium text-sky-700 mb-1">
                          {product.laboratory}
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2">
                          {getProductDisplayName(product, locale)}
                        </h3>
                        <p className="text-sm text-slate-600 mb-2 line-clamp-2">
                          {product.category || copy.featured.fallbackCategory}
                        </p>
                        <div className="mb-3">
                          <StarRating rating={product.averageRating || 0} size={14} />
                        </div>
                        <ProductCardActions
                          href={`/product/${product.slug || product.id}`}
                          price={product.price || 0}
                          inStock={(product.stock ?? 0) > 0}
                          onAddToCart={() => {
                            if (product.price && product.price > 0) {
                              addToCart(product);
                            }
                          }}
                          locale={locale}
                          priceOnRequest={locale === 'fr' ? 'Prix sur demande' : 'Price on request'}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </section>

        <HomeContactSection />

        {/* CTA Section */}
        <section className="py-20 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateInView
              animation="scale-up"
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-800 p-12 lg:p-16 home-shine border border-white/10 shadow-2xl shadow-sky-600/25"
            >
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                  }}
                />
              </div>

              <div className="relative grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{copy.cta.title}</h2>
                  <p className="text-lg text-sky-100 mb-8">{copy.cta.subtitle}</p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="home-btn-premium inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-sky-700 font-semibold hover:bg-emerald-50 transition-all shadow-lg"
                    >
                      {copy.cta.primary}
                      <ArrowRight className="w-5 h-5" />
                    </a>
                    <Link
                      href="/products"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-400"
                    >
                      {copy.cta.secondary}
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {copy.cta.bullets
                    .map((text, index) => {
                      const icons = [CheckCircle2, Truck, Headphones, Shield];
                      const Icon = icons[index] || CheckCircle2;
                      return { icon: Icon, text };
                    })
                    .map((item, index) => (
                      <AnimateInView
                        key={index}
                        animation="fade-up"
                        delay={200 + index * 80}
                        className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/15 hover:bg-white/15 transition-colors"
                      >
                        <item.icon className="w-6 h-6 flex-shrink-0" />
                        <span className="text-white font-medium">{item.text}</span>
                      </AnimateInView>
                    ))}
                </div>
              </div>
            </AnimateInView>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
