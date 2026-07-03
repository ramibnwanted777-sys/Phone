import { Star, CheckCircle2 } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  city: string;
  date: string;
  rating: number;
  text: string;
  productBought: string;
}

const ALGERIAN_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'أمين بومدين',
    city: 'الجزائر العاصمة',
    date: 'منذ يومين',
    rating: 5,
    text: 'شريت آيفون 15 برو ماكس من عندهم، السلعة ما شاء الله أصلية وجديدة والتوصيل كان في أقل من 24 ساعة لباب الدار. شكراً جزيلاً لفريق لوكو فون على حسن المعاملة والسرعة.',
    productBought: 'iPhone 15 Pro Max'
  },
  {
    id: 'r2',
    name: 'ياسمين بلحاج',
    city: 'وهران',
    date: 'منذ 5 أيام',
    rating: 5,
    text: 'صراحة ورشة تصليح الهواتف عندهم احترافية بزاف! كان عندي مشكل شاشة مكسورة لسامسونج ألترا وبدلوها في ساعة مع ضمان حقيقي. السعر معقول والمعاملة قمة في الأخلاق.',
    productBought: 'صيانة وتصليح الشاشة'
  },
  {
    id: 'r3',
    name: 'عبد القادر معوش',
    city: 'سطيف',
    date: 'منذ أسبوع',
    rating: 5,
    text: 'أفضل محل لشراء الاكسسوارات الأصلية في الجزائر. شريت شاحن سامسونج 45 واط وسماعة آيربودز، والسلعة أصلية وجربتها قبل ما نخلص الموزع. ربي يبارك في رزقكم.',
    productBought: 'شاحن 45 واط + آيربودز برو'
  },
  {
    id: 'r4',
    name: 'فاطمة الزهراء سليماني',
    city: 'تيزي وزو',
    date: 'منذ أسبوعين',
    rating: 4,
    text: 'ساعة Kieslect Lora 2 وصلتني بزاف شابة وحزامها روعة كما في الصور تماماً. الدفع عند الاستلام يخلي الواحد يشري وهو مطمئن البال. أنصح بالتعامل معهم.',
    productBought: 'ساعة ذكية Kieslect Lora 2'
  },
  {
    id: 'r5',
    name: 'بلال تيجاني',
    city: 'غرداية',
    date: 'منذ 20 يوماً',
    rating: 5,
    text: 'التوصيل لولايتنا غرداية استغرق 3 أيام فقط والموزع كان صبور جداً حتى فتحت وفحصت الشاحن وبنك الطاقة. السلعة ذات جودة ممتازة والخدمة في المستوى.',
    productBought: 'بنك طاقة أنكر + كفر حماية'
  }
];

export default function Reviews() {
  return (
    <div className="bg-slate-55 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-100">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-10 text-right md:text-center">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
          ماذا يقول زبائننا الكرام عن خدماتنا؟ 🤝
        </h2>
        <p className="text-sm text-slate-500 font-medium">
          نفخر بثقة آلاف العملاء من جميع ولايات الوطن الذين تعاملوا معنا في الشراء والصيانة.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ALGERIAN_REVIEWS.map((review) => (
          <div 
            key={review.id} 
            className="bg-white rounded-3xl border border-slate-100 p-6 flex flex-col justify-between text-right shadow-xs hover:shadow-md transition-shadow"
          >
            <div className="space-y-3">
              {/* Stars & Verified */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>زبون مؤكد</span>
                </span>
              </div>

              {/* Review Text */}
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                "{review.text}"
              </p>
            </div>

            {/* Customer Details */}
            <div className="border-t border-slate-50 pt-4 mt-4 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs sm:text-sm font-black text-slate-800">{review.name}</h4>
                <p className="text-[10px] text-slate-400 font-medium">{review.city} • {review.date}</p>
              </div>
              <div className="text-left">
                <span className="text-[9px] font-bold text-slate-400 block">المنتج المقتنى:</span>
                <span className="text-[10px] font-black text-slate-700 truncate block max-w-[120px]">
                  {review.productBought}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
