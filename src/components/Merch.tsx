import React, { useState } from 'react';
import { ShoppingBag, Sparkles, Check, ChevronRight, Tag, Shirt, Heart } from 'lucide-react';
import { MERCH_ITEMS, MerchItem } from '../data';
import { MenuItem } from '../types';

interface MerchProps {
  language: 'ua' | 'en';
  onAddToCart: (item: MenuItem) => void;
  bonusPoints: number;
  onSpendPoints: (points: number, rewardNameUa: string, rewardNameEn: string) => void;
}

export function Merch({ language, onAddToCart, bonusPoints, onSpendPoints }: MerchProps) {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  const [buyingWithPointsSuccess, setBuyingWithPointsSuccess] = useState<string | null>(null);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const handleSizeSelect = (itemId: string, size: string) => {
    setSelectedSizes(prev => ({ ...prev, [itemId]: size }));
  };

  const handleAddToCart = (item: MerchItem) => {
    const size = selectedSizes[item.id] || item.sizes[0];
    const sizeSuffix = size && size !== 'One Size' ? ` (${size})` : '';
    
    const menuItem: MenuItem = {
      id: `merch-${item.id}-${size}`,
      name: language === 'ua' ? `👕 Мерч: ${item.nameUa}${sizeSuffix}` : `👕 Merch: ${item.nameEn}${sizeSuffix}`,
      description: language === 'ua' ? item.descriptionUa : item.descriptionEn,
      price: item.price,
      category: 'Новинки', // puts it in Novinky so it works across standard filters
      imageUrl: item.imageUrl,
      weight: size,
      calories: 0
    };

    onAddToCart(menuItem);
  };

  const handleBuyWithPoints = (item: MerchItem) => {
    // 1 point = 1.5 ₴ for merch. Calculation: cost in points = price * 1.25 roughly
    const pointsCost = Math.round(item.price * 1.25);
    if (bonusPoints < pointsCost) return;

    onSpendPoints(
      pointsCost, 
      `Куплено за бонуси: ${item.nameUa}`, 
      `Claimed with points: ${item.nameEn}`
    );

    const size = selectedSizes[item.id] || item.sizes[0];
    const sizeSuffix = size && size !== 'One Size' ? ` (${size})` : '';

    // Add free reward item to cart
    const rewardItem: MenuItem = {
      id: `merch-pts-${item.id}-${Date.now()}`,
      name: language === 'ua' ? `🎁 Мерч за бали: ${item.nameUa}${sizeSuffix}` : `🎁 Points Merch: ${item.nameEn}${sizeSuffix}`,
      description: language === 'ua' ? 'Отримано за накопичені бонуси' : 'Claimed using loyalty points',
      price: 0,
      category: 'Новинки',
      imageUrl: item.imageUrl,
      weight: size,
      calories: 0
    };
    
    onAddToCart(rewardItem);

    setBuyingWithPointsSuccess(language === 'ua' ? item.nameUa : item.nameEn);
    setTimeout(() => {
      setBuyingWithPointsSuccess(null);
    }, 3500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200">
      
      {/* Merch Header Banner */}
      <div className="relative rounded-3xl overflow-hidden mb-10 bg-gradient-to-r from-[#DB0007] to-amber-500 text-white p-8 md:p-12 shadow-md">
        <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {language === 'ua' ? 'Лімітована колекція 2026' : 'Limited Drop 2026'}
        </div>
        
        <div className="max-w-2xl relative z-10">
          <span className="text-amber-300 text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 mb-2">
            <Shirt className="w-4 h-4" />
            McDrop Streetwear
          </span>
          <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tight leading-none text-white">
            {language === 'ua' ? 'Ексклюзивний мерч в стилі золотих арок' : 'Exclusive Streetwear & Accessories'}
          </h1>
          <p className="text-sm md:text-base text-red-50 font-medium leading-relaxed mb-6">
            {language === 'ua' 
              ? 'Носіть улюблену естетику щодня! Одяг преміум якості та стильні сувеніри. Купляйте за гривні або обмінюйте на бали лояльності.' 
              : 'Add iconic golden arches vibes to your everyday look. Premium cotton wear and design accessories. Shop via card or swap for bonus points.'}
          </p>

          <div className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-2xl text-xs font-black">
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            <span>
              {language === 'ua' 
                ? `Ваш бонусний баланс: ${bonusPoints} балів` 
                : `Your points balance: ${bonusPoints} points`}
            </span>
          </div>
        </div>
      </div>

      {/* Points Purchase Alert Banner */}
      {buyingWithPointsSuccess && (
        <div className="mb-6 p-4 bg-emerald-500 text-white font-extrabold rounded-2xl flex items-center gap-2.5 text-sm md:text-base animate-bounce shadow">
          <Check className="w-5 h-5 bg-white text-emerald-500 rounded-full p-0.5" />
          <span>
            {language === 'ua' 
              ? `Успішно! "${buyingWithPointsSuccess}" обміняно на бонуси та додано в кошик за 0 ₴!` 
              : `Success! Checked out "${buyingWithPointsSuccess}" with points and sent to Cart at 0 ₴!`}
          </span>
        </div>
      )}

      {/* Merch Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MERCH_ITEMS.map((item) => {
          const isFav = favorites.includes(item.id);
          const pointsCost = Math.round(item.price * 1.25);
          const canAffordWithPoints = bonusPoints >= pointsCost;
          const name = language === 'ua' ? item.nameUa : item.nameEn;
          const desc = language === 'ua' ? item.descriptionUa : item.descriptionEn;
          const selectedSize = selectedSizes[item.id] || item.sizes[0];

          return (
            <div 
              key={item.id} 
              className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-150 dark:border-gray-800 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-500/50 transition-all duration-300 group"
            >
              
              {/* Image box */}
              <div className="relative h-64 sm:h-72 bg-gray-50 dark:bg-gray-950 overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" 
                />
                
                {/* Hot badge */}
                <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                  <Tag className="w-3 h-3" />
                  <span>{item.stock < 15 ? (language === 'ua' ? 'МАЛО В НАЯВНОСТІ' : 'LOW STOCK') : (language === 'ua' ? 'ГАРЯЧЕ' : 'HOT DROP')}</span>
                </div>

                {/* Favorite Button */}
                <button 
                  onClick={() => toggleFavorite(item.id)}
                  className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-2 rounded-full shadow hover:scale-110 active:scale-95 transition-all text-red-500 cursor-pointer"
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                </button>
              </div>

              {/* Description body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="text-lg font-bold text-gray-950 dark:text-white leading-tight">
                      {name}
                    </h3>
                    <span className="text-xl font-black text-[#DB0007] dark:text-[#FFC72C] whitespace-nowrap">
                      {item.price} ₴
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold mb-4 min-h-[40px] leading-relaxed">
                    {desc}
                  </p>

                  {/* Size Selectors */}
                  {item.sizes && item.sizes.length > 0 && (
                    <div className="mb-4">
                      <span className="block text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-2">
                        {language === 'ua' ? 'Оберіть розмір:' : 'Choose Size:'}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {item.sizes.map((s) => {
                          const isActive = selectedSize === s;
                          return (
                            <button
                              key={s}
                              onClick={() => handleSizeSelect(item.id, s)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                                isActive 
                                  ? 'bg-[#FFC72C] border-[#FFC72C] text-gray-900 shadow-sm' 
                                  : 'bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:border-gray-300'
                              }`}
                            >
                              {s}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Purchase Action Panel */}
                <div className="space-y-2 border-t border-gray-100 dark:border-gray-800/60 pt-4 mt-2">
                  
                  {/* Option 1: Buy with money */}
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="w-full py-2.5 px-4 bg-[#DB0007] hover:bg-[#b00005] text-white rounded-xl text-xs font-black transition-all shadow hover:shadow-md active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {language === 'ua' ? 'Додати у кошик' : 'Add to Cart / Buy'}
                  </button>

                  {/* Option 2: Swap with loyalty points */}
                  <button
                    disabled={!canAffordWithPoints}
                    onClick={() => handleBuyWithPoints(item)}
                    className={`w-full py-2 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 border cursor-pointer ${
                      canAffordWithPoints 
                        ? 'border-amber-300 dark:border-amber-600 bg-amber-50 dark:bg-amber-950/20 hover:bg-amber-100 dark:hover:bg-amber-950/40 text-amber-900 dark:text-amber-200 shadow-sm' 
                        : 'border-gray-100 dark:border-gray-850 bg-gray-50/60 dark:bg-gray-950/10 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>
                      {canAffordWithPoints 
                        ? (language === 'ua' ? `Придбати за ${pointsCost} балів` : `Claim for ${pointsCost} points`)
                        : (language === 'ua' ? `Потрібно ${pointsCost} балів` : `Need ${pointsCost} points`)}
                    </span>
                  </button>

                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
