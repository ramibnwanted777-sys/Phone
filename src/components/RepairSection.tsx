import React, { useState, useEffect } from 'react';
import { WILAYAS } from '../data';
import { Wrench, ShieldCheck, Clock, CheckCircle, Sparkles, Phone, FileText, ChevronDown } from 'lucide-react';

interface SavedBooking {
  id: string;
  name: string;
  phone: string;
  wilaya: string;
  phoneModel: string;
  issueType: string;
  estimate: string;
  details: string;
  date: string;
  status: 'pending' | 'received' | 'fixing' | 'ready';
}

export default function RepairSection() {
  const [phoneBrand, setPhoneBrand] = useState('Apple');
  const [phoneModel, setPhoneModel] = useState('');
  const [issueType, setIssueType] = useState('screen');
  const [details, setDetails] = useState('');
  
  // Client info
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilaya, setWilaya] = useState('الجزائر العاصمة');
  
  const [isBooked, setIsBooked] = useState(false);
  const [createdTicket, setCreatedTicket] = useState<SavedBooking | null>(null);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>([]);

  // Price estimate simulation
  const getEstimate = () => {
    let base = 5000;
    if (phoneBrand === 'Apple') base = 12000;
    else if (phoneBrand === 'Samsung') base = 9000;
    else if (phoneBrand === 'Xiaomi') base = 6000;

    let multiplier = 1;
    if (issueType === 'screen') multiplier = 1.8;
    else if (issueType === 'battery') multiplier = 0.5;
    else if (issueType === 'charging') multiplier = 0.3;
    else if (issueType === 'camera') multiplier = 0.8;
    else if (issueType === 'motherboard') multiplier = 2.2;

    const min = Math.round((base * multiplier) / 500) * 500;
    const max = Math.round((base * multiplier * 1.35) / 500) * 500;

    return `${new Intl.NumberFormat('ar-DZ').format(min)} - ${new Intl.NumberFormat('ar-DZ').format(max)} دج`;
  };

  const getIssueNameInArabic = (issue: string) => {
    switch (issue) {
      case 'screen': return 'تصليح/تغيير الشاشة المكسورة';
      case 'battery': return 'تغيير البطارية التالفة';
      case 'charging': return 'تصليح منفذ الشحن (Type-C / Lightning)';
      case 'camera': return 'تصليح الكاميرا الأمامية/الخلفية';
      case 'motherboard': return 'تصليح مشاكل اللوحة الأم (Motherboard)';
      default: return 'صيانة عامة وأعطال أخرى';
    }
  };

  const loadBookings = () => {
    const list = JSON.parse(localStorage.getItem('loukou_repairs') || '[]');
    setSavedBookings(list);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleBookRepair = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      alert('الرجاء كتابة الاسم الكامل بشكل صحيح.');
      return;
    }
    const phoneRegex = /^(05|06|07)\d{8}$/;
    if (!phoneRegex.test(phone)) {
      alert('الرجاء إدخال رقم هاتف جزائري صحيح يبدأ بـ 05، 06 أو 07.');
      return;
    }

    const newTicket: SavedBooking = {
      id: 'LKR-' + Math.floor(10000 + Math.random() * 90000),
      name,
      phone,
      wilaya,
      phoneModel: phoneModel ? `${phoneBrand} ${phoneModel}` : `${phoneBrand} (غير محدد)`,
      issueType: getIssueNameInArabic(issueType),
      estimate: getEstimate(),
      details,
      date: new Date().toLocaleDateString('ar-DZ'),
      status: 'pending'
    };

    const currentRepairs = JSON.parse(localStorage.getItem('loukou_repairs') || '[]');
    currentRepairs.push(newTicket);
    localStorage.setItem('loukou_repairs', JSON.stringify(currentRepairs));

    setCreatedTicket(newTicket);
    setIsBooked(true);
    loadBookings();

    // Reset form fields
    setPhoneModel('');
    setDetails('');
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header title */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-xs font-black mb-3">
          <Wrench className="w-4 h-4 animate-spin-subtle" />
          <span>قسم الصيانة الاحترافية المعتمدة</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-4 leading-tight">
          صلّح هاتفك في <span className="text-orange-500">أقل من ساعة</span> مع ضمان حقيقي! 🛠️
        </h2>
        <p className="text-sm sm:text-base text-slate-600">
          لا داعي للقلق بعد الآن! ورشة <strong className="text-slate-900">لوكو فون</strong> مجهزة بأحدث أدوات الصيانة الدقيقة لتقديم حلول سريعة ومضمونة لجميع أعطال شاشات، بطاريات، ومذربورد هواتف الآيفون والأندرويد وبأسعار شفافة.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Booking Form and Live Estimator */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-sm">
          {!isBooked ? (
            <form onSubmit={handleBookRepair} className="space-y-6 text-right">
              <h3 className="text-lg font-black text-slate-900 border-b border-slate-50 pb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-500" />
                <span>حساب التكلفة التقريبية وحجز موعد صيانة</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Brand */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">نوع الماركة:</label>
                  <select
                    value={phoneBrand}
                    onChange={(e) => setPhoneBrand(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right font-bold text-slate-700"
                  >
                    <option value="Apple">آبل (Apple/iPhone)</option>
                    <option value="Samsung">سامسونج (Samsung)</option>
                    <option value="Xiaomi">شاومي (Xiaomi/Redmi)</option>
                    <option value="Realme">ريلمي (Realme)</option>
                    <option value="Oppo">أوبو (Oppo)</option>
                    <option value="Huawei">هواوي (Huawei)</option>
                  </select>
                </div>

                {/* Model */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">موديل الهاتف بالتحديد:</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: iPhone 14 Pro, Galaxy S23"
                    value={phoneModel}
                    onChange={(e) => setPhoneModel(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Issue Type */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">العطل الرئيسي المتواجد بالهاتف:</label>
                  <select
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right font-bold text-slate-700"
                  >
                    <option value="screen">شاشة مكسورة / تالفة 📱</option>
                    <option value="battery">تغيير بطارية (شحن سريع النفاذ) 🔋</option>
                    <option value="charging">مشكلة في منفذ الشحن / التوصيل 🔌</option>
                    <option value="camera">كاميرا معطلة أو غطاء زجاج مكسور 📷</option>
                    <option value="motherboard">مذربورد معطل أو تلف مائي ⚡</option>
                  </select>
                </div>

                {/* Live Cost estimation box */}
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 flex flex-col justify-center">
                  <span className="text-[11px] font-bold text-orange-600 block mb-1">التكلفة التقريبية المتوقعة (قطع الغيار + يد العمل):</span>
                  <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono">
                    {getEstimate()}
                  </span>
                  <p className="text-[9px] text-slate-400 mt-1">قد تتغير هذه التكلفة بعد فحص الهاتف في المحل من قبل الخبير.</p>
                </div>
              </div>

              {/* Extra details */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">تفاصيل إضافية عن العطل (اختياري):</label>
                <textarea
                  rows={2}
                  placeholder="مثال: الشاشة مكسورة بالكامل ولا تظهر أي صورة لكن الهاتف يرن عند الاتصال..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right"
                />
              </div>

              <h3 className="text-sm font-black text-slate-900 border-t border-slate-50 pt-4 mt-4">بيانات العميل لحجز الموعد:</h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Client Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">الاسم واللقب:</label>
                  <input
                    type="text"
                    required
                    placeholder="الاسم واللقب"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right"
                  />
                </div>

                {/* Client Phone */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">رقم الهاتف للاتصال بك:</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: 0550123456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').substring(0, 10))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right font-mono"
                  />
                </div>

                {/* Client Wilaya */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">الولاية:</label>
                  <select
                    value={wilaya}
                    onChange={(e) => setWilaya(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right"
                  >
                    {WILAYAS.map((w) => (
                      <option key={w.id} value={w.name}>{w.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-orange-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg hover:shadow-orange-500/20 transition-all text-base cursor-pointer"
              >
                <Wrench className="w-5 h-5 text-orange-400" />
                <span>تقديم طلب الصيانة وحفظ الموعد</span>
              </button>
            </form>
          ) : (
            createdTicket && (
              <div className="text-center py-8 space-y-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 animate-bounce-subtle">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">تم تسجيل حجز صيانة هاتفك بنجاح! 📱</h3>
                  <p className="text-xs text-slate-500 mt-1">رقم تذكرة الصيانة الخاصة بك: <strong className="font-mono text-slate-800">{createdTicket.id}</strong></p>
                  <p className="text-xs text-slate-500 mt-1">الرجاء إحضار هاتفك مع التذكرة إلى ورشة المحل.</p>
                </div>

                {/* Live Ticket Details */}
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-right text-xs leading-relaxed space-y-3 max-w-md mx-auto">
                  <div className="font-black text-slate-800 border-b border-slate-200 pb-2 flex justify-between items-center">
                    <span>تذكرة الصيانة الفورية</span>
                    <span className="font-mono text-slate-400">{createdTicket.date}</span>
                  </div>
                  <div>المستفيد: <strong>{createdTicket.name}</strong></div>
                  <div>الهاتف: <strong className="font-mono">{createdTicket.phone}</strong></div>
                  <div>موديل الجهاز: <strong>{createdTicket.phoneModel}</strong></div>
                  <div>العطل المسجل: <strong className="text-orange-600">{createdTicket.issueType}</strong></div>
                  <div>التكلفة التقريبية: <strong className="font-mono text-slate-900 bg-orange-100/60 px-2 py-0.5 rounded-md">{createdTicket.estimate}</strong></div>
                  <div className="flex justify-between items-center border-t border-slate-200 pt-2 mt-2">
                    <span className="font-bold">حالة التذكرة الحالية:</span>
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-[10px] font-black animate-pulse-subtle">
                      في الانتظار (أحضر هاتفك)
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                  <button
                    onClick={() => setIsBooked(false)}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    حجز صيانة هاتف آخر
                  </button>
                  <a
                    href={`https://wa.me/213550123456?text=${encodeURIComponent(
                      `مرحباً محل لوكو فون، لقد حجزت صيانة لهاتفي:\nالاسم: ${createdTicket.name}\nالهاتف: ${createdTicket.phone}\nنوع الجهاز: ${createdTicket.phoneModel}\nالعطل: ${createdTicket.issueType}\nرقم التذكرة: ${createdTicket.id}\nأود الاستفسار متى يمكنني المجيء بالهاتف للتصليح؟`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Phone className="w-4 h-4" />
                    <span>تأكيد موعدك عبر واتساب</span>
                  </a>
                </div>
              </div>
            )
          )}
        </div>

        {/* Right Column: Tracking Active Repairs & Why Choose Loukou */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Active Repair Tickets Tracker */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800">
            <h3 className="text-base font-black text-white flex items-center gap-2 mb-4 border-b border-slate-800 pb-3">
              <FileText className="w-5 h-5 text-orange-400" />
              <span>تتبع حالة صيانة هاتفك الحالية</span>
            </h3>

            {savedBookings.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-xs text-slate-400">ليست لديك أي تذاكر صيانة مسجلة حالياً.</p>
                <p className="text-[11px] text-slate-500 mt-1">عند قيامك بحجز صيانة، ستظهر هنا لمتابعة تطور عملية إصلاح هاتفك خطوة بخطوة!</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                {savedBookings.map((ticket) => (
                  <div key={ticket.id} className="bg-slate-800 rounded-2xl p-4 border border-slate-700/60 text-xs text-right space-y-2.5">
                    <div className="flex justify-between items-center border-b border-slate-700 pb-1.5">
                      <span className="font-bold text-slate-300">تذكرة: <strong className="font-mono text-white">{ticket.id}</strong></span>
                      <span className="text-[10px] text-slate-400 font-mono">{ticket.date}</span>
                    </div>
                    <div>الهاتف: <strong className="text-slate-200">{ticket.phoneModel}</strong></div>
                    <div>العطل: <span className="text-orange-400">{ticket.issueType}</span></div>
                    
                    <div className="flex justify-between items-center pt-1">
                      <span>الوضعية الحالية:</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                        ticket.status === 'pending' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                        ticket.status === 'received' ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30' :
                        ticket.status === 'fixing' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                        'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-pulse-subtle'
                      }`}>
                        {ticket.status === 'pending' && 'قيد الانتظار لمجيء الهاتف'}
                        {ticket.status === 'received' && 'تم استلام جهازك بالمحل'}
                        {ticket.status === 'fixing' && 'جاري الفحص والتصليح الآن'}
                        {ticket.status === 'ready' && 'تم التصليح! جاهز للاستلام 📱'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Advantages List */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 space-y-5 shadow-sm text-right">
            <h4 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>لماذا تختار صيانة لوكو فون؟</span>
            </h4>
            
            <div className="space-y-4 text-xs">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-100 text-orange-500 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-800">ضمان حقيقي وموثق</h5>
                  <p className="text-slate-500 leading-relaxed mt-0.5">كل عملية تغيير شاشة أو بطارية نمنحك عليها ضماناً خطياً يصل حتى 6 أشهر لضمان راحة بالك.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-500 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-800">صيانة سريعة جداً</h5>
                  <p className="text-slate-500 leading-relaxed mt-0.5">غالبية الأعطال الشائعة (شاشة مكسورة، شاحن تالف، بطارية ضعيفة) يتم صيانتهما في أقل من 60 دقيقة فقط!</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-100 text-sky-500 flex items-center justify-center shrink-0">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-800">قطع غيار أصلية 100%</h5>
                  <p className="text-slate-500 leading-relaxed mt-0.5">نستخدم قطع الغيار الأعلى جودة وموثوقية في السوق لضمان عدم حدوث أي مشاكل لهاتفك مستقبلاً.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
