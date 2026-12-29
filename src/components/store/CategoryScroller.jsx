import React, { useState } from 'react';
import { LayoutGrid, ChevronUp, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useStore } from '../../context/StoreContext';
import { toBengaliDigits } from '../../utils/formatters';

export const CategoryScroller = () => {
  const { selectedCategory, setSelectedCategory, products, categoryImages, lang } = useStore();
  const [showAll, setShowAll] = useState(false);

  const allCategories = CATEGORIES.filter((c) => c.id !== 'all');
  const visibleCategories = showAll ? allCategories : allCategories.slice(0, 5);

  const getCount = (catId) => {
    return products.filter((p) => p.category === catId).length;
  };

  const handleSelect = (catId) => {
    setSelectedCategory(catId);
    const prodEl = document.getElementById('products-catalog-section');
    if (prodEl) {
      prodEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-7 bg-slate-50/80 dark:bg-slate-900/60 border-b border-slate-200/80 dark:border-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {lang === 'bn' ? 'ক্যাটাগরি অনুযায়ী কিনুন' : 'Shop by Category'}
          </h2>

          <div className="flex items-center gap-3">
            {showAll && (
              <button
                onClick={() => setShowAll(false)}
                className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 flex items-center gap-1"
              >
                <ChevronUp size={14} />
                <span>{lang === 'bn' ? 'সংক্ষিপ্ত করুন' : 'Show Less'}</span>
              </button>
            )}
            <button
              onClick={() => handleSelect('all')}
              className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline flex items-center gap-1"
            >
              <span>{lang === 'bn' ? 'সব পণ্য' : 'All Products'}</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* Single-Line Grid (Collapsed) OR Full Grid (Expanded), ZERO Horizontal Scroll */}
        <div
          className={
            showAll
              ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5'
              : 'grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4'
          }
        >
          {visibleCategories.map((cat, idx) => {
            const count = getCount(cat.id);
            const isSelected = selectedCategory === cat.id;
            const imgSrc = categoryImages[cat.id] || cat.image;

            // Keep exact 1 line on mobile (2 + 1 More), tablet (3 + 1 More), desktop (5 + 1 More)
            let responsiveVisibility = '';
            if (!showAll) {
              if (idx === 2) responsiveVisibility = 'hidden sm:block';
              if (idx >= 3) responsiveVisibility = 'hidden lg:block';
            }

            return (
              <div
                key={cat.id}
                onClick={() => handleSelect(cat.id)}
                className={`group relative aspect-square rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 bg-slate-900 ${responsiveVisibility} ${
                  isSelected
                    ? 'ring-3 ring-teal-600 ring-offset-2 dark:ring-offset-slate-950 shadow-lg -translate-y-0.5'
                    : 'shadow-sm hover:shadow-xl hover:-translate-y-1'
                }`}
              >
                {/* Full-Bleed Card Image */}
                <img
                  src={imgSrc}
                  alt={lang === 'bn' ? cat.nameBn : cat.nameEn}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Modern Gradient Scrim for Crisp White Text */}
                <div
                  className={`absolute inset-0 transition-opacity ${
                    isSelected
                      ? 'bg-gradient-to-t from-teal-950/95 via-teal-950/40 to-transparent'
                      : 'bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent group-hover:from-teal-950/90'
                  }`}
                />

                {/* Top-Right Item Count Pill */}
                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-xs text-white text-[10px] font-bold border border-white/15">
                  {lang === 'bn' ? `${toBengaliDigits(count)} টি` : count}
                </span>

                {/* Bottom Category Title */}
                <div className="absolute inset-x-0 bottom-0 p-3 text-left">
                  <h3 className="font-bold text-xs sm:text-sm text-white leading-snug line-clamp-2 drop-shadow-xs">
                    {lang === 'bn' ? cat.nameBn : cat.nameEn}
                  </h3>
                </div>
              </div>
            );
          })}

          {/* Last Card in Single Row: Click to Show All Categories */}
          {!showAll ? (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-700 text-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center p-3 text-center"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <LayoutGrid size={22} className="text-white" />
              </div>
              <span className="font-black text-xs sm:text-sm text-white leading-tight">
                {lang === 'bn' ? 'সব ক্যাটাগরি' : 'All Categories'}
              </span>
              <span className="text-[10px] sm:text-[11px] text-teal-100 mt-1 font-semibold flex items-center gap-1">
                <span>{lang === 'bn' ? `${toBengaliDigits(allCategories.length)}টি দেখুন` : `View ${allCategories.length}`}</span>
                <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowAll(false)}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-white transition-all duration-300 flex flex-col items-center justify-center p-3 text-center border border-slate-300 dark:border-slate-700"
            >
              <div className="w-11 h-11 rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center mb-2 shadow-xs">
                <ChevronUp size={22} className="text-teal-700 dark:text-teal-400" />
              </div>
              <span className="font-black text-xs sm:text-sm leading-tight">
                {lang === 'bn' ? 'কম দেখুন' : 'Show Less'}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                {lang === 'bn' ? '১ লাইনে ফিরুন' : 'Collapse row'}
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
