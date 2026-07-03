import { Wrench, Phone, MapPin, Clock, MessageSquare, ShieldCheck, Mail } from 'lucide-react';

interface FooterProps {
  onShopClick: () => void;
  onRepairClick: () => void;
  onWilayasClick: () => void;
}

export default function Footer({ onShopClick, onRepairClick, onWilayasClick }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-right">
        
        {/* Brand Description */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img 
              src="/logo.svg" 
              className="w-9 h-9 object-contain filter brightness-110" 
              alt="لوكو فون - Loukou Phone" 
              referrerPolicy="no-referrer"
            />
            <h3 className="text-lg font-black text-white">لوكو فون <span className="text-orange-500 text-xs font-mono uppercase">Loukou</span></h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            المحل والمنصة المعتمدة الأولى في الجزائر لبيع الهواتف الذكية الأصلية واكسسواراتها الفاخرة، بالإضافة إلى مركز صيانة معتمد مجهز بأفضل الأجهزة والمهندسين لإصلاح هاتفك فورياً.
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
            <ShieldCheck className="w-4.5 h-4.5" />
            <span>ضمان حقيقي وتوصيل سريع لـ 58 ولاية</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-sm font-black text-white border-r-2 border-orange-500 pr-2.5">روابط سريعة</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={onShopClick} className="hover:text-orange-400 transition-colors text-right w-full cursor-pointer">
                • المتجر الإلكتروني والهواتف
              </button>
            </li>
            <li>
              <button onClick={onRepairClick} className="hover:text-orange-400 transition-colors text-right w-full cursor-pointer">
                • مركز صيانة وإصلاح الهواتف الفوري
              </button>
            </li>
            <li>
              <button onClick={onWilayasClick} className="hover:text-orange-400 transition-colors text-right w-full cursor-pointer">
                • تغطية وأسعار الشحن (58 ولاية)
              </button>
            </li>
            <li>
              <a href="tel:0550123456" className="hover:text-orange-400 transition-colors text-right block">
                • اتصل بنا هاتفياً مباشرة
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info / Store Details */}
        <div className="space-y-4">
          <h4 className="text-sm font-black text-white border-r-2 border-orange-500 pr-2.5">معلومات التواصل والمحل</h4>
          <ul className="space-y-3 text-xs">
            <li className="flex gap-2.5 justify-start items-start">
              <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <span>📍 المحل متواجد في: شارع ديدوش مراد (قرب ساحة أودان)، الجزائر العاصمة 🇩🇿</span>
            </li>
            <li className="flex gap-2.5 justify-start items-center">
              <Phone className="w-4 h-4 text-orange-400 shrink-0" />
              <span>الهاتف: <a href="tel:0550123456" className="font-mono hover:text-orange-400 font-bold">0550 12 34 56</a></span>
            </li>
            <li className="flex gap-2.5 justify-start items-center">
              <Mail className="w-4 h-4 text-orange-400 shrink-0" />
              <span>البريد: <span className="font-mono text-slate-400">contact@loukouphone.com</span></span>
            </li>
          </ul>
        </div>

        {/* Working Hours & WhatsApp */}
        <div className="space-y-4">
          <h4 className="text-sm font-black text-white border-r-2 border-orange-500 pr-2.5">ساعات العمل والدعم</h4>
          <ul className="space-y-3 text-xs">
            <li className="flex gap-2.5 justify-start items-start">
              <Clock className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-200">أيام وأوقات عمل المحل:</p>
                <p className="text-slate-400 mt-1">من السبت إلى الخميس: 09:00 صباحاً - 08:00 مساءً</p>
                <p className="text-red-400 font-semibold mt-0.5">الجمعة: يوم عطلة أسبوعية ☕</p>
              </div>
            </li>
            <li>
              <a
                href="https://wa.me/213550123456"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 px-3.5 py-2 rounded-xl font-bold hover:bg-emerald-600 hover:text-white transition-all w-full justify-center text-center cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>راسلنا فورا عبر الواتساب للطلب</span>
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Footer copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500 font-medium">
        <p>© {new Date().getFullYear()} لوكو فون (Loukou Phone). جميع الحقوق محفوظة لمالكها.</p>
        <p className="mt-1">صمم بكل إتقان واحترافية ليناسب المستهلك الجزائري 🇩🇿</p>
      </div>
    </footer>
  );
}
