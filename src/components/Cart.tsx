import React, { useState } from 'react';
import { CartItem, Order } from '../types';
import { WILAYAS } from '../data';
import { X, Trash2, Plus, Minus, CheckCircle, ArrowLeft, Truck, ShieldCheck, MessageSquare, PhoneCall } from 'lucide-react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number, color?: string) => void;
  onRemoveItem: (productId: string, color?: string) => void;
  onClearCart: () => void;
}

export default function Cart({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  
  // Checkout Form State
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedWilayaId, setSelectedWilayaId] = useState('16'); // Default to Alger
  const [deliveryType, setDeliveryType] = useState<'home' | 'desk'>('home');
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const currentWilaya = WILAYAS.find(w => w.id === selectedWilayaId) || WILAYAS[0];
  const shippingCost = deliveryType === 'home' ? currentWilaya.homeCost : currentWilaya.deskCost;
  
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const total = subtotal + shippingCost;

  // Formatting utility
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('ar-DZ', { maximumFractionDigits: 0 }).format(amount) + ' دج';
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow numbers and max length of 10
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 10) {
      setPhone(value);
    }
  };

  const validateForm = () => {
    if (customerName.trim().length < 3) {
      alert('الرجاء إدخال الاسم الكامل بشكل صحيح (3 أحرف على الأقل).');
      return false;
    }
    // Check Algerian phone format: 05, 06, or 07 followed by 8 digits
    const phoneRegex = /^(05|06|07)\d{8}$/;
    if (!phoneRegex.test(phone)) {
      alert('الرجاء إدخال رقم هاتف جزائري صحيح يتكون من 10 أرقام ويبدأ بـ 05 أو 06 أو 07.');
      return false;
    }
    if (address.trim().length < 5) {
      alert('الرجاء كتابة العنوان بالتفصيل ليسهل على عامل التوصيل إيجادك.');
      return false;
    }
    return true;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate database write
    setTimeout(() => {
      const newOrder: Order = {
        id: 'LKP-' + Math.floor(100000 + Math.random() * 900000),
        customerName,
        phone,
        wilaya: currentWilaya.name,
        address,
        deliveryType,
        items: [...cartItems],
        shippingCost,
        total,
        date: new Date().toLocaleDateString('ar-DZ')
      };

      // Store order in local storage for order history simulation
      const savedOrders = JSON.parse(localStorage.getItem('loukou_orders') || '[]');
      savedOrders.push(newOrder);
      localStorage.setItem('loukou_orders', JSON.stringify(savedOrders));

      setCreatedOrder(newOrder);
      setIsSubmitting(false);
      setStep('success');
      onClearCart();
    }, 1500);
  };

  // Construct WhatsApp message text
  const generateWhatsAppMessage = (order: Order) => {
    let msg = `السلام عليكم *محل لوكو فون*، أود تأكيد طلبي للسلع التالية:\n\n`;
    msg += `📋 *رقم الطلب:* ${order.id}\n`;
    msg += `👤 *الاسم الكامل:* ${order.customerName}\n`;
    msg += `📞 *رقم الهاتف:* ${order.phone}\n`;
    msg += `📍 *الولاية:* ${order.wilaya}\n`;
    msg += `🚚 *نوع التوصيل:* ${order.deliveryType === 'home' ? 'توصيل لباب المنزل 🏠' : 'استلام من مكتب ياليدين 📦'}\n`;
    msg += `🏠 *العنوان بالتفصيل:* ${order.address}\n\n`;
    msg += `🛒 *المنتجات المطلوبة:* \n`;
    
    order.items.forEach((item, index) => {
      const colorText = item.selectedColor ? ` (اللون: ${item.selectedColor})` : '';
      msg += `${index + 1}. *${item.product.arabicName}*${colorText} × ${item.quantity} | ${formatPrice(item.product.price * item.quantity)}\n`;
    });
    
    msg += `\n📦 *سعر التوصيل:* ${formatPrice(order.shippingCost)}\n`;
    msg += `💰 *المجموع الإجمالي لتسليمه للموزع:* *${formatPrice(order.total)}*\n\n`;
    msg += `🤝 الدفع عند الاستلام. الرجاء تأكيد الطلب لشحنه في أقرب وقت وشكراً لكم!`;
    
    return encodeURIComponent(msg);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={() => { if (step !== 'success') onClose(); }}
      />

      {/* Cart Slider */}
      <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 animate-slide-in">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
              <span>سلة المشتريات</span>
              {cartItems.length > 0 && (
                <span className="bg-orange-500 text-white text-xs px-2.5 py-0.5 rounded-full font-bold">
                  {cartItems.length}
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">سوق آمن وتوصيل مضمون لـ 58 ولاية</p>
          </div>
          {step !== 'success' && (
            <button 
              onClick={onClose}
              className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Dynamic Steps */}
        {step === 'cart' && (
          <>
            {/* List of items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4 animate-bounce-subtle">
                    <Truck className="w-10 h-10 text-orange-400" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 mb-1">سلتك فارغة تماماً</h3>
                  <p className="text-xs text-slate-500 max-w-xs mb-6">تصفح المتجر وأضف الهواتف والاكسسوارات المميزة التي ترغب في شرائها.</p>
                  <button 
                    onClick={onClose}
                    className="bg-slate-900 hover:bg-orange-500 text-white font-bold px-6 py-3 rounded-xl text-sm transition-all cursor-pointer"
                  >
                    الذهاب للمتجر وتصفح المنتجات
                  </button>
                </div>
              ) : (
                cartItems.map((item, idx) => (
                  <div 
                    key={item.product.id + '-' + (item.selectedColor || '')} 
                    className="flex gap-4 p-4 rounded-2xl border border-slate-100 bg-white hover:border-slate-200 shadow-xs transition-all"
                  >
                    <img 
                      src={item.product.image} 
                      alt={item.product.arabicName}
                      className="w-16 h-16 rounded-xl object-cover bg-slate-50 border border-slate-100"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-800 truncate mb-1">
                        {item.product.arabicName}
                      </h4>
                      {item.selectedColor && (
                        <span className="inline-block text-[11px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md mb-2">
                          اللون: {item.selectedColor}
                        </span>
                      )}
                      
                      <div className="flex items-center justify-between gap-2 mt-1">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
                          <button 
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1, item.selectedColor)}
                            className="w-6 h-6 rounded-md bg-white flex items-center justify-center text-slate-600 hover:bg-orange-500 hover:text-white shadow-xs transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-black text-slate-800 font-mono">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1, item.selectedColor)}
                            className="w-6 h-6 rounded-md bg-white flex items-center justify-center text-slate-600 hover:bg-orange-500 hover:text-white shadow-xs transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price and delete */}
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-black text-slate-900 font-mono">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                          <button 
                            onClick={() => onRemoveItem(item.product.id, item.selectedColor)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Subtotal section */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-slate-100 bg-slate-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold text-slate-600">مجموع المنتجات:</span>
                  <span className="text-lg font-black text-slate-900 font-mono">{formatPrice(subtotal)}</span>
                </div>
                
                <p className="text-[11px] text-slate-500 leading-relaxed mb-4 text-center">
                  ⚠️ تكلفة التوصيل يتم حسابها في الخطوة التالية بناءً على الولاية المختارة.
                </p>

                <button
                  onClick={() => setStep('checkout')}
                  className="w-full bg-slate-900 hover:bg-orange-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10 hover:shadow-orange-500/20 transition-all text-base cursor-pointer"
                >
                  <span>متابعة إتمام الطلب</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}

        {step === 'checkout' && (
          <form onSubmit={handleSubmitOrder} className="flex-1 flex flex-col min-h-0 bg-white">
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              
              {/* Back to Cart button */}
              <button 
                type="button"
                onClick={() => setStep('cart')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 rotate-180" />
                <span>الرجوع لسلة المشتريات</span>
              </button>

              <h3 className="text-base font-black text-slate-950 border-b border-slate-100 pb-2">
                معلومات التوصيل (الرجاء ملؤها بدقة)
              </h3>

              {/* Input Name */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  الاسم واللقب الكامل <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: رامي بن ناصر"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right"
                />
              </div>

              {/* Input Phone */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  رقم الهاتف (للاتصال بك قبل التوصيل) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: 0550123456"
                  value={phone}
                  onChange={handlePhoneChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right font-mono"
                />
                <p className="text-[10px] text-slate-400 mt-1">يجب أن يبدأ بـ 05 أو 06 أو 07 ويتكون من 10 أرقام.</p>
              </div>

              {/* Select Wilaya */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  الولاية <span className="text-red-500">*</span>
                </label>
                <select
                  value={selectedWilayaId}
                  onChange={(e) => setSelectedWilayaId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right"
                >
                  {WILAYAS.map((wilaya) => (
                    <option key={wilaya.id} value={wilaya.id}>
                      {wilaya.id} - {wilaya.name} ({wilaya.french})
                    </option>
                  ))}
                </select>
              </div>

              {/* Delivery Option */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">خيارات التوصيل المتوفرة:</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('home')}
                    className={`p-3.5 rounded-xl border text-right transition-all flex flex-col gap-1.5 cursor-pointer ${
                      deliveryType === 'home'
                        ? 'border-orange-500 bg-orange-50/50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-xs font-black text-slate-800">توصيل لباب المنزل</span>
                    <span className="text-[10px] font-bold text-slate-400">السعر: {formatPrice(currentWilaya.homeCost)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType('desk')}
                    className={`p-3.5 rounded-xl border text-right transition-all flex flex-col gap-1.5 cursor-pointer ${
                      deliveryType === 'desk'
                        ? 'border-orange-500 bg-orange-50/50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-xs font-black text-slate-800">استلام من مكتب ياليدين</span>
                    <span className="text-[10px] font-bold text-slate-400">السعر: {formatPrice(currentWilaya.deskCost)}</span>
                  </button>
                </div>
              </div>

              {/* Address input */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  العنوان بالتفصيل <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="مثال: حي 500 مسكن، عمارة 4، شقة 10، قرب مسجد الصحابة"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white text-right"
                />
              </div>

            </div>

            {/* Dynamic Receipt & Place Order Button */}
            <div className="p-6 border-t border-slate-100 bg-slate-50">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center text-xs text-slate-600">
                  <span>مجموع السلع:</span>
                  <span className="font-bold font-mono">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-600">
                  <span>سعر التوصيل ({currentWilaya.name}):</span>
                  <span className="font-bold font-mono">{formatPrice(shippingCost)}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-black text-slate-900 border-t border-slate-200/60 pt-2">
                  <span>المبلغ الإجمالي للتسليم:</span>
                  <span className="text-lg text-orange-600 font-mono">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-orange-500/10 transition-all text-base cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>جاري تسجيل الطلب...</span>
                  </>
                ) : (
                  <>
                    <span>تأكيد الطلب والدفع عند الاستلام</span>
                    <ArrowLeft className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {step === 'success' && createdOrder && (
          <div className="flex-1 flex flex-col justify-between p-6 overflow-y-auto">
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-subtle">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-900">لقد تم تسجيل طلبك بنجاح! 🎉</h3>
              <p className="text-xs text-slate-500 mt-1">رقم طلبك الفريد هو: <strong className="font-mono text-slate-800">{createdOrder.id}</strong></p>
              <p className="text-xs text-slate-500 mt-1">سنقوم بالاتصال بك قريباً عبر الهاتف لتأكيد شحن طلبك.</p>
            </div>

            {/* Simulated Receipt Invoice */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-right mb-6 text-xs leading-relaxed space-y-3">
              <h4 className="font-black text-slate-800 border-b border-slate-200 pb-2 flex justify-between items-center">
                <span>تفاصيل الفاتورة الرسمية</span>
                <span className="text-[10px] text-slate-400 font-mono">{createdOrder.date}</span>
              </h4>
              <div className="grid grid-cols-2 gap-2 text-slate-600">
                <div>العميل: <strong>{createdOrder.customerName}</strong></div>
                <div>الهاتف: <strong className="font-mono">{createdOrder.phone}</strong></div>
                <div>الولاية: <strong>{createdOrder.wilaya}</strong></div>
                <div>التوصيل: <strong>{createdOrder.deliveryType === 'home' ? 'باب المنزل' : 'مكتب ياليدين'}</strong></div>
              </div>
              
              <div className="border-t border-slate-200/60 pt-2 mt-2 space-y-1.5">
                <div className="font-bold text-slate-700">المنتجات المطلوبة:</div>
                {createdOrder.items.map((it) => (
                  <div key={it.product.id} className="flex justify-between text-slate-500">
                    <span>- {it.product.arabicName} {it.selectedColor && `(${it.selectedColor})`} × {it.quantity}</span>
                    <span className="font-mono">{formatPrice(it.product.price * it.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200/60 pt-2 flex justify-between items-center text-sm font-black text-slate-900">
                <span>سعر التوصيل:</span>
                <span className="font-mono">{formatPrice(createdOrder.shippingCost)}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-black text-orange-600">
                <span>المبلغ الكلي للتسليم:</span>
                <span className="font-mono">{formatPrice(createdOrder.total)}</span>
              </div>
            </div>

            {/* Authentic Direct action buttons to submit WhatsApp invoice or return */}
            <div className="space-y-3">
              <a
                href={`https://wa.me/213550123456?text=${generateWhatsAppMessage(createdOrder)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10 transition-all text-center text-sm cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
                <span>إرسال الفاتورة عبر واتساب لتسريع الشحن</span>
              </a>

              <a
                href="tel:0550123456"
                className="w-full bg-slate-900 hover:bg-slate-800 text-slate-100 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all text-center text-xs cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-orange-400" />
                <span>اتصل بنا مباشرة لتأكيد فوري بالهاتف</span>
              </a>

              <button
                onClick={() => {
                  setStep('cart');
                  setCustomerName('');
                  setPhone('');
                  setAddress('');
                  onClose();
                }}
                className="w-full border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer"
              >
                حفظ الفاتورة والعودة للتسوق
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
