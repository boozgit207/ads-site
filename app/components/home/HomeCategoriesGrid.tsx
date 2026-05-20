'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, FlaskConical } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useI18n } from '@/app/context/I18nContext';
import { pickHomeCatalogCategories, type CatalogCategoryForHome } from '@/lib/home-categories-order';
import { resolveHomeCategoryImage } from '@/lib/catalog-category-images';

export type HomeCategoryItem = CatalogCategoryForHome;

interface HomeCategoriesGridProps {
  categories: HomeCategoryItem[];
}

function getCategoryImage(cat: HomeCategoryItem, index: number): string {
  return resolveHomeCategoryImage(cat.nom, index);
}

export default function HomeCategoriesGrid({ categories }: HomeCategoriesGridProps) {
  const { locale } = useI18n();
  const isFr = locale === 'fr';
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const displayed = pickHomeCatalogCategories(categories);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons, displayed.length]);

  const scrollBy = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
    setTimeout(updateScrollButtons, 350);
  };

  if (displayed.length === 0) {
    return null;
  }

  return (
    <section id="categories" className="py-24 bg-white dark:bg-slate-950 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={isFr ? 'Nos produits' : 'Our products'}
          title={
            isFr
              ? 'Catalogue moderne de réactifs laboratoire'
              : 'Modern laboratory reagents catalog'
          }
          subtitle={
            isFr
              ? 'Une large gamme de solutions diagnostiques adaptées aux laboratoires, cliniques et centres médicaux modernes.'
              : 'A wide range of diagnostic solutions for modern laboratories, clinics and medical centers.'
          }
          align="center"
        />

        <div className="relative group/carousel">
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scrollBy('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center text-slate-700 hover:bg-sky-50 hover:text-sky-600 transition-all opacity-0 group-hover/carousel:opacity-100 md:opacity-100"
              aria-label={isFr ? 'Précédent' : 'Previous'}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollBy('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center text-slate-700 hover:bg-sky-50 hover:text-sky-600 transition-all opacity-0 group-hover/carousel:opacity-100 md:opacity-100"
              aria-label={isFr ? 'Suivant' : 'Next'}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <div
            ref={scrollRef}
            onScroll={updateScrollButtons}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-2 px-2 scrollbar-thin scrollbar-thumb-slate-300"
            style={{ scrollbarWidth: 'thin' }}
          >
            {displayed.map((cat, index) => {
              const labSlug = cat.laboratoire?.slug;
              const href =
                labSlug && cat.slug
                  ? `/products/${labSlug}/${cat.slug}`
                  : labSlug
                    ? `/products/${labSlug}`
                    : '/products';
              const imgSrc = getCategoryImage(cat, index);

              return (
                <Link
                  key={cat.id}
                  href={href}
                  className="product-card group flex-shrink-0 w-[min(100%,280px)] sm:w-[300px] snap-start flex flex-col rounded-3xl bg-white border border-slate-200/90 overflow-hidden home-card-glow transition-all duration-400 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                >
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={cat.nom}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-400 group-hover:scale-110"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-sky-50 to-blue-100">
                        <FlaskConical className="w-14 h-14 text-sky-400" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors line-clamp-2">
                      {cat.nom}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1 line-clamp-3">
                      {cat.description ||
                        (isFr
                          ? 'Découvrez nos réactifs et solutions pour cette spécialité.'
                          : 'Discover our reagents and solutions for this specialty.')}
                    </p>
                    <span className="home-btn-gradient mt-4 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold w-fit">
                      {isFr ? 'Découvrir' : 'Discover'}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sky-800 font-semibold hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200 transition-colors"
          >
            {isFr ? 'Voir tout le catalogue' : 'View full catalog'}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
