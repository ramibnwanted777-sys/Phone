import { useState } from 'react';
import { WILAYAS } from '../data';
import { Search, MapPin, Truck, CheckCircle, ShieldAlert, Award } from 'lucide-react';

export default function WilayaChecker() {
  const [searchQuery, setSearchQuery] = useState('');

  // Format price
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('ar-DZ', { maximumFractionDigits: 0 }).format(amount) + ' دج';
  };

  const filteredWilayas = WILAYAS.filter(w => 
    w.name.includes(searchQuery) || 
    w.french.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.id.includes(searchQuery)
  );

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-600 px-4 py-1.5 rounded-full text-xs font-black mb-3">
          <Truck className="w-4 h-4" />
          <span>تغطية شحن وطنية شاملة</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-4 leading-tight">
          التوصيل متوفر لـ <span className="text-emerald-600">58 ولاية جزائرية</span> 🇩🇿
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          نتعامل مع أفضل شركات الشحن السريع في الجزائر (Yalidine Express / ياليدين) لنضمن وصول طلبيتك بأمان تام إلى باب منزلك أو إلى أقرب مكتب استلام في ولايتك وبأسعار مدروسة وتنافسية.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Search & Rates List */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-sm text-right space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-slate-50 pb-4">
            <h3 className="text-base sm:text-lg font-black text-slate-900">جدول أسعار التوصيل الفورية لكل ولاية</h3>
            
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="ابحث بالولاية أو الرقم..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-right"
              />
              <Search className="w-4 h-4 text-slate-400 absolute top-3.5 right-3.5" />
            </div>
          </div>

          {/* Table / Grid list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-1">
            {filteredWilayas.length === 0 ? (
              <div className="col-span-full text-center py-8 text-slate-400">
                لا توجد ولاية تطابق بحثك الحالي. جرب كتابة اسم ولايتك باللغة العربية أو الفرنسية.
              </div>
            ) : (
              filteredWilayas.map((w) => (
                <div 
                  key={w.id} 
                  className="p-4 rounded-2xl border border-slate-100 bg-white hover:border-emerald-100 hover:bg-emerald-50/10 transition-all flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 bg-slate-100 text-slate-700 font-black rounded-xl flex items-center justify-center text-xs font-mono">
                      {w.id}
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-black text-slate-800">{w.name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono">{w.french}</p>
                    </div>
                  </div>

                  <div className="text-left space-y-1">
                    <div className="text-[10px] sm:text-xs text-slate-600 flex items-center justify-end gap-1 font-medium">
                      <span>إلى المنزل:</span>
                      <strong className="text-slate-900 font-mono font-black">{formatPrice(w.homeCost)}</strong>
                    </div>
                    <div className="text-[10px] sm:text-xs text-slate-500 flex items-center justify-end gap-1">
                      <span>إلى المكتب:</span>
                      <strong className="text-slate-800 font-mono font-black">{formatPrice(w.deskCost)}</strong>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Shipping details info */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Yalidine assurance */}
          <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl p-6 shadow-xl space-y-4 text-right">
            <h3 className="text-base font-black flex items-center gap-2 border-b border-emerald-500 pb-3">
              <Award className="w-5 h-5 text-amber-300" />
              <span>شروط وسياسة الشحن الآمن</span>
            </h3>

            <div className="space-y-4 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4.5 h-4.5 text-amber-300 shrink-0 mt-0.5" />
                <p><strong>الدفع عند الاستلام (COD):</strong> لن تدفع سنتيماً واحداً مسبقاً! أنت تدفع فقط لموزع شركة الشحن ياليدين عند استلام وفحص طلبيتك يد بيد.</p>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4.5 h-4.5 text-amber-300 shrink-0 mt-0.5" />
                <p><strong>مدة التوصيل القياسية:</strong> الولايات المجاورة والجزائر العاصمة خلال 24 ساعة فقط. باقي الولايات الكبرى والداخلية خلال 48 ساعة. ولايات الجنوب والجنوب الأقصى من 3 إلى 5 أيام كحد أقصى.</p>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4.5 h-4.5 text-amber-300 shrink-0 mt-0.5" />
                <p><strong>إمكانية فتح الطرد:</strong> نمنحك كامل الحرية والامتياز بفتح الطرد وفحص سلامة الهاتف أو الاكسسوار قبل تسليم المبلغ المالي للموزع.</p>
              </div>
            </div>
          </div>

          {/* Attention / Alert safety box */}
          <div className="bg-slate-100 rounded-3xl p-6 border border-slate-200/60 text-right space-y-3.5">
            <h4 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
              <ShieldAlert className="w-5 h-5 text-orange-500" />
              <span>ملاحظة أمان وتأكيد طلبياتك</span>
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              بعد تسجيلك للطلب في موقعنا بنجاح، يقوم فريق عمل <strong>لوكو فون</strong> بالاتصال بك هاتفياً للتأكيد النهائي لعنوانك ولإعداد طلبيتك وتغليفها باحترافية ضد الصدمات، للتأكد من وصولها لك في أتم النقاء والسلامة.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}
