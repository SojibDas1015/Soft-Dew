import React, { useRef } from 'react';
import { 
  Sparkles, 
  Droplets, 
  Scissors, 
  Palette, 
  Zap, 
  Wind, 
  Smile, 
  Shield, 
  Cpu, 
  Armchair,
  Layers,
  Flame,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useStore } from '../../context/StoreContext';
import { toBengaliDigits } from '../../utils/formatters';

export const CategoryScroller = () => {
  const { selectedCategory, setSelectedCategory, products, lang } = useStore();
  const sliderRef = useRef(null);

  const iconMap = {
    Sparkles: Sparkles,
    Scissors: Scissors,
    Zap: Zap,
    Palette: Palette,
    Droplets: Droplets,
    Wind: Wind,
    Flame: Flame,
    Layers: Layers,
    Smile: Smile,
    Shield: Shield,
    Cpu: Cpu,
    Armchair: Armchair
  };

  // Distinct soft icon badge color accents per category so categories look clean and never like product cards
  const iconAccentMap = {
    'all': 'bg-teal-100 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300',
    'scissors-razors': 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300',
    'trimmers-clippers': 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300',
    'hair-color': 'bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300',
    'scrubs-facial': 'bg-pink-100 text-pink-700 dark:bg-pink-950/70 dark:text-pink-300',
    'masks-treatments': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
    'hair-dryers': 'bg-sky-100 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300',
    'straighteners': 'bg-orange-100 text-orange-700 dark:bg-orange-950/70 dark:text-orange-300',
    'combs-brushes': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300',
    'shaving-aftershave': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/70 dark:text-cyan-300',
    'barber-accessories': 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    'tech-tools': 'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300',
    'salon-furniture': 'bg-teal-100 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300'
  };

  const getCount = (catId) => {
    if (catId === 'all') return products.length;
    return products.filter((p) => p.category === catId).length;
  };

  const handleSelect = (catId) => {
    setSelectedCategory(catId);
    const prodEl = document.getElementById('products-catalog-section');
    if (prodEl) {
      prodEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;
    const scrollAmount = direction === 'left' ? -320 : 320;
    sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <section className="py-10 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200/60 dark:border-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header with Slider Controls */}
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider mb-1">
              <Layers size={14} />
              <span>{lang === 'bn' ? 'এক্সক্লুসিভ ক্যাটাগরি' : 'Browse Categories'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {lang === 'bn' ? 'ক্যাটাগরি অনুযায়ী কিনুন' : 'Shop by Category'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollSlider('left')}
              className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-600 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-xs transition-all active:scale-95"
              aria-label="Scroll categories left"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scrollSlider('right')}
              className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-600 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-xs transition-all active:scale-95"
              aria-label="Scroll categories right"
            >
              <ChevronRight size={16} />
            </button>
            <button
              onClick={() => handleSelect('all')}
              className="ml-1 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline flex items-center gap-1"
            >
              <span>{lang === 'bn' ? 'সব দেখুন' : 'View All'}</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* 1. Clean Icon-Based Category Horizontal Slider (Distinct from Product Cards) */}
        <div
          ref={sliderRef}
          className="flex items-stretch gap-3 overflow-x-auto pb-3 snap-x snap-mandatory custom-scrollbar"
        >
          {CATEGORIES.map((cat) => {
            const count = getCount(cat.id);
            const isSelected = selectedCategory === cat.id;
            const Icon = iconMap[cat.icon] || Scissors;
            const badgeStyle = iconAccentMap[cat.id] || 'bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300';

            return (
              <button
                key={cat.id}
                onClick={() => handleSelect(cat.id)}
                className={`group snap-start shrink-0 w-36 sm:w-40 rounded-2xl border p-4 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-teal-700 border-teal-700 text-white shadow-lg shadow-teal-700/20 -translate-y-0.5'
                    : 'bg-white dark:bg-slate-800/90 border-slate-200/80 dark:border-slate-700/80 hover:border-teal-500 hover:shadow-md hover:-translate-y-0.5'
                }`}
              >
                {/* Real Crisp Icon Container */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 ${
                  isSelected ? 'bg-white/20 text-white' : badgeStyle
                }`}>
                  <Icon size={22} strokeWidth={2.1} />
                </div>

                {/* Category Name */}
                <h3 className={`font-bold text-xs leading-snug line-clamp-2 min-h-[2rem] flex items-center ${
                  isSelected ? 'text-white' : 'text-slate-800 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400'
                }`}>
                  {lang === 'bn' ? cat.nameBn : cat.nameEn}
                </h3>

                {/* Item Count Pill */}
                <span className={`mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-slate-700/80 text-slate-500 dark:text-slate-300'
                }`}>
                  {lang === 'bn' ? `${toBengaliDigits(count)} টি আইটেম` : `${count} items`}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2. Promo Split Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          {/* Banner 1: K-Beauty & Facial */}
          <div 
            onClick={() => handleSelect('scrubs-facial')}
            className="group relative overflow-hidden rounded-3xl h-44 sm:h-52 cursor-pointer shadow-md"
          >
            <img
              src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
              alt="Beauty & K-Beauty"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-950/90 via-teal-900/60 to-transparent" />
            <div className="relative z-10 h-full p-6 flex flex-col justify-center max-w-sm text-white">
              <span className="text-[11px] uppercase tracking-wider font-bold text-teal-300 mb-1">
                {lang === 'bn' ? 'অর্গানিক ফেসিয়াল কেয়ার' : 'Organic Skin Aesthetics'}
              </span>
              <h3 className="text-xl sm:text-2xl font-black mb-2">
                {lang === 'bn' ? 'বিউটি & K-Beauty ট্রিটমেন্ট' : 'Beauty & K-Beauty Glow'}
              </h3>
              <p className="text-xs text-slate-200 line-clamp-2 mb-3">
                {lang === 'bn' ? 'কোরিয়ান হাইড্রো-এক্সফোলিয়েটিং স্ক্রাব ও স্পা ফেস প্যাক' : 'Clinical scrubs and hydra-gel masks for parlor facial treatments.'}
              </p>
              <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 group-hover:translate-x-1 transition-transform">
                <span>{lang === 'bn' ? 'অর্ডার করুন' : 'Explore Now'}</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </div>

          {/* Banner 2: Pro Barber & Tools */}
          <div 
            onClick={() => handleSelect('scissors-razors')}
            className="group relative overflow-hidden rounded-3xl h-44 sm:h-52 cursor-pointer shadow-md"
          >
            <img
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80"
              alt="Salon Best Brands"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent" />
            <div className="relative z-10 h-full p-6 flex flex-col justify-center max-w-sm text-white">
              <span className="text-[11px] uppercase tracking-wider font-bold text-amber-400 mb-1">
                {lang === 'bn' ? 'প্রফেশনাল গ্রেড' : 'Barbershop Grade'}
              </span>
              <h3 className="text-xl sm:text-2xl font-black mb-2">
                {lang === 'bn' ? 'সেলুন — সেরা ব্র্যান্ড পার্টনার' : 'Master Salon Shears & Tools'}
              </h3>
              <p className="text-xs text-slate-200 line-clamp-2 mb-3">
                {lang === 'bn' ? 'BS VIP গোল্ড কাঁচি, টনি অ্যান্ড গাই ও কেমেই অরিজিনাল টুলস' : 'Precision convex shears and heavy duty fade clippers direct from source.'}
              </p>
              <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 group-hover:translate-x-1 transition-transform">
                <span>{lang === 'bn' ? 'কালেকশন দেখুন' : 'View Shears'}</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
