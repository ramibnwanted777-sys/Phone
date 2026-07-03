import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import RepairSection from './components/RepairSection';
import WilayaChecker from './components/WilayaChecker';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

import { INITIAL_PRODUCTS } from './data';
import { Product, CartItem } from './types';
import { Search, SlidersHorizontal, Smartphone, Laptop, Headphones, Clock, HelpCircle, Star, Check, ShoppingBag, X } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'shop' | 'repair' | 'wilayas'>('shop');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Shop Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Product Detail Modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedModalColor, setSelectedModalColor] = useState<string>('');

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('loukou_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart:', e);
      }
    }
  }, []);

  // Save cart to localStorage on change
  const saveCart = (newCart: CartItem[]) => {
    setCartItems(newCart);
    localStorage.setItem('loukou_cart', JSON.stringify(newCart));
  };

  const handleAddToCart = (product: Product, color?: string) => {
    const existingIndex = cartItems.findIndex(
      item => item.product.id === product.id && item.selectedColor === color
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      saveCart(updated);
    } else {
      saveCart([...cartItems, { product, quantity: 1, selectedColor: color }]);
    }
  };

  const handleUpdateQuantity = (productId: string, quantity: number, color?: string) => {
    if (quantity <= 0) {
      handleRemoveItem(productId, color);
      return;
    }
    const updated = cartItems.map(item => {
      if (item.product.id === productId && item.selectedColor === color) {
        return { ...item, quantity };
      }
      return item;
    });
    saveCart(updated);
  };

  const handleRemoveItem = (productId: string, color?: string) => {
    const updated = cartItems.filter(
      item => !(item.product.id === productId && item.selectedColor === color)
    );
    saveCart(updated);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  const handleOpenDetailModal = (product: Product) => {
    setSelectedProduct(product);
    setSelectedModalColor(product.colors && product.colors.length > 0 ? product.colors[0] : '');
  };

  const handleAddFromModal = () => {
    if (selectedProduct) {
      handleAddToCart(selectedProduct, selectedModalColor || undefined);
      setSelectedProduct(null);
      setIsCartOpen(true);
    }
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Filter Products
  const filteredProducts = INITIAL_PRODUCTS.filter(product => {
    const matchesSearch = product.arabicName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Price formatting helper
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('ar-DZ', { maximumFractionDigits: 0 }).format(amount) + ' دج';
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] flex flex-col text-right font-sans">
      
      {/* Top sticky Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Main Screen Layout Container */}
      <main className="flex-grow">
        
        {/* Dynamic Hero Section - Shows on Shop Tab & transfers to others */}
        {activeTab === 'shop' && (
          <Hero 
            onShopClick={() => {
              const element = document.getElementById('products-section');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            onRepairClick={() => setActiveTab('repair')}
          />
        )}

        {/* Tab Selection Content Switcher */}
        {activeTab === 'shop' && (
          <div id="products-section" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
            
            {/* Header / Filter Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 border-b border-slate-100 pb-6">
              <div>
                <h2 className="text-xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
                  <span>منتجاتنا المتوفرة في المحل</span>
                  <span className="text-xs bg-slate-100 text-slate-500 font-bold px-3 py-1 rounded-full font-mono">
                    {filteredProducts.length} عنصر
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">اختر من المنتجات الأصلية عالية الجودة المتوفرة لدينا حالياً بالضمان.</p>
              </div>

              {/* Search & Categories */}
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                {/* Search input bar */}
                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    placeholder="ابحث عن هاتف، شاحن، سماعة..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-2xl pl-4 pr-10 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500 text-right"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute top-4 right-3.5" />
                </div>
              </div>
            </div>

            {/* Custom Interactive Categories Bar with icons */}
            <div className="flex flex-wrap gap-2 mb-8 justify-start">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>الكل</span>
              </button>
              <button
                onClick={() => setSelectedCategory('smartphones')}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  selectedCategory === 'smartphones'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Smartphone className="w-4 h-4 text-orange-500" />
                <span>الهواتف الذكية</span>
              </button>
              <button
                onClick={() => setSelectedCategory('accessories')}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  selectedCategory === 'accessories'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Headphones className="w-4 h-4 text-orange-500" />
                <span>الاكسسوارات والشواحن</span>
              </button>
              <button
                onClick={() => setSelectedCategory('smartwatches')}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  selectedCategory === 'smartwatches'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Clock className="w-4 h-4 text-orange-500" />
                <span>الساعات الذكية</span>
              </button>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 p-8">
                <p className="text-base text-slate-500 font-bold">عذراً، لم نجد أي منتجات تطابق بحثك حالياً.</p>
                <p className="text-xs text-slate-400 mt-1">تأكد من كتابة الكلمات بشكل صحيح أو قم بتغيير الفلتر لتبحث من جديد.</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                  className="mt-6 bg-slate-900 hover:bg-orange-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  عرض جميع المنتجات المتوفرة
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onViewDetails={handleOpenDetailModal}
                  />
                ))}
              </div>
            )}

            {/* Authentic Reviews Section */}
            <Reviews />

          </div>
        )}

        {/* Maintenance Service Tab */}
        {activeTab === 'repair' && <RepairSection />}

        {/* 58 Wilaya coverage map & prices tab */}
        {activeTab === 'wilayas' && <WilayaChecker />}

      </main>

      {/* Main Footer layout */}
      <Footer
        onShopClick={() => { setActiveTab('shop'); setTimeout(() => { document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' }); }, 100); }}
        onRepairClick={() => setActiveTab('repair')}
        onWilayasClick={() => setActiveTab('wilayas')}
      />

      {/* Drawer Shopping Cart & Checkout Overlay panel */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Product Details Specs Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-x-hidden overflow-y-auto">
          {/* Overlay backdrop */}
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setSelectedProduct(null)} />
          
          {/* Modal Container */}
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-100 z-10 animate-fade-in text-right">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 left-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors z-20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              
              {/* Product Image specs */}
              <div className="relative pt-[100%] md:pt-0 md:h-full bg-slate-50">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.arabicName}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Product Description specs */}
              <div className="p-6 sm:p-8 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div>
                    <span className="inline-block bg-orange-100 text-orange-600 text-[10px] font-black px-2.5 py-0.5 rounded-md mb-2">
                      {selectedProduct.brand} • {selectedProduct.category === 'smartphones' ? 'هواتف' : selectedProduct.category === 'accessories' ? 'اكسسوارات' : 'ساعة ذكية'}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">
                      {selectedProduct.arabicName}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {selectedProduct.arabicDescription}
                  </p>

                  <div className="border-t border-b border-slate-100 py-3 space-y-1.5 text-xs">
                    <div className="text-slate-500">الحالة العامة: <strong className="text-emerald-600 font-bold">متوفرة في المحل (جديدة 100%)</strong></div>
                    <div className="text-slate-500">مدة الضمان: <strong className="text-slate-800 font-bold">12 شهر (ضمان لوكو فون الموثوق)</strong></div>
                    <div className="text-slate-500">التوصيل: <strong className="text-slate-800 font-bold">متوفر لـ 58 ولاية (الدفع بعد الاستلام)</strong></div>
                  </div>

                  {/* Colors */}
                  {selectedProduct.colors && selectedProduct.colors.length > 0 && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 block mb-1.5">اختر اللون المفضل لديك:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProduct.colors.map((col) => (
                          <button
                            key={col}
                            onClick={() => setSelectedModalColor(col)}
                            className={`text-[11px] sm:text-xs px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer ${
                              selectedModalColor === col
                                ? 'bg-orange-500 border-orange-500 text-white'
                                : 'border-slate-200 text-slate-600 bg-white hover:bg-slate-50'
                            }`}
                          >
                            {col}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Pricing & Add to cart */}
                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 block mb-0.5">السعر الفوري للعلبة:</span>
                    <span className="text-lg sm:text-xl font-black text-slate-900 font-mono">
                      {formatPrice(selectedProduct.price)}
                    </span>
                  </div>

                  <button
                    onClick={handleAddFromModal}
                    className="bg-slate-900 hover:bg-orange-500 text-white font-bold px-6 py-3.5 rounded-2xl text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>أضف للسلة واشترِ</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
