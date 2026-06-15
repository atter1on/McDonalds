import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Plus, Minus, Check, RefreshCw, X, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../types';
import { translations } from '../translations';

interface BurgerBuilderProps {
  language: 'ua' | 'en';
  onAddToCart: (item: MenuItem) => void;
  onClose: () => void;
}

interface Ingredient {
  id: string;
  nameUa: string;
  nameEn: string;
  price: number;
  weight: number;
  calories: number;
  type: 'bun' | 'patty' | 'cheese' | 'veg' | 'sauce';
  colorClass: string; // for the visual stack
  heightClass: string; // size for visual stack
}

const INGREDIENTS: Ingredient[] = [
  // Buns
  { id: 'b-brioche', nameUa: 'Булочка Бріош', nameEn: 'Brioche Bun', price: 20, weight: 120, calories: 290, type: 'bun', colorClass: 'bg-[#E39832] border-[#C3781A] rounded-t-3xl', heightClass: 'h-10 sm:h-12' },
  { id: 'b-sesame', nameUa: 'Булочка з кунжутом', nameEn: 'Sesame Bun', price: 15, weight: 100, calories: 240, type: 'bun', colorClass: 'bg-[#DCAA62] border-[#BC8A42] rounded-t-3xl border-dashed border-2', heightClass: 'h-10 sm:h-12' },
  { id: 'b-rye', nameUa: 'Житня булочка', nameEn: 'Rye Bun', price: 22, weight: 110, calories: 260, type: 'bun', colorClass: 'bg-[#7A572D] border-[#5E3F1D] rounded-t-3xl', heightClass: 'h-10 sm:h-12' },
  { id: 'b-lettuce', nameUa: 'Листя салату (Замість булки)', nameEn: 'Lettuce Wrap (No Bun)', price: 10, weight: 40, calories: 15, type: 'bun', colorClass: 'bg-[#5CB53C] border-[#4AA32A] rounded-t-xl', heightClass: 'h-6' },

  // Patties
  { id: 'p-beef', nameUa: 'Яловичий біфштекс', nameEn: 'Beef Patty', price: 45, weight: 80, calories: 220, type: 'patty', colorClass: 'bg-[#523A28] border-[#3E291B] rounded-xl', heightClass: 'h-6 sm:h-7' },
  { id: 'p-grilled-chicken', nameUa: 'Курячий філе-гриль', nameEn: 'Grilled Chicken Patty', price: 40, weight: 90, calories: 180, type: 'patty', colorClass: 'bg-[#C29D7D] border-[#AA8462] rounded-xl', heightClass: 'h-6 sm:h-7' },
  { id: 'p-crispy-chicken', nameUa: 'Хрустка курка в паніровці', nameEn: 'Crispy Chicken Patty', price: 38, weight: 85, calories: 210, type: 'patty', colorClass: 'bg-[#D1923F] border-[#BA7E26] rounded-xl', heightClass: 'h-6 sm:h-7' },
  { id: 'p-fish', nameUa: 'Рибне філе', nameEn: 'Fish Fillet', price: 42, weight: 80, calories: 160, type: 'patty', colorClass: 'bg-[#EAE1CC] border-[#CABEA3] rounded-xl border-b-4', heightClass: 'h-6 sm:h-7' },

  // Cheese
  { id: 'c-cheddar', nameUa: 'Сир Чеддер', nameEn: 'Cheddar Cheese', price: 12, weight: 15, calories: 65, type: 'cheese', colorClass: 'bg-[#FFC01E] border-[#E2A60A] rounded-sm', heightClass: 'h-2 sm:h-3' },
  { id: 'c-swiss', nameUa: 'Ніжний Ементаль', nameEn: 'Swiss Cheese', price: 14, weight: 15, calories: 70, type: 'cheese', colorClass: 'bg-[#FFEFAF] border-[#EADA93] rounded-sm', heightClass: 'h-2 sm:h-3' },

  // Vegetables
  { id: 'v-lettuce', nameUa: 'Салат Айсберг', nameEn: 'Lettuce Iceberg', price: 8, weight: 15, calories: 5, type: 'veg', colorClass: 'bg-[#7CD858] border-[#6AC446] rounded-md', heightClass: 'h-3' },
  { id: 'v-tomato', nameUa: 'Свіжий помідор', nameEn: 'Fresh Tomato', price: 10, weight: 30, calories: 10, type: 'veg', colorClass: 'bg-[#E84033] border-[#CC2B1E] rounded-md', heightClass: 'h-4' },
  { id: 'v-pickle', nameUa: 'Маринований огірок', nameEn: 'Pickle Slices', price: 8, weight: 20, calories: 5, type: 'veg', colorClass: 'bg-[#4E6E32] border-[#3E5C25] rounded-md', heightClass: 'h-3.5' },
  { id: 'v-onion', nameUa: 'Карамелізована цибуля', nameEn: 'Caramelized Onion', price: 12, weight: 25, calories: 35, type: 'veg', colorClass: 'bg-[#DFAC84] border-[#C8946C] rounded-md', heightClass: 'h-2' },
  { id: 'v-jalapeno', nameUa: 'Перець Халапеньо', nameEn: 'Jalapeno Slices', price: 15, weight: 15, calories: 8, type: 'veg', colorClass: 'bg-[#31522F] border-[#223F21] rounded-md', heightClass: 'h-3' },

  // Sauces
  { id: 's-mac', nameUa: 'Фірмовий соус Мак®', nameEn: 'Signature Mac Sauce', price: 10, weight: 15, calories: 75, type: 'sauce', colorClass: 'bg-[#DBA850] border-[#BE8D35] opacity-90 rounded-full', heightClass: 'h-2' },
  { id: 's-ketchup', nameUa: 'Томатний Кетчуп', nameEn: 'Tomato Ketchup', price: 8, weight: 15, calories: 20, type: 'sauce', colorClass: 'bg-[#C21515] border-[#9F0E0E] opacity-90 rounded-full', heightClass: 'h-2' },
  { id: 's-mustard', nameUa: 'Пікантна Гірчиця', nameEn: 'Tangy Mustard', price: 8, weight: 15, calories: 15, type: 'sauce', colorClass: 'bg-[#E3AF19] border-[#C29410] opacity-90 rounded-full', heightClass: 'h-2' },
  { id: 's-bbq', nameUa: 'Густий Барбекю соус', nameEn: 'Smoky BBQ Sauce', price: 10, weight: 15, calories: 40, type: 'sauce', colorClass: 'bg-[#4A1D13] border-[#3B150C] opacity-90 rounded-full', heightClass: 'h-2' },
  { id: 's-mayo', nameUa: 'Ніжний Майонез', nameEn: 'Creamy Mayo', price: 8, weight: 15, calories: 90, type: 'sauce', colorClass: 'bg-[#F9F6EA] border-[#E8E4D5] opacity-90 rounded-full', heightClass: 'h-2' }
];

export function BurgerBuilder({ language, onAddToCart, onClose }: BurgerBuilderProps) {
  const t = translations[language];

  // State
  const [burgerName, setBurgerName] = useState<string>(() => {
    return language === 'ua' ? 'Мій МакШедевр' : 'My McMasterpiece';
  });
  
  // Single selected bun
  const [selectedBun, setSelectedBun] = useState<Ingredient>(INGREDIENTS[0]);

  // Multiple patties (max 3), multiple cheeses (max 4), etc.
  // We keep a flat list of selected item IDs or quantities inside our structural state
  const [extraIngredients, setExtraIngredients] = useState<{ ingredientId: string; count: number }[]>([]);

  // Reset to basics
  const handleReset = () => {
    setBurgerName(language === 'ua' ? 'Мій МакШедевр' : 'My McMasterpiece');
    setSelectedBun(INGREDIENTS[0]);
    // Standard Big Mac has beef patty (1), cheddar (1), salad (1), pickle (1), onion (1), Mac sauce (1)
    setExtraIngredients([
      { ingredientId: 'p-beef', count: 1 },
      { ingredientId: 'c-cheddar', count: 1 },
      { ingredientId: 'v-lettuce', count: 1 },
      { ingredientId: 'v-pickle', count: 1 },
      { ingredientId: 's-mac', count: 1 }
    ]);
  };

  // Run on first load
  useMemo(() => {
    if (extraIngredients.length === 0) {
      handleReset();
    }
  }, []);

  // Helper selectors
  const getCount = (id: string) => {
    return extraIngredients.find(item => item.ingredientId === id)?.count || 0;
  };

  const updateCount = (id: string, delta: number) => {
    const ingredient = INGREDIENTS.find(i => i.id === id);
    if (!ingredient) return;

    setExtraIngredients(prev => {
      const existing = prev.find(item => item.ingredientId === id);
      const currentCount = existing ? existing.count : 0;
      const newCount = Math.max(0, currentCount + delta);

      // Max restrictions
      if (ingredient.type === 'patty' && newCount > 3) return prev;
      if (ingredient.type === 'cheese' && newCount > 4) return prev;
      if (ingredient.type === 'veg' && newCount > 3) return prev;
      if (ingredient.type === 'sauce' && newCount > 3) return prev;

      if (newCount === 0) {
        return prev.filter(item => item.ingredientId !== id);
      } else {
        if (existing) {
          return prev.map(item => item.ingredientId === id ? { ...item, count: newCount } : item);
        } else {
          return [...prev, { ingredientId: id, count: newCount }];
        }
      }
    });
  };

  // Compile calculations
  const totals = useMemo(() => {
    let price = selectedBun.price; // bun has bottom + top
    let weight = selectedBun.weight;
    let calories = selectedBun.calories;

    extraIngredients.forEach(item => {
      const ing = INGREDIENTS.find(i => i.id === item.ingredientId);
      if (ing) {
        price += ing.price * item.count;
        weight += ing.weight * item.count;
        calories += ing.calories * item.count;
      }
    });

    return { price, weight, calories };
  }, [selectedBun, extraIngredients]);

  // Display layers in order (bottom to top):
  // 1. Bottom Bun
  // 2. Sauces (bottom layer)
  // 3. Patties + Cheeses (arranged neatly, alternating)
  // 4. Veggies
  // 5. Sauces (top layer)
  // 6. Top Bun
  const burgerVisualLayers = useMemo(() => {
    const list: { id: string; name: string; colorClass: string; heightClass: string; isBun?: boolean; bunSide?: 'top' | 'bottom' }[] = [];

    // Bottom bun
    const bottomBunColor = selectedBun.id === 'b-lettuce' 
      ? 'bg-[#5CB53C] border-[#4AA32A] rounded-b-xl' 
      : 'bg-[#B57822] border-[#9B6214] rounded-b-2xl';
    list.push({
      id: `${selectedBun.id}-bottom`,
      name: language === 'ua' ? `${selectedBun.nameUa} (Низ)` : `${selectedBun.nameEn} (Bottom)`,
      colorClass: `${bottomBunColor} border-t-4`,
      heightClass: selectedBun.id === 'b-lettuce' ? 'h-4' : 'h-6 sm:h-7',
      isBun: true,
      bunSide: 'bottom'
    });

    // We collect patties, cheeses, veg, sauces
    const patties: Ingredient[] = [];
    const cheeses: Ingredient[] = [];
    const veg: Ingredient[] = [];
    const sauces: Ingredient[] = [];

    extraIngredients.forEach(item => {
      const ing = INGREDIENTS.find(i => i.id === item.ingredientId);
      if (ing) {
        for (let i = 0; i < item.count; i++) {
          if (ing.type === 'patty') patties.push(ing);
          if (ing.type === 'cheese') cheeses.push(ing);
          if (ing.type === 'veg') veg.push(ing);
          if (ing.type === 'sauce') sauces.push(ing);
        }
      }
    });

    // Sauces first (at bottom)
    sauces.slice(0, Math.ceil(sauces.length / 2)).forEach((s, idx) => {
      list.push({
        id: `sauce-b-${s.id}-${idx}`,
        name: language === 'ua' ? s.nameUa : s.nameEn,
        colorClass: s.colorClass,
        heightClass: s.heightClass
      });
    });

    // Then Patty + Cheese alternating
    const maxMeatCheeses = Math.max(patties.length, cheeses.length);
    for (let i = maxMeatCheeses - 1; i >= 0; i--) {
      if (patties[i]) {
        list.push({
          id: `patty-${patties[i].id}-${i}`,
          name: language === 'ua' ? patties[i].nameUa : patties[i].nameEn,
          colorClass: patties[i].colorClass,
          heightClass: patties[i].heightClass
        });
      }
      if (cheeses[i]) {
        list.push({
          id: `cheese-${cheeses[i].id}-${i}`,
          name: language === 'ua' ? cheeses[i].nameUa : cheeses[i].nameEn,
          colorClass: `${cheeses[i].colorClass} -mt-1 rounded-sm shadow-sm`,
          heightClass: cheeses[i].heightClass
        });
      }
    }

    // Then Veggies
    veg.forEach((v, idx) => {
      list.push({
        id: `veg-${v.id}-${idx}`,
        name: language === 'ua' ? v.nameUa : v.nameEn,
        colorClass: v.colorClass,
        heightClass: v.heightClass
      });
    });

    // Sauces at top
    sauces.slice(Math.ceil(sauces.length / 2)).forEach((s, idx) => {
      list.push({
        id: `sauce-t-${s.id}-${idx}`,
        name: language === 'ua' ? s.nameUa : s.nameEn,
        colorClass: s.colorClass,
        heightClass: s.heightClass
      });
    });

    // Top Bun
    list.push({
      id: `${selectedBun.id}-top`,
      name: language === 'ua' ? `${selectedBun.nameUa} (Верх)` : `${selectedBun.nameEn} (Top)`,
      colorClass: selectedBun.colorClass,
      heightClass: selectedBun.heightClass,
      isBun: true,
      bunSide: 'top'
    });

    return list.reverse(); // Reverse to display top bun at the actual visual top!
  }, [selectedBun, extraIngredients, language]);

  // Complete assembly and add to cart
  const handleAssembleAndAdd = () => {
    // Generate detail list for description
    const ingredientDescriptions: string[] = [];
    ingredientDescriptions.push(language === 'ua' ? selectedBun.nameUa : selectedBun.nameEn);

    INGREDIENTS.forEach(ing => {
      const cnt = getCount(ing.id);
      if (cnt > 0) {
        const itemLine = language === 'ua' 
          ? `${ing.nameUa} (${cnt} шт.)` 
          : `${ing.nameEn} (x${cnt})`;
        ingredientDescriptions.push(itemLine);
      }
    });

    const fullDetailsDesc = language === 'ua'
      ? `Конструктор вхідних: ${ingredientDescriptions.join(', ')}.`
      : `Builder config: ${ingredientDescriptions.join(', ')}.`;

    const customBurgerItem: MenuItem = {
      id: `custom-burger-${Date.now()}`,
      name: burgerName.trim() || (language === 'ua' ? 'Власний Бургер' : 'Custom Burger'),
      description: fullDetailsDesc,
      fullDescription: language === 'ua' 
        ? `Дійсно крутий кастомний бургер, зібраний власноруч в онлайн конструкторі! Калорійність: ${totals.calories} ккал. Вага: ${totals.weight} г.`
        : `A cool custom burger built in our Online Burger Builder! Calories: ${totals.calories} kcal. Weight: ${totals.weight}g.`,
      price: totals.price,
      category: 'Бургери',
      imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400&h=300', // standard yummy burger placeholder
      calories: totals.calories,
      weight: `${totals.weight} г`,
      deliveryTime: '15-25 хв'
    };

    onAddToCart(customBurgerItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-md flex items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white dark:bg-gray-900 w-full max-w-5xl h-full sm:h-auto sm:max-h-[92vh] sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-colors duration-200"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-150 dark:border-gray-805 flex justify-between items-center bg-[#DB0007] text-white">
          <div className="flex items-center gap-2">
            <span className="bg-[#FFC72C] text-gray-900 text-[10px] font-black px-2 py-0.5 rounded-full tracking-wider animate-bounce">
              {t.buildNewTag}
            </span>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight leading-tight">{t.buildTitle}</h2>
              <p className="text-xs text-amber-100 font-medium">{t.buildSub}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 px-1.5 bg-red-800/40 hover:bg-black/20 rounded-full transition-all text-white focus:outline-none"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Builder Workspace body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
          
          {/* Visual Canvas (Col 5) */}
          <div className="lg:col-span-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 sm:p-6 flex flex-col items-center justify-between min-h-[300px] sm:min-h-[420px] transition-colors relative shadow-inner">
            <div className="absolute top-3 left-3 bg-[#118A31]/10 text-[#118A31] dark:text-[#5CB53C] rounded-full px-2.5 py-1 text-[11px] font-bold">
              3D-2D Canvas View
            </div>

            <button
              onClick={handleReset}
              className="absolute top-3 right-3 text-xs flex items-center gap-1.5 text-gray-400 hover:text-[#DB0007] dark:hover:text-[#FFC72C] transition-colors font-semibold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {t.buildReset}
            </button>

            {/* Staggered visual stacked lists */}
            <div className="w-full flex-1 flex flex-col justify-end items-center max-w-[280px] py-6 sm:py-10">
              <div className="w-full flex flex-col items-center select-none">
                <AnimatePresence mode="popLayout">
                  {burgerVisualLayers.map((layer, idx) => {
                    const isBun = layer.isBun;
                    const side = layer.bunSide;

                    return (
                      <motion.div
                        key={layer.id}
                        initial={{ opacity: 0, y: -40, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className={`w-full max-w-[200px] flex items-center justify-center border border-black/10 shadow-sm relative transition-all duration-300 ${layer.colorClass} ${layer.heightClass}`}
                      >
                        {/* Sesame seeds illustration if Sesame Bun top */}
                        {layer.id.includes('sesame-top') && (
                          <div className="absolute inset-0 flex items-center justify-around overflow-hidden opacity-50 px-4 text-white text-[7px]">
                            <span>•</span><span>•</span><span>•</span><span>•</span><span>•</span>
                          </div>
                        )}
                        <span className="text-[9px] font-extrabold uppercase tracking-wide text-white drop-shadow-md text-center pointer-events-none px-1">
                          {layer.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Realtime stats card */}
            <div className="w-full bg-[#DB0007]/5 dark:bg-gray-800/40 rounded-xl p-3 grid grid-cols-3 text-center border border-red-100/30 dark:border-gray-800 text-gray-700 dark:text-gray-200">
              <div>
                <span className="block text-[10px] text-gray-450 dark:text-gray-500 uppercase tracking-tight font-black">{t.buildTotal}</span>
                <span className="text-base sm:text-lg font-black text-[#DB0007] dark:text-[#FFC72C]">{totals.price} ₴</span>
              </div>
              <div className="border-x border-gray-100 dark:border-gray-800">
                <span className="block text-[10px] text-gray-450 dark:text-gray-500 uppercase tracking-tight font-black">{t.menuWeight}</span>
                <span className="text-base sm:text-lg font-extrabold">{totals.weight} {language === 'ua' ? 'г' : 'g'}</span>
              </div>
              <div>
                <span className="block text-[10px] text-gray-450 dark:text-gray-500 uppercase tracking-tight font-black">{t.menuCalories}</span>
                <span className="text-base sm:text-lg font-extrabold text-amber-600 dark:text-amber-400">{totals.calories} {language === 'ua' ? 'ккал' : 'kcal'}</span>
              </div>
            </div>
          </div>

          {/* Sizing & Selection Controller (Col 7) */}
          <div className="lg:col-span-7 space-y-5 overflow-y-visible">
            
            {/* Burger Name Input */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 transition-colors">
              <label className="block text-xs uppercase tracking-wider font-extrabold text-[#DB0007] dark:text-[#FFC72C] mb-2">
                {language === 'ua' ? 'Назва вашого шедевру' : 'Masterpiece name'}
              </label>
              <input
                type="text"
                maxLength={26}
                value={burgerName}
                onChange={(e) => setBurgerName(e.target.value)}
                placeholder={t.buildNamePlaceholder}
                className="w-full text-base sm:text-lg font-black bg-gray-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-805 rounded-xl px-4 py-2.5 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#DB0007] dark:focus:ring-[#FFC72C] transition-all"
              />
            </div>

            {/* Buns Selector Tab */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 transition-colors">
              <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase mb-3 tracking-wide flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DB0007] mr-1.5" />
                {t.buildBun}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {INGREDIENTS.filter(i => i.type === 'bun').map(bun => (
                  <button
                    key={bun.id}
                    onClick={() => setSelectedBun(bun)}
                    className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                      selectedBun.id === bun.id
                        ? 'border-[#DB0007] dark:border-[#FFC72C] bg-[#DB0007]/5 dark:bg-[#FFC72C]/5 ring-2 ring-red-100 dark:ring-red-950'
                        : 'border-gray-150 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-850'
                    }`}
                  >
                    <div className="flex w-full justify-between items-center mb-1">
                      <span className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                        {language === 'ua' ? bun.nameUa : bun.nameEn}
                      </span>
                      {selectedBun.id === bun.id && (
                        <Check className="w-4 h-4 text-[#DB0007] dark:text-[#FFC72C]" />
                      )}
                    </div>
                    <span className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                      +{bun.price} ₴ | +{bun.calories} ккал
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Extra Ingredients Lists (Patties, Cheeses, Veggies, Sauces) */}
            {(['patty', 'cheese', 'veg', 'sauce'] as const).map(sectionType => {
              const titleMap = {
                patty: t.buildPatty,
                cheese: t.buildCheese,
                veg: t.buildVeg,
                sauce: t.buildSauce
              };

              // Limit per section helper text
              const limitMap = {
                patty: language === 'ua' ? 'макс. 3 шт.' : 'max 3 pcs.',
                cheese: language === 'ua' ? 'макс. 4 шт.' : 'max 4 pcs.',
                veg: language === 'ua' ? 'макс. 3 шт. кожного' : 'max 3 of each',
                sauce: language === 'ua' ? 'макс. 3 шт. кожного' : 'max 3 of each'
              };

              return (
                <div key={sectionType} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 transition-colors">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wide flex items-center">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFC72C] mr-1.5" />
                      {titleMap[sectionType]}
                    </h3>
                    <span className="text-[11px] bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-bold px-2 py-0.5 rounded-md">
                      {limitMap[sectionType]}
                    </span>
                  </div>

                  <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
                    {INGREDIENTS.filter(i => i.type === sectionType).map(ing => {
                      const count = getCount(ing.id);

                      return (
                        <div 
                          key={ing.id}
                          className="flex items-center justify-between p-2.5 rounded-xl border border-gray-150 dark:border-gray-805 hover:bg-gray-50/50 dark:hover:bg-gray-850/50 transition-colors"
                        >
                          <div>
                            <p className="font-bold text-gray-950 dark:text-white text-xs sm:text-sm">
                              {language === 'ua' ? ing.nameUa : ing.nameEn}
                            </p>
                            <p className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold">
                              +{ing.price} ₴ | +{ing.calories} {language === 'ua' ? 'ккал' : 'kcal'} | +{ing.weight} {language === 'ua' ? 'г' : 'g'}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              disabled={count === 0}
                              onClick={() => updateCount(ing.id, -1)}
                              className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-red-500 hover:text-white dark:hover:bg-red-900 disabled:opacity-30 disabled:hover:bg-gray-100 disabled:hover:text-current font-bold flex items-center justify-center transition-all shadow-sm cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-5 text-center text-sm font-black text-gray-900 dark:text-white">
                              {count}
                            </span>
                            <button
                              onClick={() => updateCount(ing.id, 1)}
                              className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-green-500 hover:text-white dark:hover:bg-green-900 font-bold flex items-center justify-center transition-all shadow-sm cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

          </div>
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 bg-gray-100 dark:bg-gray-950/70 border-t border-gray-150 dark:border-gray-850 flex flex-col sm:flex-row gap-3 justify-between items-center transition-colors">
          <div className="text-center sm:text-left">
            <span className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase">{t.buildTotal}</span>
            <div className="text-2xl font-black text-gray-950 dark:text-white">
              {totals.price} ₴
            </div>
          </div>

          <button
            onClick={handleAssembleAndAdd}
            className="w-full sm:w-auto bg-[#DB0007] hover:bg-[#b00005] active:scale-95 text-white font-black py-3 px-8 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md text-base"
          >
            <ShoppingBag className="w-5 h-5 text-[#FFC72C]" />
            {t.buildBtnAdd}
          </button>
        </div>

      </motion.div>
    </div>
  );
}
