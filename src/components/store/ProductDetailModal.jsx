import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ArrowLeft,
  Star, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  ShoppingBag, 
  Heart, 
  Phone, 
  Share2, 
  Zap,
  Banknote,
  CheckCircle2,
  Award,
  Sparkles,
  Headphones,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES } from '../../data/categories';
import { ProductCard } from './ProductCard';
import { formatPrice, calculateDiscount, toBengaliDigits } from '../../utils/formatters';

export const ProductDetailModal = () => {
  const {
    products,
    selectedProductForDetail,
    setSelectedProductForDetail,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsCheckoutOpen,
    setSelectedCategory,
    currency,
    lang,
    showToast
  } = useStore();

  const product = selectedProductForDetail;

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState('Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');
  const thumbRowRef = useRef(null);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const list = Array.isArray(product.gallery) && product.gallery.length > 0
      ? product.gallery.filter(Boolean)
      : (product.image ? [product.image] : []);
    if (product.image && !list.includes(product.image)) {
      return [product.image, ...list];
    }
    return list;
  }, [product]);

  // Sync local view state and scroll smoothly to top whenever product changes
  useEffect(() => {
    if (product) {
      setActiveImgIndex(0);
      setSelectedVariant(
        product.variants && product.variants.length > 0 ? product.variants[0] : 'Standard'
      );
      setQuantity(1);
      setActiveTab('specs');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product?.id]);

  if (!product) return null;

  const activeImg = galleryImages[activeImgIndex] || product.image;

  const handlePrevImage = () => {
    if (galleryImages.length <= 1) return;
    setActiveImgIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleNextImage = () => {
    if (galleryImages.length <= 1) return;
    setActiveImgIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const scrollThumbs = (dir) => {
    if (!thumbRowRef.current) return;
    thumbRowRef.current.scrollBy({ left: dir === 'left' ? -160 : 160, behavior: 'smooth' });
  };

  const isWishlisted = isInWishlist(product.id);
  const discountPct = calculateDiscount(product.price, product.discountPrice);

  const categoryObj = CATEGORIES.find((c) => c.id === product.category);
  const categoryName = categoryObj
    ? (lang === 'bn' ? categoryObj.nameBn : categoryObj.nameEn)
    : product.category;

  // Related products: same category first, then supplement up to 4 items
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const otherPopular = products.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  const relatedProducts = [...sameCategory, ...otherPopular].slice(0, 4);

  const handleBackToStore = () => {
    setSelectedProductForDetail(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryJump = () => {
    setSelectedCategory(product.category);
    setSelectedProductForDetail(null);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant);
    setIsCheckoutOpen(true);
  };

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `Hello Soft Dew, I want to order this product:\nProduct: ${product.name}\nPrice: BDT ${product.discountPrice || product.price}\nQuantity: ${quantity}\nVariant: ${selectedVariant}`
    );
    window.open(`https://wa.me/8801787876695?text=${text}`, '_blank');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} on Soft Dew!`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast(lang === 'bn' ? 'পণ্য লিঙ্ক কপি করা হয়েছে!' : 'Product link copied!', 'info');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-6 sm:py-8 animate-fade-in">
      <div className="container mx-auto px-4 space-y-8">
        {/* 1. Top Breadcrumb & Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={handleBackToStore}
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-600 text-slate-700 dark:text-slate-200 font-bold flex items-center gap-1.5 shadow-xs transition-all"
            >
              <ArrowLeft size={15} />
              <span>{lang === 'bn' ? 'সব পণ্যে ফিরুন' : 'Back to Store'}</span>
            </button>

            <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
              <button onClick={handleBackToStore} className="hover:text-teal-700 dark:hover:text-teal-400">
                {lang === 'bn' ? 'হোম' : 'Home'}
              </button>
              <ChevronRight size={13} />
              <button onClick={handleCategoryJump} className="hover:text-teal-700 dark:hover:text-teal-400 font-medium">
                {categoryName}
              </button>
              <ChevronRight size={13} />
              <span className="text-slate-700 dark:text-slate-200 font-semibold truncate max-w-[260px]">
                {lang === 'bn' ? product.nameBn || product.name : product.name}
              </span>
            </div>
          </div>

          <button
            onClick={handleShare}
            className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-teal-600 flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Share2 size={14} />
            <span>{lang === 'bn' ? 'শেয়ার করুন' : 'Share'}</span>
          </button>
        </div>

        {/* 2. Main Product Detail Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Daraz-Style Gallery Slider + Trust Badges (5 Cols) */}
            <div className="lg:col-span-5 space-y-3.5">
              {/* Main Image Stage with Left/Right Slider Controls */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 group">
                <img
                  src={activeImg}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-300"
                />
                {discountPct > 0 && (
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-xl bg-rose-600 text-white font-extrabold text-xs shadow-md z-10">
                    -{discountPct}% OFF
                  </span>
                )}
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white/90 dark:bg-slate-900/90 hover:scale-105 flex items-center justify-center shadow-md transition-transform z-10"
                  title="Wishlist"
                >
                  <Heart size={18} className={isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-600 dark:text-slate-300'} />
                </button>

                {/* Slide Prev/Next Buttons on Main Photo (when multiple images exist) */}
                {galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center shadow-md transition-all backdrop-blur-xs"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center shadow-md transition-all backdrop-blur-xs"
                      aria-label="Next image"
                    >
                      <ChevronRight size={18} />
                    </button>

                    {/* Image Counter Badge */}
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-[11px] font-bold">
                      {lang === 'bn'
                        ? `${toBengaliDigits(activeImgIndex + 1)} / ${toBengaliDigits(galleryImages.length)}`
                        : `${activeImgIndex + 1} / ${galleryImages.length}`}
                    </span>
                  </>
                )}
              </div>

              {/* Daraz-Style Small Thumbnails Slider Row Directly Below Main Photo */}
              {galleryImages.length > 0 && (
                <div className="relative flex items-center gap-1.5">
                  {galleryImages.length > 4 && (
                    <button
                      type="button"
                      onClick={() => scrollThumbs('left')}
                      className="w-7 h-14 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 transition-colors"
                      aria-label="Scroll thumbnails left"
                    >
                      <ChevronLeft size={15} />
                    </button>
                  )}

                  <div
                    ref={thumbRowRef}
                    className="flex items-center gap-2 overflow-x-auto py-1 px-0.5 custom-scrollbar flex-1"
                  >
                    {galleryImages.map((imgUrl, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveImgIndex(i)}
                        onMouseEnter={() => setActiveImgIndex(i)}
                        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer bg-slate-50 dark:bg-slate-800 ${
                          activeImgIndex === i
                            ? 'border-teal-600 ring-2 ring-teal-500/25 opacity-100 scale-[1.03]'
                            : 'border-slate-200 dark:border-slate-700 opacity-65 hover:opacity-100 hover:border-teal-400'
                        }`}
                      >
                        <img src={imgUrl} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>

                  {galleryImages.length > 4 && (
                    <button
                      type="button"
                      onClick={() => scrollThumbs('right')}
                      className="w-7 h-14 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 transition-colors"
                      aria-label="Scroll thumbnails right"
                    >
                      <ChevronRight size={15} />
                    </button>
                  )}
                </div>
              )}

              {/* Customer Trust & Assurance Grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 flex items-start gap-2.5">
                  <ShieldCheck size={18} className="text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white block">
                      {lang === 'bn' ? '১০০% অরিজিনাল' : '100% Authentic'}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'অফিসিয়াল ইমপোর্টেড' : 'Official Importer Stock'}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-900/50 flex items-start gap-2.5">
                  <Banknote size={18} className="text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white block">
                      {lang === 'bn' ? 'ক্যাশ অন ডেলিভারি' : 'Cash on Delivery'}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'পণ্য দেখে পেমেন্ট' : 'Pay after inspection'}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900/50 flex items-start gap-2.5">
                  <Truck size={18} className="text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white block">
                      {lang === 'bn' ? 'দ্রুত হোম ডেলিভারি' : 'Fast Home Delivery'}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'সারা দেশে ১-৩ দিনে' : '1-3 Days Nationwide'}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50 flex items-start gap-2.5">
                  <RotateCcw size={18} className="text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white block">
                      {lang === 'bn' ? 'সহজ রিপ্লেসমেন্ট' : '7-Day Easy Return'}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'যেকোনো সমস্যায় বদল' : 'Instant replacement'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Product Information & Ordering (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                {/* Brand & Verified Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-bold text-xs uppercase tracking-wider">
                      {product.brand}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                      <CheckCircle2 size={12} />
                      <span>{lang === 'bn' ? 'ভেরিফাইড পণ্য' : 'Verified Quality'}</span>
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-400">SKU: {product.sku}</span>
                </div>

                {/* Title */}
                <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 dark:text-white leading-snug mb-3">
                  {lang === 'bn' ? product.nameBn || product.name : product.name}
                </h1>

                {/* Rating & Stock */}
                <div className="flex flex-wrap items-center gap-3 mb-5 text-xs">
                  <div className="flex items-center gap-1 text-amber-500 font-bold bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1 rounded-lg">
                    <Star size={14} className="fill-amber-400" />
                    <span>{product.rating || '4.9'}</span>
                    <span className="text-slate-500 dark:text-slate-400 font-normal ml-0.5">
                      ({toBengaliDigits(product.reviewsCount || 85)} {lang === 'bn' ? 'রিভিউ' : 'reviews'})
                    </span>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg font-bold ${
                    (product.stock || 0) > 0 
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' 
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                  }`}>
                    {(product.stock || 0) > 0 
                      ? (lang === 'bn' ? `✓ স্টকে আছে (${toBengaliDigits(product.stock)}টি)` : `✓ In Stock (${product.stock} units)`)
                      : (lang === 'bn' ? 'স্টক শেষ' : 'Out of Stock')}
                  </span>
                </div>

                {/* Pricing Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-teal-50 to-emerald-50/50 dark:from-slate-800 dark:to-slate-800/80 border border-teal-200/80 dark:border-teal-900/40 mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-0.5">
                      {lang === 'bn' ? 'বিশেষ অফার মূল্য:' : 'Special Offer Price:'}
                    </span>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono font-black text-3xl text-teal-800 dark:text-teal-300">
                        {formatPrice(product.discountPrice || product.price, currency, lang)}
                      </span>
                      {product.discountPrice && (
                        <span className="font-mono text-base text-slate-400 line-through">
                          {formatPrice(product.price, currency, lang)}
                        </span>
                      )}
                    </div>
                  </div>

                  {product.discountPrice && (
                    <span className="px-3.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-xs shadow-xs">
                      {lang === 'bn' ? `সাশ্রয় ৳${toBengaliDigits(product.price - product.discountPrice)}` : `Save ৳${product.price - product.discountPrice}`}
                    </span>
                  )}
                </div>

                {/* Variants Selector */}
                {product.variants && product.variants.length > 0 && (
                  <div className="mb-5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
                      {lang === 'bn' ? 'প্যাকেজ / ভ্যারিয়েন্ট বেছে নিন:' : 'Select Variant / Size:'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((v, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedVariant(v)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                            selectedVariant === v
                              ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity Counter */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {lang === 'bn' ? 'পরিমাণ:' : 'Quantity:'}
                  </span>
                  <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-9 h-9 flex items-center justify-center text-slate-700 dark:text-slate-200 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-l-xl"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-mono font-bold text-sm">
                      {lang === 'bn' ? toBengaliDigits(quantity) : quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-9 h-9 flex items-center justify-center text-slate-700 dark:text-slate-200 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 rounded-r-xl"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 mb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => addToCart(product, quantity, selectedVariant)}
                      className="py-3.5 px-5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-teal-700/20 active:scale-98 transition-all"
                    >
                      <ShoppingBag size={17} />
                      <span>{lang === 'bn' ? 'কার্টে যোগ করুন' : 'Add to Cart'}</span>
                    </button>

                    <button
                      onClick={handleBuyNow}
                      className="py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 active:scale-98 transition-all"
                    >
                      <Zap size={17} />
                      <span>{lang === 'bn' ? 'এখনই অর্ডার করুন' : 'Direct Buy Now'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={handleWhatsAppOrder}
                      className="py-3 px-4 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
                    >
                      <Phone size={15} />
                      <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপে অর্ডার (01787876695)' : 'Order via WhatsApp (01787876695)'}</span>
                    </button>

                    <a
                      href="tel:+8801787876695"
                      className="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs flex items-center justify-center gap-2 transition-all"
                    >
                      <Headphones size={15} className="text-teal-700 dark:text-teal-400" />
                      <span>{lang === 'bn' ? 'সরাসরি কল করুন: 01787876695' : 'Call Hotline: 01787876695'}</span>
                    </a>
                  </div>
                </div>

                {/* Tab Navigation for Specs & Details */}
                <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
                  <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6 mb-4 text-xs sm:text-sm">
                    <button
                      onClick={() => setActiveTab('specs')}
                      className={`pb-2.5 font-bold transition-colors ${
                        activeTab === 'specs'
                          ? 'border-b-2 border-teal-600 text-teal-700 dark:text-teal-400'
                          : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                      }`}
                    >
                      {lang === 'bn' ? 'স্পেসিফিকেশন' : 'Specifications'}
                    </button>
                    <button
                      onClick={() => setActiveTab('desc')}
                      className={`pb-2.5 font-bold transition-colors ${
                        activeTab === 'desc'
                          ? 'border-b-2 border-teal-600 text-teal-700 dark:text-teal-400'
                          : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                      }`}
                    >
                      {lang === 'bn' ? 'বিস্তারিত বিবরণ' : 'Description'}
                    </button>
                    <button
                      onClick={() => setActiveTab('howToUse')}
                      className={`pb-2.5 font-bold transition-colors ${
                        activeTab === 'howToUse'
                          ? 'border-b-2 border-teal-600 text-teal-700 dark:text-teal-400'
                          : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                      }`}
                    >
                      {lang === 'bn' ? 'ব্যবহারবিধি' : 'How to Use'}
                    </button>
                  </div>

                  {/* Tab Content */}
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50/70 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                    {activeTab === 'specs' && (
                      <div className="space-y-2">
                        {product.specs && Object.keys(product.specs).length > 0 ? (
                          Object.entries(product.specs).map(([k, v]) => (
                            <div key={k} className="flex justify-between py-1.5 border-b border-slate-200/70 dark:border-slate-700/60 last:border-0">
                              <span className="font-semibold text-slate-500 dark:text-slate-400 capitalize">{k.replace(/([A-Z])/g, ' $1')}:</span>
                              <span className="text-slate-800 dark:text-slate-200 font-bold">{v}</span>
                            </div>
                          ))
                        ) : (
                          <p>{product.trustNotes || 'High performance salon specification standard.'}</p>
                        )}
                      </div>
                    )}

                    {activeTab === 'desc' && (
                      <p>{lang === 'bn' ? product.description || product.descriptionEn : product.descriptionEn || product.description}</p>
                    )}

                    {activeTab === 'howToUse' && (
                      <p>{product.howToUse || 'সেলুন প্রফেশনাল নির্দেশনা অনুযায়ী ব্যবহার করুন।'}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Trust Guarantee Strip */}
        <div className="bg-gradient-to-r from-teal-900 to-emerald-900 rounded-3xl p-6 text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Award size={24} className="text-amber-300" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-white">
                  {lang === 'bn' ? 'সফট ডিউ ১০০% ক্রেতা সুরক্ষা গ্যারান্টি' : 'Soft Dew 100% Buyer Protection Guarantee'}
                </h3>
                <p className="text-xs text-teal-100 mt-0.5">
                  {lang === 'bn'
                    ? 'ডেলিভারি ম্যানের সামনে প্রোডাক্ট খুলে যাচাই করে নেওয়ার সুবিধা। কোনো ত্রুটি থাকলে কোনো টাকা ছাড়াই রিটার্ন!'
                    : 'Inspect your order in front of the delivery rider before paying. Instant replacement on any defect.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold bg-white/15 px-4 py-2.5 rounded-xl">
              <ShieldCheck size={16} className="text-emerald-300" />
              <span>{lang === 'bn' ? '১২,০০০+ সেলুনের আস্থা' : 'Trusted by 12,000+ Salons'}</span>
            </div>
          </div>
        </div>

        {/* 4. Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="pt-2">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider mb-1">
                  <Sparkles size={14} />
                  <span>{lang === 'bn' ? 'আপনার আরও পছন্দ হতে পারে' : 'You May Also Like'}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {lang === 'bn' ? 'সম্পর্কিত পণ্যসমূহ' : 'Related Products'}
                </h2>
              </div>
              <button
                onClick={handleCategoryJump}
                className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline flex items-center gap-1"
              >
                <span>{lang === 'bn' ? 'সব দেখুন' : 'View More'}</span>
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
              {relatedProducts.map((relProd) => (
                <ProductCard key={relProd.id} product={relProd} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
