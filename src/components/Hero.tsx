import React from 'react';
import { ShoppingBag, Wrench, ShieldCheck, Truck, Headphones, Settings } from 'lucide-react';
// @ts-ignore
import bannerImg from '../assets/images/loukou_store_banner_1783091356435.jpg';

interface HeroProps {
  onShopClick: () => void;
  onRepairClick: () => void;
}

export default function Hero({ onShopClick, onRepairClick }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-white py-12 lg:py-20 rounded-b-[2rem] lg:rounded-b-[3.5rem] shadow-2xl">
      
      {/* Background visual decorations */}
      <div className="absolute inset-0 opacity-15 mix-blend-overlay">
        <img
          src={bannerImg}
          alt="Loukou Phone Backplate"
          className="w-full h-full object-cover object-center filter blur-xs"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/20 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-sky-500/20 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text and Call to actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-right">
            
            {/* Algerian Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-slate-900/80 border border-slate-800 backdrop-blur-md px-4 py-2 rounded-full mb-6">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                محل لوكو فون: صيانة الهواتف وبيع أفضل الاكسسوارات الأصلية بالجزائر 🇩🇿
              </span>
            </div>

            {/* Title with highlighting */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.2] mb-6">
              هاتفك الجديد <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">بضمان حقيقي</span> <br className="hidden sm:inline" />
              وصيانته فوراً بأيدي <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">محترفين!</span>
            </h1>

            {/* Description */}
            <p className="text-slate-300 text-sm sm:text-lg mb-8 max-w-2xl leading-relaxed">
              نوفر لك تشكيلة رائعة من أحدث الهواتف الذكية وسماعات الأذن والشواحن الأصلية مع خدمات صيانة الهواتف المعتمدة. كل هذا مع شحن سريع وآمن إلى <strong className="text-white">58 ولاية</strong> مع إمكانية الدفع عند الاستلام بعد فحص طلبك!
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={onShopClick}
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-l from-orange-500 to-amber-500 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-1 transition-all text-base sm:text-lg group cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>تصفح المتجر واشترِ الآن</span>
              </button>
              
              <button
                onClick={onRepairClick}
                className="inline-flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-100 font-bold px-8 py-4 rounded-2xl transition-all text-base sm:text-lg cursor-pointer"
              >
                <Wrench className="w-5 h-5 text-orange-400" />
                <span>احجز موعد صيانة لهاتفك</span>
              </button>
            </div>

            {/* Feature row */}
            <div className="grid grid-cols-3 gap-4 mt-12 w-full border-t border-slate-800/80 pt-8 text-right">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-orange-400">100%</div>
                <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">منتجات أصلية وبضمان</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-sky-400">58</div>
                <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">ولاية توصيل لباب البيت</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">1+ ساعة</div>
                <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">متوسط مدة تصليح الهواتف</div>
              </div>
            </div>

          </div>

          {/* Right Image Container - Displays our beautiful custom generated image */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[450px] lg:max-w-none rounded-3xl overflow-hidden border-4 border-slate-800 shadow-2xl shadow-orange-500/5">
              <img
                src={bannerImg}
                alt="لوكو فون - Loukou Phone Store"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay elements of authenticity */}
              <div className="absolute top-4 right-4 bg-slate-900/95 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-slate-800 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-slate-100">مضمون وموثوق 100%</span>
              </div>
              
              <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent p-4 rounded-b-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-orange-400">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">توصيل ياليدين السريع</h4>
                    <p className="text-[11px] text-slate-400">الدفع عند الاستلام يد بيد لـ 58 ولاية</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
}
