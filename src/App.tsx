/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Cart } from './components/Cart';
import { Locator } from './components/Locator';
import { Checkout } from './components/Checkout';
import { Vouchers } from './components/Vouchers';
import { Profile } from './components/Profile';
import { BurgerBuilder } from './components/BurgerBuilder';
import { Loyalty } from './components/Loyalty';
import { FAQ } from './components/FAQ';
import { Chatbot } from './components/Chatbot';
import { Merch } from './components/Merch';
import { Games } from './components/Games';
import { Careers } from './components/Careers';
import { CartItem, MenuItem, Order, UserProfile, DeliveryDetails } from './types';
import { MOCK_ORDERS } from './data';
import { translations } from './translations';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'menu' | 'locator' | 'cart' | 'checkout' | 'vouchers' | 'profile' | 'loyalty' | 'faq' | 'merch' | 'careers' | 'games'>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Олександр Петренко',
    phone: '+38 (050) 123 45 67',
    email: 'petrenko@example.com'
  });

  // New States for requested features
  const [language, setLanguage] = useState<'ua' | 'en'>('ua');
  const [isBurgerBuilderOpen, setIsBurgerBuilderOpen] = useState(false);
  const [bonusPoints, setBonusPoints] = useState(250);
  const [pointsHistory, setPointsHistory] = useState<any[]>([
    { id: 'lh1', titleUa: 'Реєстрація у програмі лояльності', titleEn: 'Registration in loyalty program', points: 150, type: 'earn', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
    { id: 'lh2', titleUa: 'Бонус за перше замовлення', titleEn: 'Bonus for first order', points: 100, type: 'earn', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) }
  ]);

  const t = translations[language];

  // Automatic delivery status simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setOrders(prevOrders => {
        let changed = false;
        const updated = prevOrders.map(order => {
          // If the order is already delivered or received, do not advance
          if (order.status === 'Доставлено') return order;

          changed = true;
          const isDelivery = order.deliveryDetails?.type === 'delivery';
          let nextStatus: Order['status'] = order.status;

          if (order.status === 'Очікується') {
            nextStatus = 'Готується';
          } else if (order.status === 'Готується') {
            nextStatus = isDelivery ? 'В дорозі' : 'Готове до видачі';
          } else if (order.status === 'В дорозі' || order.status === 'Готове до видачі') {
            nextStatus = 'Доставлено';
          }

          return { ...order, status: nextStatus };
        });

        return changed ? updated : prevOrders;
      });
    }, 15005); // Check and advance status every 15 seconds

    return () => clearInterval(timer);
  }, []);

  const handleUpdateOrderStatus = (orderId: string, nextStatus: Order['status']) => {
    setOrders(prev => prev.map(order =>
      order.id === orderId ? { ...order, status: nextStatus } : order
    ));
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleProceedToCheckout = () => {
    setCurrentTab('checkout');
  };

  const handlePaymentSuccess = (deliveryDetails: DeliveryDetails) => {
    const totalCost = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const newOrderId = `ORD-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    
    const newOrder: Order = {
      id: newOrderId,
      date: new Date().toISOString(),
      total: totalCost,
      status: 'Очікується',
      items: [...cartItems],
      deliveryDetails
    };
    
    setOrders(prev => [newOrder, ...prev]);
    
    // Earn 1 point per 1 ₴ spent!
    const pointsEarned = Math.round(totalCost);
    if (pointsEarned > 0) {
      setBonusPoints(prev => prev + pointsEarned);
      setPointsHistory(prev => [
        {
          id: `lh-${Date.now()}`,
          titleUa: `Нараховано за замовлення ${newOrderId}`,
          titleEn: `Earned on purchase ${newOrderId}`,
          points: pointsEarned,
          type: 'earn',
          date: new Date()
        },
        ...prev
      ]);
    }

    setShowCheckoutSuccess(true);
    setCartItems([]);
    
    setTimeout(() => {
      setShowCheckoutSuccess(false);
      setCurrentTab('profile'); // Send user to profile directly to view status tracking stepper live!
    }, 3000);
  };

  // Claim a reward item by spending bonus points
  const handleClaimReward = (rewardItem: MenuItem, pointsCost: number) => {
    setBonusPoints(prev => prev - pointsCost);
    addToCart(rewardItem);
    
    setPointsHistory(prev => [
      {
        id: `lh-${Date.now()}`,
        titleUa: `Списано на нагороду: ${rewardItem.name.replace('🎁 Безкоштовно: ', '')}`,
        titleEn: `Spent on reward: ${rewardItem.name.replace('🎁 Free: ', '')}`,
        points: pointsCost,
        type: 'spend',
        date: new Date()
      },
      ...prev
    ]);
  };

  const handleSpendPoints = (pointsCost: number, nameUa: string, nameEn: string) => {
    setBonusPoints(prev => prev - pointsCost);
    setPointsHistory(prev => [
      {
        id: `lh-${Date.now()}`,
        titleUa: nameUa,
        titleEn: nameEn,
        points: pointsCost,
        type: 'spend',
        date: new Date()
      },
      ...prev
    ]);
  };

  const handleRewardEarned = (pointsEarned: number, gameNameUa: string, gameNameEn: string) => {
    setBonusPoints(prev => prev + pointsEarned);
    setPointsHistory(prev => [
      {
        id: `lh-${Date.now()}`,
        titleUa: gameNameUa,
        titleEn: gameNameEn,
        points: pointsEarned,
        type: 'earn',
        date: new Date()
      },
      ...prev
    ]);
  };

  // Status mapping for real-time tracking bar translations
  const statusTranslation: Record<Order['status'], { ua: string; en: string }> = {
    'Очікується': { ua: 'Очікується', en: 'Awaiting' },
    'Готується': { ua: 'Готується', en: 'Preparing' },
    'В дорозі': { ua: 'В дорозі', en: 'In Transit' },
    'Готове до видачі': { ua: 'Готове до видачі', en: 'Ready to Pick Up' },
    'Доставлено': { ua: 'Доставлено', en: 'Delivered' }
  };

  const activeOrder = orders.find(o => o.status !== 'Доставлено');

  // Hidden triggers for hero buttons
  const TriggerNav = () => (
    <div className="hidden">
      <button id="menu-trigger" onClick={() => setCurrentTab('menu')}>menu</button>
      <button id="locator-trigger" onClick={() => setCurrentTab('locator')}>locator</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col transition-colors duration-200">
      <Header 
        cartItemCount={cartItemCount}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        language={language}
        setLanguage={setLanguage}
        bonusPoints={bonusPoints}
      />
      <TriggerNav />

      {/* Active Order Real-time Tracking Bar */}
      {currentTab !== 'checkout' && activeOrder && (
        <div className="bg-gradient-to-r from-red-50 to-amber-50 dark:from-red-950/10 dark:to-gray-800/40 border-b border-red-100 dark:border-red-950/30 py-3 px-4 transition-colors">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#DB0007]"></span>
              </span>
              <p className="text-sm font-bold text-gray-900 dark:text-white">
                {language === 'ua' ? 'Активне замовлення:' : 'Active order:'} 
                <span className="font-mono text-xs bg-red-100 dark:bg-red-950 text-[#DB0007] dark:text-[#FFC72C] px-1.5 py-0.5 rounded ml-1 font-black">
                  {activeOrder.id}
                </span>
              </p>
              <span className="hidden sm:inline text-gray-300 dark:text-gray-700">|</span>
              <p className="text-sm text-gray-750 dark:text-gray-300 font-semibold">
                {language === 'ua' ? 'Статус доставки:' : 'Delivery status:'} 
                <span className="font-extrabold text-[#DB0007] dark:text-[#FFC72C] ml-1">
                  {statusTranslation[activeOrder.status]?.[language] || activeOrder.status}
                </span>
              </p>
            </div>
            
            <button 
              onClick={() => setCurrentTab('profile')}
              className="text-xs font-black text-[#DB0007] dark:text-[#FFC72C] hover:underline bg-white dark:bg-gray-800 shadow-sm border border-red-100 dark:border-gray-700 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
            >
              {language === 'ua' ? 'Стежити у профілі' : 'Track in Profile'} &rarr;
            </button>
          </div>
        </div>
      )}

      <main className="pb-16 flex-grow">
        {showCheckoutSuccess ? (
          <div className="max-w-2xl mx-auto px-4 py-24 text-center">
            <div className="bg-green-100 dark:bg-green-905 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4 transition-colors">
              {language === 'ua' ? 'Замовлення прийнято!' : 'Order Placed!'}
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 transition-colors font-medium">
              {language === 'ua' ? 'Дякуємо за замовлення. Ми вже готуємо його.' : 'Thank you for your purchase. We are preparing your fresh meals right now.'}
            </p>
          </div>
        ) : (
          <>
            {currentTab === 'home' && (
              <>
                <Hero />
                <Menu onAddToCart={addToCart} language={language} onOpenBurgerBuilder={() => setIsBurgerBuilderOpen(true)} />
              </>
            )}
            {currentTab === 'menu' && (
              <Menu onAddToCart={addToCart} language={language} onOpenBurgerBuilder={() => setIsBurgerBuilderOpen(true)} />
            )}
            {currentTab === 'locator' && <Locator />}
            {currentTab === 'vouchers' && <Vouchers />}
            {currentTab === 'loyalty' && (
              <Loyalty 
                language={language}
                bonusPoints={bonusPoints}
                onClaimReward={handleClaimReward}
                pointsHistory={pointsHistory}
              />
            )}
            {currentTab === 'faq' && <FAQ language={language} />}
            {currentTab === 'merch' && (
              <Merch 
                language={language}
                onAddToCart={addToCart}
                bonusPoints={bonusPoints}
                onSpendPoints={handleSpendPoints}
              />
            )}
            {currentTab === 'games' && (
              <Games 
                language={language}
                bonusPoints={bonusPoints}
                onRewardEarned={handleRewardEarned}
              />
            )}
            {currentTab === 'careers' && (
              <Careers language={language} />
            )}
            {currentTab === 'profile' && (
              <Profile 
                orders={orders} 
                userProfile={userProfile} 
                onUpdateProfile={setUserProfile} 
                onUpdateOrderStatus={handleUpdateOrderStatus}
                bonusPoints={bonusPoints}
              />
            )}
            {currentTab === 'cart' && (
              <Cart 
                items={cartItems} 
                updateQuantity={updateQuantity}
                removeItem={removeItem}
                onCheckout={handleProceedToCheckout}
              />
            )}
            {currentTab === 'checkout' && (
              <Checkout 
                items={cartItems}
                userProfile={userProfile}
                onSuccess={handlePaymentSuccess}
                onCancel={() => setCurrentTab('cart')}
              />
            )}
          </>
        )}
      </main>

      {/* Online Burger Builder Interactive Modal */}
      <AnimatePresence>
        {isBurgerBuilderOpen && (
          <BurgerBuilder 
            language={language}
            onAddToCart={addToCart}
            onClose={() => setIsBurgerBuilderOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Smart Question Chatbot floating bubble */}
      <Chatbot 
        language={language}
        onNavigate={(tab) => setCurrentTab(tab)}
        bonusPoints={bonusPoints}
      />

      <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-150 dark:border-gray-850 py-12 mt-auto transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 md:mb-0 grayscale opacity-60 dark:opacity-40 select-none">
            <div className="bg-[#DB0007] text-[#FFC72C] rounded-md shadow-sm p-1 font-black text-lg leading-none inline-flex items-center justify-center w-8 h-8">
              M
            </div>
            <span className="font-extrabold text-gray-800 dark:text-gray-450 transition-colors">McDonald's</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500 text-center md:text-left font-medium">
            &copy; {new Date().getFullYear()} McDonald's Clone Workspace. {language === 'ua' ? 'Всі права захищено. Це клон для демонстрації.' : 'All rights reserved. Demonstrative build.'}
          </p>
        </div>
      </footer>
    </div>
  );
}
