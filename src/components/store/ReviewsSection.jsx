import React from 'react';
import { Star, ShieldCheck, Quote, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ReviewsSection = () => {
  const { lang } = useStore();

  const reviews = [
    {
      id: 1,
      name: 'রফিকুল ইসলাম',
      nameEn: 'Rafiqul Islam',
      roleBn: 'স্বত্বাধিকারী, জেন্টলমেন সেলুন (মিরপুর-১০)',
      roleEn: 'Owner, Gentlemen Salon (Mirpur-10)',
      rating: 5,
      commentBn: 'সফট ডিউ থেকে নিয়মিত সেলুনের হেয়ার কালার, ট্রিমার ও কাঁচি নিচ্ছি। প্রতিটি পণ্যই ১০০% অরিজিনাল এবং ক্যাশ অন ডেলিভারিতে দ্রুত হাতে পেয়েছি।',
      commentEn: 'Authentic salon products every single time. Fast delivery and cash on delivery inspection makes ordering completely worry-free.',
      product: 'Apple Black Hair Color & Scissors',
      date: '২ দিন আগে'
    },
    {
      id: 2,
      name: 'তানিয়া আক্তার',
      nameEn: 'Tania Akter',
      roleBn: 'সিইও, গ্লো বিউটি লাউঞ্জ (চট্টগ্রাম)',
      roleEn: 'CEO, Glow Beauty Lounge (Chattogram)',
      rating: 5,
      commentBn: 'আমাদের পার্লারের ফেসিয়াল কিট ও কেরাটিন ট্রিটমেন্টগুলো সফট ডিউ থেকে নেওয়া। প্যাকিং ও কোয়ালিটি নিয়ে কোনো অভিযোগ নেই, এক কথায় অসাধারণ সার্ভিস।',
      commentEn: 'Our parlor facial kits and keratin treatments are sourced from Soft Dew. Premium quality and genuine batch sealing.',
      product: 'Keratin & Facial Kits',
      date: '১ সপ্তাহ আগে'
    },
    {
      id: 3,
      name: 'কামরুল হাসান',
      nameEn: 'Kamrul Hasan',
      roleBn: 'প্রফেশনাল হেয়ার স্টাইলিস্ট (ধানমন্ডি)',
      roleEn: 'Pro Hair Stylist (Dhanmondi)',
      rating: 5,
      commentBn: 'নতুন সেলুনের ৩টি হাইড্রোলিক চেয়ার ও ক্লিপার সেটআপ প্যাকেজ নিয়েছিলাম। ওনাদের হটলাইনে কল দিয়েই সব পরামর্শ ও সাশ্রয়ী পাইকারি দাম পেয়েছি।',
      commentEn: 'Bought a 3-chair salon setup package. Very helpful support on hotline 01787876695 and great wholesale pricing.',
      product: 'Hydraulic Salon Chair Setup',
      date: '২ সপ্তাহ আগে'
    }
  ];

  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold mb-2">
            <ShieldCheck size={14} />
            <span>{lang === 'bn' ? 'ভেরিফাইড ক্রেতাদের আস্থা' : 'Verified Salon Partner Reviews'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {lang === 'bn' ? 'কেন সারা দেশের ১২,০০০+ সেলুন আমাদের বিশ্বাস করে?' : 'Trusted by 12,000+ Salons Across Bangladesh'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5">
            {lang === 'bn'
              ? 'সারা বাংলাদেশের সেলুন ও বিউটি পার্লার মালিকদের বাস্তব অভিজ্ঞতা ও মতামত'
              : 'Real feedback from barbershop owners and beauty parlors nationwide'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400">{rev.date}</span>
                </div>

                <Quote size={20} className="text-teal-500/30 mb-2" />

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  "{lang === 'bn' ? rev.commentBn : rev.commentEn}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="text-[10px] font-semibold text-teal-700 dark:text-teal-400 mb-2 flex items-center gap-1">
                  <CheckCircle2 size={12} />
                  <span>{lang === 'bn' ? 'ভেরিফাইড ক্রয়:' : 'Verified Purchase:'} {rev.product}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                      {lang === 'bn' ? rev.name : rev.nameEn}
                    </h4>
                    <span className="text-[11px] text-slate-400">
                      {lang === 'bn' ? rev.roleBn : rev.roleEn}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                    ✓ Verified
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
