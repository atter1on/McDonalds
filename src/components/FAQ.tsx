import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, AlertCircle, ShoppingBag, Gift } from 'lucide-react';
import { translations } from '../translations';

interface FAQProps {
  language: 'ua' | 'en';
}

interface FAQItem {
  id: string;
  qUa: string;
  qEn: string;
  aUa: string;
  aEn: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'f1',
    qUa: 'Як працює експрес-доставка ресторану?',
    qEn: 'How does the express delivery service work?',
    aUa: 'Ми доставляємо замовлення гарячими до ваших дверей протягом 15-35 хвилин. Слідкувати за ходом приготування та статусом доставки можна в реальному часі у вашому Профілі — там є зручна шкала виконання замовлення!',
    aEn: 'We deliver your meals hot and fresh to your doorstep within 15-35 minutes. You can track the preparation progress and delivery status in real-time in your Profile using our step-by-step progress bar!'
  },
  {
    id: 'f2',
    qUa: 'Як сконструювати власний кастомний бургер?',
    qEn: 'How can I build my own custom burger?',
    aUa: 'Перейдіть до категорії "Новинки" або головного "Меню", та оберіть велику картку "Твій власний бургер". У нашому 3D/2D конструкторі ви зможете налаштувати все: тип булочки, кількість котлет (до 3-х штук), скибочки сиру Чеддер, соковиті томати, хрусткі огірочки та фірмові соуси. Потім просто натисніть "Додати в кошик"!',
    aEn: 'Navigate to the "New Arrivals" class or the main "Menu", then tap the large "Your Custom Burger" card. In our custom builder, you can customize everything: bun type, number of patties (up to 3), Cheddar cheese slices, juicy tomatoes, crispy pickles, and signature sauces. Then simply click "Add to Cart"!'
  },
  {
    id: 'f3',
    qUa: 'Як працюють бонуси програми лояльності?',
    qEn: 'How does the loyalty and rewards system work?',
    aUa: 'З кожною витраченою гривнею на замовлення ви накопичуєте 1 бонусний бал! Ваші бали відображаються у верхній панелі. Ви можете використовувати їх у розділі "Бонуси", обмінюючи бали на купони на безкоштовні страви (наприклад, картопля фрі за 250 балів), які миттєво додаються до вашого кошика за 0 ₴!',
    aEn: 'For every 1 UAH spent on your orders, you earn 1 reward point! Your current balance is shown in the header. You can spend points in the "Rewards" tab by redeeming them for free meals (e.g., French Fries for 250 points), which are immediately added to your cart for 0 ₴!'
  },
  {
    id: 'f4',
    qUa: 'Звідки здійснюється доставка?',
    qEn: 'Where are the delivery orders dispatched from?',
    aUa: 'Замовлення автоматично призначається на найближчий до вас ресторан МакДональдз, щоб забезпечити максимальну свіжість їжі. Ви можете перевірити перелік усіх наших ресторанів з відстанями до вашого дому на вкладці "Ресторани".',
    aEn: 'Orders are automatically assigned to the McDonald\'s restaurant closest to you to ensure absolute freshness. You can inspect all our open restaurants and check the distance and operation hours on the "Restaurants" tab.'
  },
  {
    id: 'f5',
    qUa: 'Які є рівні лояльності і що вони дають?',
    qEn: 'What are the loyalty levels and their benefits?',
    aUa: 'У нашій системі є три рівні: Бронзовий (базовий), Срібний (від 500 накопичених балів за весь час) — дає 10% знижку на новинки, та Золотий (від 1500 балів) — дає 15% кешбеку додатковими бонусами! Чим більше замовляєте, тим вищий статус.',
    aEn: 'Our system has three reward scales: Bronze (initial), Silver (from 500 cumulative points) — grants a 10% discount on new items, and Gold (from 1500 cumulative points) — grants 15% bonus cashback! The more delicious meals you try, the higher your status.'
  }
];

export function FAQ({ language }: FAQProps) {
  const t = translations[language];
  const [openId, setOpenId] = useState<string | null>('f1');

  const toggleOpen = (id: string) => {
    setOpenId(prev => prev === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 transition-colors duration-200">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-[#DB0007]/10 text-[#DB0007] rounded-full mb-4">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight sm:text-4xl">
          {t.faqTitle}
        </h1>
        <p className="mt-3 text-lg text-gray-500 dark:text-gray-400">
          {t.faqSub}
        </p>
      </div>

      <div className="space-y-4">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const question = language === 'ua' ? item.qUa : item.qEn;
          const answer = language === 'ua' ? item.aUa : item.aEn;

          return (
            <div 
              key={item.id}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-150 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
            >
              <button
                onClick={() => toggleOpen(item.id)}
                className="w-full flex justify-between items-center px-6 py-5 text-left text-gray-900 dark:text-white font-extrabold focus:outline-none cursor-pointer"
              >
                <span className="text-sm sm:text-base leading-snug pr-4">{question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-400 hover:text-[#DB0007] transition-transform duration-300 flex-shrink-0 ${
                    isOpen ? 'transform rotate-180 text-[#DB0007]' : ''
                  }`} 
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-1 text-sm text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-50 dark:border-gray-850/50">
                      {answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Mini Banner */}
      <div className="mt-10 bg-[#FFC72C]/10 dark:bg-amber-950/20 border border-[#FFC72C]/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left transition-all">
        <AlertCircle className="w-8 h-8 text-[#DB0007] dark:text-[#FFC72C] flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-black text-[#DB0007] dark:text-[#FFC72C] uppercase tracking-wide">
            {language === 'ua' ? 'Потрібна додаткова допомога?' : 'Need more help?'}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-300 font-semibold mt-0.5">
            {language === 'ua' 
              ? 'Натисніть на іконку чат-бота в правому нижньому кутку екрану, щоб отримати миттєву консультацію від нашого розумного асистента!'
              : 'Click on our virtual chatbot in the bottom-right corner of the screen to consult with our smart AI assistant immediately!'}
          </p>
        </div>
      </div>
    </div>
  );
}
