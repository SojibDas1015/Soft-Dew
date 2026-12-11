import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Phone, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const HeroBanner = () => {
  const { setSelectedCategory, lang } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'slide-1',
      tagBn: '১০০% অরিজিনাল কালেকশন',
      tagEn: '100% Authentic Collection',
      titleBn: 'সেলুন ও পার্লারের সব আসল আইটেম',
      titleEn: 'Authentic Salon & Beauty Products',
      subtitleBn: 'হেয়ার কালার, ফেসিয়াল স্ক্রাব, কেরাটিন, ড্রায়ার ও ট্রিমার — সারা দেশে ক্যাশ অন ডেলিভারি।',
      subtitleEn: 'Hair colors, facial scrubs, keratin, dryers & clippers with Cash on Delivery nationwide.',
      ctaBn: 'পণ্যগুলো দেখুন',
      ctaEn: 'Explore Products',
      categoryTarget: 'all',
      image: '/hero-1.jpg'
    },
    {
      id: 'slide-2',
      tagBn: 'প্রফেশনাল বারবার ও সেলুন সেটআপ',
      tagEn: 'Pro Tools & Salon Furniture',
      titleBn: 'টেকসই কাঁচি, ট্রিমার ও সেলুন চেয়ার',
      titleEn: 'Pro Shears, Clippers & Salon Chairs',
      subtitleBn: 'সেলুনের প্রতিদিনের কাজের জন্য মানসম্মত যন্ত্রপাতি ও সম্পূর্ণ নতুন সেলুন সেটআপ প্যাকেজ।',
      subtitleEn: 'Durable professional barber equipment and complete new salon setup packages.',
      ctaBn: 'টুলস ও ফার্নিচার দেখুন',
      ctaEn: 'View Tools & Chairs',
      categoryTarget: 'scissors-razors',
      image: '/hero-2.jpg'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  const handleCategoryJump = (catId) => {
    setSelectedCategory(catId);
    const el = document.getElementById('products-catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-slate-100 dark:bg-slate-950 pt-4 pb-2">
      <div className="container mx-auto px-4">
        <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm min-h-[290px] sm:min-h-[360px] lg:min-h-[420px] flex items-center">
          {/* Crisp Background Banner Images */}
          {slides.map((s, idx) => (
            <div
              key={s.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={s.image}
                alt={s.titleEn}
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle left-side scrim so text stays sharp while right product shelves stay crystal clear */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent sm:from-black/35 sm:via-transparent sm:to-transparent" />
            </div>
          ))}

          {/* Left Panel Content positioned over the clean left architectural wall */}
          <div className="relative z-10 w-full sm:w-[46%] p-6 sm:p-8 lg:p-12 flex flex-col justify-center text-left">
            {/* Soft Dew Brand Stamp */}
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/logo.jpg"
                alt="Soft Dew"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-white/60 shadow-md bg-white"
              />
              <div>
                <span className="text-white font-black text-base sm:text-lg tracking-tight block leading-none">
                  Soft Dew
                </span>
                <span className="text-rose-200 text-[10px] font-bold tracking-widest uppercase">
                  Beauty Solution
                </span>
              </div>
            </div>

            {/* Tag */}
            <span className="inline-block w-fit px-2.5 py-1 rounded-md bg-amber-400 text-slate-950 font-extrabold text-[10px] sm:text-[11px] mb-2.5 shadow-xs">
              {lang === 'bn' ? slide.tagBn : slide.tagEn}
            </span>

            {/* Clear Headline */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-snug mb-2.5 drop-shadow-sm">
              {lang === 'bn' ? slide.titleBn : slide.titleEn}
            </h1>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed mb-5 drop-shadow-xs">
              {lang === 'bn' ? slide.subtitleBn : slide.subtitleEn}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => handleCategoryJump(slide.categoryTarget)}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-amber-300 text-slate-900 font-extrabold text-xs flex items-center gap-1.5 shadow-md transition-colors"
              >
                <span>{lang === 'bn' ? slide.ctaBn : slide.ctaEn}</span>
                <ArrowRight size={14} />
              </button>

              <a
                href="tel:+8801787876695"
                className="px-3.5 py-2.5 rounded-xl bg-black/40 hover:bg-black/60 backdrop-blur-xs border border-white/25 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <Phone size={13} className="text-amber-300" />
                <span>01787876695</span>
              </a>
            </div>
          </div>

          {/* Bottom-Right Slider Arrows & Dots */}
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 bg-black/45 backdrop-blur-sm px-2.5 py-1.5 rounded-full border border-white/15">
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              className="w-6 h-6 rounded-full text-white hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={14} />
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentSlide ? 'w-5 bg-amber-400' : 'w-1.5 bg-white/50'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              className="w-6 h-6 rounded-full text-white hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Next Slide"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
