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
    <section className="py-6 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header with Slider Controls */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider mb-0.5">
              <Layers size={13} />
              <span>{lang === 'bn' ? 'ক্যাটাগরি অনুযায়ী খুঁজুন' : 'Browse Categories'}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
              {lang === 'bn' ? 'সেলুন ও বিউটি ক্যাটাগরি' : 'Shop by Category'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollSlider('left')}
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-600 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-all active:scale-95"
              aria-label="Scroll categories left"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scrollSlider('right')}
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-600 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-all active:scale-95"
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

        {/* Compact Icon-Based Category Horizontal Slider */}
        <div
          ref={sliderRef}
          className="flex items-stretch gap-2.5 overflow-x-auto pb-2 snap-x snap-mandatory custom-scrollbar"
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
                className={`group snap-start shrink-0 w-32 sm:w-36 rounded-2xl border p-3 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-teal-700 border-teal-700 text-white shadow-md shadow-teal-700/20'
                    : 'bg-slate-50/70 dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/80 hover:border-teal-500 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 transition-transform group-hover:scale-110 ${
                  isSelected ? 'bg-white/20 text-white' : badgeStyle
                }`}>
                  <Icon size={20} strokeWidth={2.1} />
                </div>

                <h3 className={`font-bold text-[11px] leading-snug line-clamp-2 min-h-[1.8rem] flex items-center ${
                  isSelected ? 'text-white' : 'text-slate-800 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400'
                }`}>
                  {lang === 'bn' ? cat.nameBn : cat.nameEn}
                </h3>

                <span className={`mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-white dark:bg-slate-700/80 text-slate-500 dark:text-slate-300 border border-slate-200/60 dark:border-slate-600/40'
                }`}>
                  {lang === 'bn' ? `${toBengaliDigits(count)} টি` : `${count}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
