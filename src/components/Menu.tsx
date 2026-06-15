import { MENU_ITEMS } from '../data';
import { MenuItem, Category } from '../types';
import { useState, useMemo } from 'react';
import { Plus, X, Clock, Info, Activity, Bolt, Box, Image as ImageIcon } from 'lucide-react';
import { translations } from '../translations';
import { Dish3DView } from './Dish3DView';

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
  language: 'ua' | 'en';
  onOpenBurgerBuilder: () => void;
}

const CATEGORIES: Category[] = ['Новинки', 'Бургери', 'Меню', 'Курка', 'Картопля', 'Напої', 'Десерти'];

export function Menu({ onAddToCart, language, onOpenBurgerBuilder }: MenuProps) {
  const t = translations[language];
  const [activeCategory, setActiveCategory] = useState<Category | 'Всі'>('Всі');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Всі') return MENU_ITEMS;
    if (activeCategory === 'Новинки') {
      // Return a set containing KitKat MacFlurry (m7), plus we have other popular burgers
      return MENU_ITEMS.filter(item => item.id === 'm7' || item.id === 'm1' || item.id === 'm8');
    }
    return MENU_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8 transition-colors tracking-tight flex items-center">
        {t.menuTitle}
      </h1>
      
      {/* Categories */}
      <div className="flex overflow-x-auto pb-4 mb-6 hide-scrollbar space-x-2">
        <button
          onClick={() => setActiveCategory('Всі')}
          className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-semibold transition-colors ${
            activeCategory === 'Всі'
              ? 'bg-[#DB0007] text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          {t.catAll}
        </button>
        {CATEGORIES.map(category => {
          const catLabelMap: Record<Category, string> = {
            'Новинки': t.catNew,
            'Бургери': t.catBurgers,
            'Меню': t.catMenu,
            'Курка': t.catChicken,
            'Картопля': t.catFries,
            'Напої': t.catDrinks,
            'Десерти': t.catDesserts
          };

          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-semibold transition-colors ${
                activeCategory === category
                  ? 'bg-[#DB0007] text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {catLabelMap[category] || category}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* If category is 'Всі' or 'Новинки', show the Custom Burger Builder Card */}
        {(activeCategory === 'Всі' || activeCategory === 'Новинки') && (
          <div 
            onClick={onOpenBurgerBuilder}
            className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800/40 dark:to-gray-850/30 rounded-xl shadow-md border-2 border-dashed border-amber-300 dark:border-amber-900/60 overflow-hidden hover:shadow-lg transition-all group flex flex-col cursor-pointer relative"
          >
            <div className="absolute top-3 right-3 bg-[#DB0007] text-white text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full tracking-wider shadow-sm z-10 animate-pulse">
              {t.buildNewTag}
            </div>
            <div className="aspect-w-16 aspect-h-12 bg-gray-50 dark:bg-gray-900 flex-shrink-0 relative overflow-hidden h-48">
              <img 
                src="https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=400&h=300" 
                alt="Burger Builder"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-black text-gray-900 dark:text-white leading-tight transition-colors">
                  {t.buildCardTitle}
                </h3>
                <span className="text-xs font-bold text-emerald-600 dark:text-[#FFC72C] bg-emerald-50 dark:bg-amber-955/20 px-2 py-0.5 rounded whitespace-nowrap ml-2">
                  {language === 'ua' ? 'Кастом' : 'Custom'}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2 flex-grow transition-colors font-medium">
                {t.buildCardDesc}
              </p>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenBurgerBuilder();
                }}
                className="w-full bg-[#DB0007] text-white hover:bg-[#b00005] font-black py-2.5 px-4 rounded-lg flex items-center justify-center transition-all mt-auto shadow-sm cursor-pointer"
              >
                <Bolt className="w-4 h-4 mr-1.5 text-[#FFC72C]" />
                {t.buildCardBtn}
              </button>
            </div>
          </div>
        )}

        {filteredItems.map(item => (
          <div 
            key={item.id} 
            onClick={() => setSelectedItem(item)}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-all group flex flex-col cursor-pointer"
          >
            <div className="aspect-w-16 aspect-h-12 bg-gray-50 dark:bg-gray-900 flex-shrink-0 relative overflow-hidden">
              <img 
                src={item.imageUrl} 
                alt={item.name}
                className="w-full h-48 object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight transition-colors">{item.name}</h3>
                <span className="text-lg font-bold text-[#DB0007] dark:text-[#FFC72C] whitespace-nowrap ml-2 transition-colors">{item.price} ₴</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2 flex-grow transition-colors">{item.description}</p>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(item);
                }}
                className="w-full bg-[#FFC72C] hover:bg-[#ffb700] text-gray-900 font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center transition-colors mt-auto"
              >
                <Plus className="w-5 h-5 mr-1" />
                {t.menuCartBtn}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Item Details Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
             onClick={() => { setSelectedItem(null); setViewMode('2d'); }}>
          <div 
            className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row relative shadow-2xl transition-colors duration-200"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => { setSelectedItem(null); setViewMode('2d'); }}
              className="absolute top-4 right-4 z-20 p-2 bg-white/80 dark:bg-gray-800/80 md:bg-gray-100 md:dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300 transition-colors shadow-sm cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            
            {/* Left Media Column with 2D / 3D viewer and selector tabs */}
            <div className="md:w-1/2 h-80 md:h-auto relative bg-gray-50 dark:bg-gray-800 flex-shrink-0 transition-colors flex flex-col">
              
              {/* Media viewer controller tabs */}
              <div className="absolute top-4 left-4 z-10 flex gap-1 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm p-1 rounded-xl shadow border border-gray-150 dark:border-gray-800">
                <button 
                  onClick={() => setViewMode('2d')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase flex items-center gap-1 transition-all cursor-pointer ${
                    viewMode === '2d' 
                      ? 'bg-[#DB0007] text-white shadow' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-805'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>2D</span>
                </button>
                <button 
                  onClick={() => setViewMode('3d')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase flex items-center gap-1 transition-all cursor-pointer ${
                    viewMode === '3d' 
                      ? 'bg-[#DB0007] text-white shadow' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-805'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>3D View</span>
                </button>
              </div>

              {/* View Content display */}
              <div className="w-full h-full min-h-[280px] md:absolute inset-0 flex items-center justify-center">
                {viewMode === '2d' ? (
                  <img src={selectedItem.imageUrl} alt={selectedItem.name} className="w-full h-full object-cover" />
                ) : (
                  <Dish3DView item={selectedItem} language={language} />
                )}
              </div>

            </div>

            {/* Right details descriptions column */}
            <div className="p-6 md:w-1/2 flex flex-col">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">{selectedItem.name}</h2>
              <span className="text-2xl font-bold text-[#DB0007] dark:text-[#FFC72C] mb-4 transition-colors">{selectedItem.price} ₴</span>
              
              <div className="space-y-4 mb-6 flex-grow border-t border-gray-100 dark:border-gray-850 pt-4">
                <p className="text-gray-650 dark:text-gray-300 transition-colors text-sm">{selectedItem.fullDescription || selectedItem.description}</p>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 dark:border-gray-800 transition-colors">
                  {selectedItem.deliveryTime && (
                    <div>
                      <span className="flex items-center text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 transition-colors uppercase tracking-wider">
                        <Clock className="w-3.5 h-3.5 mr-1 text-[#DB0007]" /> {t.menuDelivery}
                      </span>
                      <span className="text-gray-900 dark:text-white font-bold transition-colors text-sm">{selectedItem.deliveryTime}</span>
                    </div>
                  )}
                  {selectedItem.weight && (
                    <div>
                      <span className="flex items-center text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 transition-colors uppercase tracking-wider">
                        <Info className="w-3.5 h-3.5 mr-1 text-[#DB0007]" /> {t.menuWeight}
                      </span>
                      <span className="text-gray-900 dark:text-white font-bold transition-colors text-sm">{selectedItem.weight}</span>
                    </div>
                  )}
                  {selectedItem.calories && (
                    <div className="col-span-2">
                      <span className="flex items-center text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 transition-colors uppercase tracking-wider">
                        <Activity className="w-3.5 h-3.5 mr-1 text-[#DB0007]" /> {t.menuCalories}
                      </span>
                      <span className="text-gray-900 dark:text-white font-bold transition-colors text-sm">{selectedItem.calories} {language === 'ua' ? 'ккал' : 'kcal'}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <button
                onClick={() => {
                  onAddToCart(selectedItem);
                  setSelectedItem(null);
                  setViewMode('2d');
                }}
                className="w-full bg-[#FFC72C] hover:bg-[#ffb700] text-gray-950 font-bold py-3 px-4 rounded-xl flex items-center justify-center transition-colors shadow-sm"
              >
                <Plus className="w-5 h-5 mr-1" />
                {language === 'ua' ? 'Додати в кошик за' : 'Add to cart'} {selectedItem.price} ₴
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
