import React, { useState } from 'react';
import { Product } from '../types';
import { Star, Check, ShoppingBag, Info } from 'lucide-react';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product, selectedColor?: string) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors && product.colors.length > 0 ? product.colors[0] : ''
  );
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedColor || undefined);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  // Helper to format Algerian Dinar
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('ar-DZ', { maximumFractionDigits: 0 }).format(amount) + ' دج';
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-3xl border border-slate-100 hover:border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden h-full">
      
      {/* Product Image section */}
      <div className="relative pt-[100%] bg-slate-50 overflow-hidden">
        {/* Badges */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5 items-end">
          {product.isNew && (
            <span className="bg-emerald-500 text-white font-bold text-[11px] px-3 py-1 rounded-full shadow-md">
              جديد
            </span>
          )}
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="bg-red-500 text-white font-bold text-[11px] px-3 py-1 rounded-full shadow-md">
              تخفيض -{discountPercent}%
            </span>
          )}
        </div>

        {/* Rating badge */}
        <div className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-slate-100 flex items-center gap-1 shadow-sm">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-slate-800">{product.rating}</span>
        </div>

        {/* Brand badge */}
        <span className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">
          {product.brand}
        </span>

        {/* Image itself */}
        <img
          src={product.image}
          alt={product.arabicName}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Quick View Button on hover */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button
            onClick={() => onViewDetails(product)}
            className="bg-white hover:bg-slate-50 text-slate-800 px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1.5 transition-transform transform scale-90 group-hover:scale-100 cursor-pointer"
          >
            <Info className="w-4 h-4 text-orange-500" />
            <span>تفاصيل المنتج</span>
          </button>
        </div>
      </div>

      {/* Content details section */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Product title */}
        <h3 className="text-base sm:text-lg font-bold text-slate-800 line-clamp-2 hover:text-orange-500 cursor-pointer mb-2 transition-colors" onClick={() => onViewDetails(product)}>
          {product.arabicName}
        </h3>

        {/* Short details */}
        <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-2">
          {product.arabicDescription}
        </p>

        {/* Color picker if available */}
        {product.colors && product.colors.length > 0 && (
          <div className="mb-4">
            <span className="text-[11px] font-bold text-slate-400 block mb-1.5">اللون المتوفر:</span>
            <div className="flex flex-wrap gap-1.5">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`text-[10px] sm:text-xs px-2.5 py-1 rounded-lg border font-medium transition-all cursor-pointer ${
                    selectedColor === color
                      ? 'bg-orange-500 border-orange-500 text-white font-bold'
                      : 'border-slate-200 text-slate-600 bg-white hover:bg-slate-50'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Pricing and cart button */}
        <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through decoration-red-400 font-mono">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-base sm:text-lg font-black text-slate-900 font-mono">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              !product.inStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : isAdded
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                : 'bg-slate-900 text-white hover:bg-orange-500 shadow-sm hover:shadow-md'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>تمت الإضافة!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>أضف للسلة</span>
              </>
            )}
          </button>
        </div>
      </div>
      
    </div>
  );
}
