import React, { useState } from 'react';
import { Image as ImageIcon, Upload, RotateCcw, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES } from '../../data/categories';

const compressCategoryImage = (file) => {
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
        const maxDimension = 500;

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

        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
};

export const CategoryImageManagement = () => {
  const { categoryImages, updateCategoryImage, resetCategoryImage, lang } = useStore();
  const [uploadingId, setUploadingId] = useState(null);

  const editableCategories = CATEGORIES.filter((c) => c.id !== 'all');

  const handleFileChange = async (catId, e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert(lang === 'bn' ? 'অনুগ্রহ করে একটি সঠিক ছবি বাছাই করুন' : 'Please select a valid image file');
      return;
    }

    setUploadingId(catId);
    try {
      const compressed = await compressCategoryImage(file);
      await updateCategoryImage(catId, compressed);
    } catch {
      alert(lang === 'bn' ? 'ছবি আপলোড করতে সমস্যা হয়েছে' : 'Failed to upload image');
    } finally {
      setUploadingId(null);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ImageIcon size={18} className="text-teal-700 dark:text-teal-400" />
            <span>{lang === 'bn' ? 'ক্যাটাগরি কার্ডের ছবি পরিবর্তন' : 'Manage Category Card Images'}</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {lang === 'bn'
              ? 'হোমপেজের ক্যাটাগরি কার্ডগুলোর ছবি এখান থেকে পরিবর্তন করলেই স্টোরফ্রন্টে আপডেট হবে।'
              : 'Upload custom photos for each category card shown on the storefront.'}
          </p>
        </div>
      </div>

      {/* Category Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {editableCategories.map((cat) => {
          const customImg = categoryImages[cat.id];
          const displayImg = customImg || cat.image;
          const isUploading = uploadingId === cat.id;

          return (
            <div
              key={cat.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between shadow-xs"
            >
              <div>
                {/* Image Preview */}
                <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 mb-3">
                  <img
                    src={displayImg}
                    alt={cat.nameEn}
                    className="w-full h-full object-cover"
                  />
                  {customImg && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-teal-700 text-white text-[10px] font-bold flex items-center gap-1 shadow-xs">
                      <Check size={10} />
                      <span>{lang === 'bn' ? 'কাস্টম' : 'Custom'}</span>
                    </span>
                  )}
                </div>

                <h4 className="font-bold text-xs text-slate-900 dark:text-white leading-snug">
                  {lang === 'bn' ? cat.nameBn : cat.nameEn}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 mb-3">
                  {lang === 'bn' ? cat.nameEn : cat.nameBn}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <input
                  type="file"
                  id={`cat-img-upload-${cat.id}`}
                  accept="image/*"
                  onChange={(e) => handleFileChange(cat.id, e)}
                  className="hidden"
                />
                <label
                  htmlFor={`cat-img-upload-${cat.id}`}
                  className="flex-1 py-2 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Upload size={13} />
                  <span>
                    {isUploading
                      ? (lang === 'bn' ? 'আপলোড হচ্ছে...' : 'Uploading...')
                      : (lang === 'bn' ? 'ছবি পরিবর্তন করুন' : 'Change Image')}
                  </span>
                </label>

                {customImg && (
                  <button
                    type="button"
                    onClick={() => resetCategoryImage(cat.id)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 dark:bg-slate-800 dark:hover:bg-rose-950/50 text-slate-600 hover:text-rose-600 dark:text-slate-300 dark:hover:text-rose-400 transition-colors"
                    title={lang === 'bn' ? 'ডিফল্ট ছবিতে ফিরুন' : 'Reset to default'}
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
