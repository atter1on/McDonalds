import { 
  ShoppingBag, 
  MapPin, 
  Menu as MenuIcon, 
  X, 
  User, 
  Sun, 
  Moon, 
  HelpCircle, 
  Gift,
  Home,
  Ticket,
  Shirt,
  Gamepad2,
  Briefcase,
  Utensils
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations } from '../translations';

interface HeaderProps {
  cartItemCount: number;
  currentTab: 'home' | 'menu' | 'locator' | 'cart' | 'checkout' | 'vouchers' | 'profile' | 'loyalty' | 'faq' | 'merch' | 'careers' | 'games';
  setCurrentTab: (tab: 'home' | 'menu' | 'locator' | 'cart' | 'checkout' | 'vouchers' | 'profile' | 'loyalty' | 'faq' | 'merch' | 'careers' | 'games') => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  language: 'ua' | 'en';
  setLanguage: (lang: 'ua' | 'en') => void;
  bonusPoints?: number;
}

export function Header({ 
  cartItemCount, 
  currentTab, 
  setCurrentTab, 
  isMobileMenuOpen, 
  setIsMobileMenuOpen,
  language,
  setLanguage,
  bonusPoints = 0
}: HeaderProps) {
  const t = translations[language];

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isMobileMenuOpen]);

  const mainTabs = [
    { id: 'home', label: t.navHome },
    { id: 'menu', label: t.navMenu },
    { id: 'loyalty', label: t.navLoyalty },
  ] as const;

  const drawerTabs = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'menu', label: t.navMenu, icon: Utensils },
    { id: 'loyalty', label: t.navLoyalty, icon: Gift },
    { id: 'vouchers', label: t.navVouchers, icon: Ticket },
    { id: 'merch', label: language === 'ua' ? 'Мерч та Одяг' : 'Merch Store', icon: Shirt },
    { id: 'games', label: language === 'ua' ? 'Мак-Ігри Arcade' : 'Arcade Games', icon: Gamepad2 },
    { id: 'careers', label: language === 'ua' ? 'Робота та Кар\'єра' : 'Careers', icon: Briefcase },
    { id: 'locator', label: t.navRestaurants, icon: MapPin },
    { id: 'faq', label: 'FAQ / Допомога', icon: HelpCircle }
  ] as const;

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-sm transition-colors duration-200 border-b border-transparent dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer font-black"
            onClick={() => setCurrentTab('home')}
          >
            <div className="bg-[#DB0007] text-[#FFC72C] rounded-md p-1.5 font-black text-2xl leading-none flex items-center justify-center w-10 h-10 shadow-md transform hover:scale-105 transition-transform">
              M
            </div>
            <span className="ml-3 font-bold text-gray-900 dark:text-white text-xl hidden sm:block transition-colors">McDonald's</span>
          </div>

          {/* Desktop Navigation - Decrowded & Cleaned */}
          <nav className="hidden lg:flex items-center space-x-2">
            {mainTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                  currentTab === tab.id
                    ? 'bg-amber-500/10 dark:bg-[#FFC72C]/10 text-[#DB0007] dark:text-[#FFC72C]'
                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/60'
                }`}
              >
                {tab.label}
              </button>
            ))}

            {/* Desktop Hamburger / "More" trigger to slide-open drawer */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider text-gray-700 dark:text-gray-300 hover:text-gray-950 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/60 transition-colors cursor-pointer"
              title={language === 'ua' ? 'Показати більше розділів' : 'Show more categories'}
            >
              <MenuIcon className="w-4 h-4 text-[#DB0007] dark:text-[#FFC72C]" />
              <span>{language === 'ua' ? 'Ще' : 'More'}</span>
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'ua' ? 'en' : 'ua')}
              className="px-2.5 py-1 text-xs font-bold bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-gray-700 transition-all flex items-center gap-1 cursor-pointer"
              title={language === 'ua' ? 'Switch to English' : 'Перемкнути на українську'}
            >
              <span className={language === 'ua' ? 'text-[#DB0007] font-black' : 'opacity-60'}>UA</span>
              <span className="text-gray-300 dark:text-gray-650 font-light">|</span>
              <span className={language === 'en' ? 'text-[#DB0007] font-black' : 'opacity-60'}>EN</span>
            </button>

            {/* Loyalty points mini badge */}
            <button 
              onClick={() => setCurrentTab('loyalty')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-amber-55/65 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-900/30 rounded-full text-amber-800 dark:text-[#FFC72C] text-xs font-black transition-all cursor-pointer hover:border-amber-400"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>{bonusPoints} {language === 'ua' ? 'б.' : 'pts'}</span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-[#DB0007] dark:hover:text-[#FFC72C] transition-colors bg-gray-50 dark:bg-gray-800 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              title="Змінити тему"
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            
            <button
              onClick={() => setCurrentTab('locator')}
              className="hidden sm:flex items-center text-gray-600 dark:text-gray-300 hover:text-[#DB0007] dark:hover:text-[#FFC72C] transition-colors"
            >
              <MapPin className="h-5 w-5 mr-1" />
              <span className="text-sm font-medium">{t.navRestaurants}</span>
            </button>
            
            <button
              onClick={() => setCurrentTab('profile')}
              className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-[#DB0007] dark:hover:text-[#FFC72C] transition-colors bg-gray-50 dark:bg-gray-800 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              title={language === 'ua' ? 'Мій профіль' : 'Profile'}
            >
              <User className="h-5 w-5" />
            </button>

            <button
              onClick={() => setCurrentTab('cart')}
              className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-[#DB0007] dark:hover:text-[#FFC72C] transition-colors bg-gray-50 dark:bg-gray-800 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              title={language === 'ua' ? 'Кошик' : 'Cart'}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-black leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-[#DB0007] rounded-full min-w-[18px] max-h-[18px]">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Hamburger menu button for mobile / tablet layout */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-xl text-gray-500 hover:text-gray-800 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none cursor-pointer"
              >
                <MenuIcon className="block h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Screen Drawer (Slide-out Navigation Drawer) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 cursor-pointer"
            />

            {/* Sliding Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-gray-900 border-l border-gray-150 dark:border-gray-800 shadow-2xl z-50 flex flex-col transition-colors overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-950/20">
                <div className="flex items-center gap-3">
                  <div className="bg-[#DB0007] text-[#FFC72C] rounded-md p-1.5 font-black text-xl w-8 h-8 flex items-center justify-center shadow">
                    M
                  </div>
                  <span className="font-extrabold text-gray-950 dark:text-white text-base">
                    McDonald's Україна
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-none">
                {/* Premium Rewards Panel */}
                <div 
                  onClick={() => {
                    setCurrentTab('loyalty');
                    setIsMobileMenuOpen(false);
                  }}
                  className="cursor-pointer bg-gradient-to-r from-amber-500/10 to-red-600/5 dark:from-amber-500/5 dark:to-red-600/5 border border-amber-500/20 dark:border-amber-500/10 rounded-2xl p-4 relative overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] group"
                >
                  {/* Backdrop letter "M" logo styling */}
                  <div className="absolute right-0 bottom-0 translate-x-3 translate-y-4 text-amber-500/10 dark:text-amber-500/5 font-black text-[110px] select-none pointer-events-none leading-none">
                    M
                  </div>
                  
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[9px] font-black uppercase text-amber-700 dark:text-amber-400 bg-amber-500/10 dark:bg-amber-450/10 px-2 py-0.5 rounded-md tracking-wider">
                        MyMcDonald's Rewards
                      </span>
                      <h4 className="text-sm font-black text-gray-900 dark:text-white mt-1.5">
                        {language === 'ua' ? 'Олександр Петренко' : 'Oleksandr Petrenko'}
                      </h4>
                    </div>
                    <div className="bg-[#FFC72C] text-gray-900 rounded-full p-1.5">
                      <Gift className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-baseline gap-1">
                    <span className="text-2xl font-black text-[#DB0007] dark:text-[#FFC72C]">{bonusPoints}</span>
                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
                      {language === 'ua' ? 'бонусних балів' : 'active points'}
                    </span>
                  </div>

                  <div className="mt-2.5 w-full bg-gray-250 dark:bg-gray-800 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-[#DB0007] dark:bg-[#FFC72C] h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.min((bonusPoints / 1000) * 100, 100)}%` }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-[8px] text-gray-400 font-semibold uppercase">
                    <span>0 б.</span>
                    <span>1,000 б. {language === 'ua' ? 'наступна нагорода' : 'next reward'}</span>
                  </div>
                </div>

                {/* Navigation Sections */}
                <div className="space-y-1.5">
                  <span className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest pl-2 mb-1.5">
                    {language === 'ua' ? 'Доступні Розділи' : 'Navigation'}
                  </span>
                  
                  {drawerTabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = currentTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setCurrentTab(tab.id as any);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#DB0007] text-white dark:bg-[#FFC72C] dark:text-gray-950 font-black shadow-md'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-white dark:text-gray-950' : 'text-[#DB0007] dark:text-[#FFC72C]'}`} />
                          <span className="text-xs font-bold uppercase tracking-wider">{tab.label}</span>
                        </div>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white dark:bg-gray-950" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Embedded Settings in menu */}
                <div className="border-t border-gray-100 dark:border-gray-800 pt-5 space-y-4">
                  <span className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest pl-2">
                    {language === 'ua' ? 'Швидкі налаштування' : 'Preferences'}
                  </span>

                  {/* Themes */}
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-950/20 border border-transparent dark:border-gray-850">
                    <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                      {language === 'ua' ? 'Темна тема' : 'Dark Mode'}
                    </span>
                    <button
                      onClick={toggleTheme}
                      className="p-1 px-2.5 text-xs font-black bg-white dark:bg-gray-850 text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-gray-200 dark:border-gray-750 rounded-lg flex items-center gap-1 cursor-pointer"
                    >
                      {theme === 'dark' ? <Moon className="w-3 h-3 text-[#FFC72C]" /> : <Sun className="w-3 h-3 text-amber-500" />}
                      <span className="uppercase text-[9px]">{theme === 'dark' ? 'ON' : 'OFF'}</span>
                    </button>
                  </div>

                  {/* Language */}
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-950/20 border border-transparent dark:border-gray-850">
                    <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                      {language === 'ua' ? 'Мова додатку' : 'Interface Language'}
                    </span>
                    <button
                      onClick={() => setLanguage(language === 'ua' ? 'en' : 'ua')}
                      className="px-2 py-0.5 text-xs font-bold bg-white dark:bg-gray-850 text-gray-800 dark:text-white rounded-lg border border-gray-200 dark:border-gray-750 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <span className={language === 'ua' ? 'text-[#DB0007]' : 'opacity-60'}>UA</span>
                      <span className="text-gray-300 dark:text-gray-600 font-light">|</span>
                      <span className={language === 'en' ? 'text-[#DB0007]' : 'opacity-60'}>EN</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Drawer Footer info */}
              <div className="p-5 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/20 text-center text-[10px] text-gray-400 dark:text-gray-500 font-medium">
                <p>© McDonald's 2026. All rights reserved.</p>
                <p className="mt-1 font-mono text-[9px] text-[#DB0007] dark:text-[#FFC72C] font-semibold uppercase tracking-widest">
                  App Version 3.4.1 • {language === 'ua' ? 'Смачного!' : 'I\'m Lovin\' It!'}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
