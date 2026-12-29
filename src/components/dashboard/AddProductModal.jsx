import React, { useState, useEffect } from 'react';
import { 
  X, 
  Plus, 
  Image as ImageIcon, 
  Scissors,
  Eye,
  Upload,
  Star
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES, BRANDS } from '../../data/categories';
import { formatPrice, calculateDiscount, toBengaliDigits } from '../../utils/formatters';

const compressImageFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = (event) => {
      const img = new window.Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxDimension = 600;

        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.72);
        resolve(compressedDataUrl);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
};

export const AddProductModal = () => {
  const {
    products,
    isAddProductModalOpen,
    setIsAddProductModalOpen,
    editingProduct,
    setEditingProduct,
    addProduct,
    updateProduct,
    lang,
    currency
  } = useStore();

  const brandSuggestions = Array.from(
    new Set([
      ...BRANDS.map((b) => b.name),
      ...products.map((p) => p.brand).filter(Boolean)
    ])
  );

  const [name, setName] = useState('');
  const [nameBn, setNameBn] = useState('');
  const [brand, setBrand] = useState('Soft Dew BD');
  const [category, setCategory] = useState('scissors-razors');
  const [price, setPrice] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');
  const [stock, setStock] = useState('30');
  const [sku, setSku] = useState('');
  const [images, setImages] = useState([]);
  const [isUploadingImages, setIsUploadingImages] = useState(false);
  const [description, setDescription] = useState('');
  const [specsNotes, setSpecsNotes] = useState('Pro Japanese Steel • Ergonomic Crane Grip');
  const [howToUse, setHowToUse] = useState('');
  const [variantsStr, setVariantsStr] = useState('Standard Size, Pro Edition');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isFlashDeal, setIsFlashDeal] = useState(false);

  const resetForm = () => {
    setName('');
    setNameBn('');
    setBrand('Soft Dew BD');
    setCategory('scissors-razors');
    setPrice('');
    setDiscountPrice('');
    setStock('30');
    setSku('');
    setImages([]);
    setDescription('');
    setSpecsNotes('Pro Japanese Steel • Ergonomic Crane Grip');
    setHowToUse('');
    setVariantsStr('Standard Size, Pro Edition');
    setIsFeatured(false);
    setIsFlashDeal(false);
  };

  // Populate when editing
  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name || '');
      setNameBn(editingProduct.nameBn || '');
      setBrand(editingProduct.brand || 'Soft Dew BD');
      setCategory(editingProduct.category || 'scissors-razors');
      setPrice(editingProduct.price ? String(editingProduct.price) : '');
      setDiscountPrice(editingProduct.discountPrice ? String(editingProduct.discountPrice) : '');
      setStock(editingProduct.stock ? String(editingProduct.stock) : '25');
      setSku(editingProduct.sku || '');

      const existingImgs = Array.isArray(editingProduct.gallery) && editingProduct.gallery.length > 0
        ? editingProduct.gallery.filter(Boolean)
        : (editingProduct.image ? [editingProduct.image] : []);
      if (editingProduct.image && !existingImgs.includes(editingProduct.image)) {
        existingImgs.unshift(editingProduct.image);
      }
      setImages(existingImgs);

      setDescription(editingProduct.description || '');
      setSpecsNotes(editingProduct.trustNotes || '');
      setHowToUse(editingProduct.howToUse || '');
      setVariantsStr(editingProduct.variants ? editingProduct.variants.join(', ') : 'Standard');
      setIsFeatured(editingProduct.isFeatured || false);
      setIsFlashDeal(editingProduct.isFlashDeal || false);
    } else {
      resetForm();
    }
  }, [editingProduct, isAddProductModalOpen]);

  if (!isAddProductModalOpen) return null;

  const handleClose = () => {
    setIsAddProductModalOpen(false);
    setEditingProduct(null);
  };

  const activeImg = images[0] || '';
  const discountPct = calculateDiscount(Number(price) || 0, Number(discountPrice) || null);

  const handleMultiFileUpload = async (e) => {
    const fileList = Array.from(e.target.files || []);
    if (fileList.length === 0) return;

    const validFiles = fileList.filter((f) => f.type.startsWith('image/'));
    if (validFiles.length === 0) {
      alert(lang === 'bn' ? 'অনুগ্রহ করে সঠিক ছবি ফাইল নির্বাচন করুন' : 'Please select valid image files');
      return;
    }

    const remainingSlots = Math.max(0, 8 - images.length);
    const filesToProcess = validFiles.slice(0, remainingSlots);
    if (validFiles.length > remainingSlots) {
      alert(lang === 'bn' ? 'একটি পণ্যের জন্য সর্বোচ্চ ৮টি ছবি আপলোড করা যাবে' : 'Maximum 8 images allowed per product');
    }

    setIsUploadingImages(true);
    try {
      const compressedList = await Promise.all(filesToProcess.map(compressImageFile));
      setImages((prev) => [...prev, ...compressedList]);
    } catch {
      alert(lang === 'bn' ? 'ছবি প্রসেস করতে সমস্যা হয়েছে, আবার চেষ্টা করুন' : 'Failed to process image');
    } finally {
      setIsUploadingImages(false);
      e.target.value = '';
    }
  };

  const handleRemoveImage = (indexToRemove) => {
    setImages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSetMainImage = (indexToPromote) => {
    if (indexToPromote === 0) return;
    setImages((prev) => {
      const next = [...prev];
      const [chosen] = next.splice(indexToPromote, 1);
      return [chosen, ...next];
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !price) {
      alert(lang === 'bn' ? 'পণ্যের নাম ও মূল্য পূরণ করা বাধ্যতামূলক।' : 'Product name and price are required.');
      return;
    }

    if (images.length === 0) {
      alert(lang === 'bn' ? 'অনুগ্রহ করে পণ্যের কমপক্ষে ১টি আসল ছবি আপলোড করুন।' : 'Please upload at least 1 product image.');
      return;
    }

    const variantsArray = variantsStr.split(',').map((v) => v.trim()).filter(Boolean);

    const productPayload = {
      name: name.trim(),
      nameBn: nameBn.trim() || name.trim(),
      brand: brand.trim() || 'Soft Dew BD',
      category,
      price: Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : null,
      stock: Number(stock) || 0,
      sku: sku.trim() || `SLX-${category.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      image: images[0],
      gallery: images,
      trustNotes: specsNotes || 'High performance salon specification standard',
      description: description || 'Professional salon-grade item curated for barber shops and beauty parlors.',
      howToUse: howToUse || 'Use according to salon equipment operating guidelines.',
      variants: variantsArray.length > 0 ? variantsArray : ['Standard'],
      isFeatured,
      isFlashDeal
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productPayload);
    } else {
      addProduct(productPayload);
    }

    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 z-10 animate-fade-in max-h-[92vh] overflow-y-auto custom-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 dark:bg-teal-900/40 text-teal-700 dark:text-teal-400 flex items-center justify-center">
              <Scissors size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {editingProduct 
                  ? (lang === 'bn' ? 'পণ্য তথ্য সংশোধন করুন' : 'Edit Salon Product') 
                  : (lang === 'bn' ? 'নতুন সেলুন পণ্য যুক্ত করুন' : 'Add New Salon Product')}
              </h3>
              <p className="text-xs text-slate-500">
                {lang === 'bn' ? 'এখানে পণ্য যোগ করলেই সরাসরি সফট ডিউ স্টোরফ্রন্টে লাইভ হবে' : 'New products will immediately appear on the live customer storefront'}
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Inputs (2 Columns on large screens) */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4 text-xs">
            {/* Title (English) */}
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {lang === 'bn' ? 'পণ্যের নাম (ইংরেজি) *' : 'Product Title (English) *'}
              </label>
              <input
                type="text"
                required
                placeholder="e.g. BS Professional Hair Cutting Scissors 6.0 Inch"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>

            {/* Title (Bangla) */}
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {lang === 'bn' ? 'পণ্যের নাম (বাংলা)' : 'Product Title (Bangla)'}
              </label>
              <input
                type="text"
                placeholder="যেমন: বিএস প্রফেশনাল হেয়ার কাটিং কাঁচি ৬.০ ইঞ্চি"
                value={nameBn}
                onChange={(e) => setNameBn(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>

            {/* Category & Brand */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {lang === 'bn' ? 'ক্যাটাগরি *' : 'Category *'}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none font-semibold"
                >
                  {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {lang === 'bn' ? c.nameBn : c.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {lang === 'bn' ? 'ব্র্যান্ড (লিখুন অথবা বাছাই করুন)' : 'Brand Name (Type or Select)'}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    list="brand-suggestions"
                    placeholder={lang === 'bn' ? 'ব্র্যান্ডের নাম লিখুন বা সিলেক্ট করুন...' : 'Type or select brand name...'}
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full px-3.5 py-2.5 pr-8 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 font-semibold"
                  />
                  {brand && (
                    <button
                      type="button"
                      onClick={() => setBrand('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      title={lang === 'bn' ? 'মুছে নতুন ব্র্যান্ড লিখুন' : 'Clear to type new brand'}
                    >
                      <X size={14} />
                    </button>
                  )}
                  <datalist id="brand-suggestions">
                    {brandSuggestions.map((brandName) => (
                      <option key={brandName} value={brandName} />
                    ))}
                  </datalist>
                </div>
              </div>
            </div>

            {/* Regular Price & Discount Price */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {lang === 'bn' ? 'নিয়মিত মূল্য (টাকা ৳) *' : 'Regular Price (৳) *'}
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 600"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white font-mono focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {lang === 'bn' ? 'ছাড়কৃত অফার মূল্য (টাকা ৳)' : 'Special Sale Price (৳)'}
                </label>
                <input
                  type="number"
                  placeholder="e.g. 429"
                  value={discountPrice}
                  onChange={(e) => setDiscountPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white font-mono focus:outline-none"
                />
              </div>
            </div>

            {/* Stock & SKU */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {lang === 'bn' ? 'স্টক ইনভেন্টরি পরিমাণ *' : 'Stock Quantity *'}
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 25"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white font-mono focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  SKU Code (Auto / Custom)
                </label>
                <input
                  type="text"
                  placeholder="e.g. SLX-SCI-002"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white font-mono uppercase focus:outline-none"
                />
              </div>
            </div>

            {/* Multiple Real Product Images Upload (Zero Dummy Presets!) */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">
                  {lang === 'bn' ? 'পণ্যের ছবি আপলোড করুন (একাধিক ছবি দেয়া যাবে) *' : 'Upload Product Images (Multiple Supported) *'}
                </label>
                <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                  {lang === 'bn' ? `${toBengaliDigits(images.length)} / ৮ টি ছবি` : `${images.length} / 8 images`}
                </span>
              </div>

              <input
                type="file"
                id="multi-product-image-upload"
                accept="image/*"
                multiple
                onChange={handleMultiFileUpload}
                className="hidden"
              />

              {images.length === 0 ? (
                <label
                  htmlFor="multi-product-image-upload"
                  className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-400 bg-slate-50 dark:bg-slate-800/40 cursor-pointer transition-all group"
                >
                  <div className="w-11 h-11 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                    <Upload size={20} />
                  </div>
                  <span className="font-bold text-xs text-slate-800 dark:text-slate-200">
                    {isUploadingImages
                      ? (lang === 'bn' ? 'ছবি আপলোড হচ্ছে...' : 'Processing images...')
                      : (lang === 'bn' ? 'ডিভাইস থেকে একাধিক আসল ছবি বাছাই করুন' : 'Select one or multiple real photos from device')}
                  </span>
                  <span className="text-[11px] text-slate-400 mt-1">
                    {lang === 'bn' ? 'JPG, PNG, WEBP • একসাথে একাধিক ছবি সিলেক্ট করা যাবে' : 'JPG, PNG, WEBP • Hold Ctrl/Tap multiple to upload gallery'}
                  </span>
                </label>
              ) : (
                <div className="p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/30 space-y-2.5">
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {images.map((imgSrc, idx) => (
                      <div
                        key={idx}
                        className={`relative aspect-square rounded-xl overflow-hidden border-2 bg-white dark:bg-slate-900 group ${
                          idx === 0
                            ? 'border-teal-600 ring-2 ring-teal-500/20'
                            : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <img
                          src={imgSrc}
                          alt={`Product ${idx + 1}`}
                          onClick={() => handleSetMainImage(idx)}
                          className="w-full h-full object-cover cursor-pointer"
                          title={idx === 0 ? 'Main photo' : 'Click to set as main photo'}
                        />

                        {/* Main cover badge or Promote button */}
                        {idx === 0 ? (
                          <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-teal-700 text-white text-[9px] font-bold flex items-center gap-0.5 shadow-xs">
                            <Star size={9} className="fill-amber-300 text-amber-300" />
                            <span>{lang === 'bn' ? 'প্রধান' : 'Main'}</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSetMainImage(idx)}
                            className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/65 hover:bg-teal-700 text-white text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            {lang === 'bn' ? 'প্রধান করুন' : 'Set Main'}
                          </button>
                        )}

                        {/* Remove individual photo */}
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-xs transition-colors"
                          title={lang === 'bn' ? 'ছবিটি সরান' : 'Remove photo'}
                        >
                          <X size={11} />
                        </button>
                      </div>
                    ))}

                    {/* Add More Photos Tile */}
                    {images.length < 8 && (
                      <label
                        htmlFor="multi-product-image-upload"
                        className="aspect-square rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-teal-600 dark:hover:border-teal-400 bg-white/70 dark:bg-slate-800/60 flex flex-col items-center justify-center cursor-pointer text-slate-500 hover:text-teal-700 dark:hover:text-teal-400 transition-colors p-2 text-center"
                      >
                        <Plus size={18} className="mb-1" />
                        <span className="text-[10px] font-bold leading-tight">
                          {isUploadingImages
                            ? (lang === 'bn' ? 'যোগ হচ্ছে...' : 'Adding...')
                            : (lang === 'bn' ? 'আরও ছবি' : 'Add More')}
                        </span>
                      </label>
                    )}
                  </div>

                  <p className="text-[10px] text-slate-400">
                    {lang === 'bn'
                      ? 'টিপস: যেকোনো ছবিতে ক্লিক করে সেটিকে পণ্যের প্রধান ছবি হিসেবে সেট করতে পারবেন।'
                      : 'Tip: Click any thumbnail to set it as the main cover photo.'}
                  </p>
                </div>
              )}
            </div>

            {/* Technical Specs Notes */}
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {lang === 'bn' ? 'টেকনিক্যাল স্পেক্স ও সেলুন নোটস' : 'Technical Specifications & Salon Notes'}
              </label>
              <input
                type="text"
                placeholder="যেমন: 2200W Copper AC Motor • 440C Stainless Steel • 1 Year Warranty"
                value={specsNotes}
                onChange={(e) => setSpecsNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none"
              />
            </div>

            {/* Description */}
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {lang === 'bn' ? 'পণ্যের বিবরণ' : 'Product Description'}
              </label>
              <textarea
                rows={2}
                placeholder={lang === 'bn' ? "সেলুন ও পার্লারে ব্যবহারের সুবিধা ও গুণগত মান..." : "Key salon benefits and features..."}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none"
              />
            </div>

            {/* Toggles: Flash Deal & Featured */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer bg-slate-50 dark:bg-slate-800/40">
                <input
                  type="checkbox"
                  checked={isFlashDeal}
                  onChange={(e) => setIsFlashDeal(e.target.checked)}
                  className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
                />
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {lang === 'bn' ? '⚡ ফ্ল্যাশ ডিল সেকশনে দেখান' : '⚡ Add to Flash Deals'}
                </span>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer bg-slate-50 dark:bg-slate-800/40">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
                />
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {lang === 'bn' ? '★ নির্বাচিত বেস্টসেলার' : '★ Featured Bestseller'}
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isUploadingImages}
              className="w-full py-3.5 px-4 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-teal-700/20 active:scale-98 transition-all mt-4 disabled:opacity-50"
            >
              <Plus size={16} />
              <span>
                {editingProduct 
                  ? (lang === 'bn' ? 'আপডেট সংরক্ষণ করুন' : 'Save Changes') 
                  : (lang === 'bn' ? 'ক্যাটালগে পণ্য যুক্ত করুন' : 'Publish Product to Store')}
              </span>
            </button>
          </form>

          {/* Right Column: Live Card Preview */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/40 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider mb-3">
                <Eye size={14} />
                <span>{lang === 'bn' ? 'লাইভ প্রিভিউ কার্ড' : 'Storefront Live Preview'}</span>
              </div>

              {/* Mock Product Card */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-md">
                <div className="relative aspect-square bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  {activeImg ? (
                    <img src={activeImg} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center p-4 text-slate-400">
                      <ImageIcon size={32} className="mx-auto mb-1.5 opacity-50" />
                      <span className="text-[11px] font-medium block">
                        {lang === 'bn' ? 'ছবি আপলোড করুন' : 'Upload product photo'}
                      </span>
                    </div>
                  )}

                  {discountPct > 0 && (
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-lg bg-rose-600 text-white font-extrabold text-[10px]">
                      -{discountPct}%
                    </span>
                  )}
                  {isFlashDeal && (
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 font-black text-[10px]">
                      ⚡ FLASH
                    </span>
                  )}
                  {images.length > 1 && (
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/65 text-white text-[10px] font-bold">
                      {lang === 'bn' ? `${toBengaliDigits(images.length)}টি ছবি` : `${images.length} photos`}
                    </span>
                  )}
                </div>
                <div className="p-3">
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                    <span className="font-semibold text-teal-700 dark:text-teal-400">{brand}</span>
                    <span>★ 5.0</span>
                  </div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-2 mb-2">
                    {name || 'Product Title Preview'}
                  </h4>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono font-black text-sm text-teal-800 dark:text-teal-300">
                      {formatPrice(discountPrice || price || 0, currency, lang)}
                    </span>
                    {discountPrice && price && (
                      <span className="font-mono text-[10px] text-slate-400 line-through">
                        {formatPrice(price, currency, lang)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900/60 text-[11px] text-teal-900 dark:text-teal-200">
              <span className="font-bold block mb-0.5">{lang === 'bn' ? 'তাত্ক্ষণিক সিঙ্ক:' : 'Instant Sync:'}</span>
              {lang === 'bn' 
                ? 'একাধিক ছবি যোগ করলে প্রোডাক্ট পেজে দারাজের মতো স্লাইডার ও নিচে ছোট প্রিভিউ দেখাবে।' 
                : 'Multiple images automatically create a slideable Daraz-style gallery on the product page.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
