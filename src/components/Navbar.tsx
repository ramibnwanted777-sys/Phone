import { ShoppingBag, Wrench, MapPin, Phone, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: 'shop' | 'repair' | 'wilayas';
  setActiveTab: (tab: 'shop' | 'repair' | 'wilayas') => void;
  cartCount: number;
  setIsCartOpen: (open: boolean) => void;
}

export default function Navbar({ activeTab, setActiveTab, cartCount, setIsCartOpen }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-100 shadow-xs backdrop-blur-md bg-white/95">
      {/* Top Banner with Algerian Flag colors and highlights */}
      <div className="bg-gradient-to-r from-emerald-600 via-white to-red-600 h-1 w-full" />
      <div className="bg-slate-900 text-white text-xs py-1.5 px-4 font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center bg-red-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold animate-pulse-subtle">
              جديد
            </span>
            <span>تخفيضات صيفية كبرى على الهواتف والاكسسوارات + توصيل سريع لـ 58 ولاية!</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-orange-400" />
              <span>اتصل بنا: <a href="tel:0550123456" className="hover:text-orange-400 font-mono">0550 12 34 56</a></span>
            </span>
            <span className="hidden md:inline text-emerald-400">الدفع عند الاستلام 🤝</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Brand Name */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('shop')}>
            <div className="relative flex items-center justify-center w-11 h-11">
              <img 
                src="/logo.svg" 
                className="w-11 h-11 object-contain transform hover:scale-110 hover:rotate-6 transition-transform filter drop-shadow-sm" 
                alt="لوكو فون - Loukou Phone" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1">
                <span>لوكو فون</span>
                <span className="text-orange-500 text-sm font-bold bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100 font-mono uppercase">Loukou</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium tracking-wide">
                المحل المعتمد للهواتف والاكسسوارات والصيانة في الجزائر 🇩🇿
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('shop')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'shop'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>المتجر الإلكتروني</span>
            </button>
            <button
              onClick={() => setActiveTab('repair')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'repair'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Wrench className="w-4 h-4 text-orange-500" />
              <span>مركز الصيانة السريعة</span>
            </button>
            <button
              onClick={() => setActiveTab('wilayas')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'wilayas'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>تغطية وأسعار التوصيل</span>
            </button>
          </nav>

          {/* Cart & Utility Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('repair')}
              className="hidden lg:flex items-center gap-2 bg-gradient-to-l from-orange-500 to-amber-500 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-orange-500/10 hover:shadow-orange-500/20 hover:scale-105 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>احجز صيانة هاتفك الآن</span>
            </button>

            {/* Cart Button */}
            <button
              id="cart-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2.5 rounded-xl transition-all font-bold text-sm"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-red-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold animate-pulse">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline">السلة</span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex border-t border-slate-100 bg-white">
        <button
          onClick={() => setActiveTab('shop')}
          className={`flex-1 py-3 text-center flex flex-col items-center gap-1 font-bold text-xs ${
            activeTab === 'shop' ? 'text-orange-500 border-t-2 border-orange-500 bg-orange-50/20' : 'text-slate-500'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>المتجر</span>
        </button>
        <button
          onClick={() => setActiveTab('repair')}
          className={`flex-1 py-3 text-center flex flex-col items-center gap-1 font-bold text-xs ${
            activeTab === 'repair' ? 'text-orange-500 border-t-2 border-orange-500 bg-orange-50/20' : 'text-slate-500'
          }`}
        >
          <Wrench className="w-4 h-4" />
          <span>مركز الصيانة</span>
        </button>
        <button
          onClick={() => setActiveTab('wilayas')}
          className={`flex-1 py-3 text-center flex flex-col items-center gap-1 font-bold text-xs ${
            activeTab === 'wilayas' ? 'text-orange-500 border-t-2 border-orange-500 bg-orange-50/20' : 'text-slate-500'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>التوصيل</span>
        </button>
      </div>
    </header>
  );
}
