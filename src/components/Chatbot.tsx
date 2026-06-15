import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, RefreshCw, Sparkles, Check } from 'lucide-react';

interface ChatbotProps {
  language: 'ua' | 'en';
  onNavigate: (tab: any) => void;
  bonusPoints: number;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  suggestions?: { textUa: string; textEn: string; payload: string }[];
}

export function Chatbot({ language, onNavigate, bonusPoints }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initial welcome message
  useEffect(() => {
    const welcomeMsg: Message = {
      id: 'init',
      sender: 'bot',
      text: language === 'ua' 
        ? '👋 Вітання! Я віртуальний асистент МакБот. Допоможу тобі з будь-якими питаннями щодо нашого меню, унікального конструктора бургерів, умов безкоштовної доставки чи нашої крутої бонусної програми! 🍔🍟'
        : '👋 Greetings! I am MacBot, your virtual assistant. I can help you with questions about our menu, the interactive burger builder, delivery conditions, or our cool reward points system! 🍔🍟',
      timestamp: new Date(),
      suggestions: [
        { textUa: '🍔 Як зібрати свій бургер?', textEn: '🍔 Build custom burger?', payload: 'burger_builder' },
        { textUa: '🎁 Накопичення бонусів', textEn: '🎁 Reward points info', payload: 'loyalty_program' },
        { textUa: '⏱️ Час та статус доставки', textEn: '⏱️ Delivery speed & status', payload: 'delivery_status' },
        { textUa: '📍 Знайти ресторан', textEn: '📍 Find nearest spot', payload: 'find_spot' }
      ]
    };
    setMessages([welcomeMsg]);
  }, [language]);

  // Scroll to bottom on updates
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Handle widget click
  const handleToggleOpen = () => {
    setIsOpen(!isOpen);
    setUnreadCount(0);
  };

  // Bot response generator logic
  const handleBotResponse = (userText: string, payload?: string) => {
    setIsTyping(true);

    setTimeout(() => {
      let botText = '';
      let actionTab: any = null;
      let actionLabel = '';
      let nextSuggestions: { textUa: string; textEn: string; payload: string }[] | undefined = undefined;

      const normalized = (payload || userText).toLowerCase();

      if (normalized === 'burger_builder' || normalized.includes('бургер') || normalized.includes('конструкт') || normalized.includes('burger') || normalized.includes('build')) {
        botText = language === 'ua'
          ? 'Наш унікальний Онлайн Конструктор Бургера дозволяє створити кастомний шедевр! Ви можете знайти його вгорі категорії "Новинки" або "Всі" на вкладці "Меню". Обирайте булочки, додавайте до трьох ситних котлет, плавлені сири Чеддер чи свіжий перчик халапеньо та соуси. Скільки котлет додамо до твого бургера сьогодні? 😎'
          : 'Our unique Online Burger Builder lets you compose a customized masterpiece! Locate the dashed card under "New Arrivals" inside the "Menu" class. Adjust your buns, up to 3 patties, Cheddar slices, or spicy jalapenos. Are you ready to build your McMasterpiece? 😎';
        actionTab = 'menu';
        actionLabel = language === 'ua' ? 'Відкрити Меню' : 'Open Menu';
      } 
      else if (normalized === 'loyalty_program' || normalized.includes('бонус') || normalized.includes('бал') || normalized.includes('нагород') || normalized.includes('лояль') || normalized.includes('point') || normalized.includes('reward') || normalized.includes('gift')) {
        botText = language === 'ua'
          ? `Чудові новини! Оформлюючи замовлення, ти накопичуєш бали (1 гривня = 1 бал). Твій поточний баланс: ${bonusPoints} б. На вкладці "Бонуси" ти можеш обміняти накопичені бали на смакоту за 0 ₴! Наприклад, пиріжок або хрустка картопля фрі вже чекають на тебе.`
          : `Amazing news! By ordering delicious food, you earn points (1 UAH spent = 1 point). Your current balance is: ${bonusPoints} pts. On the "Rewards" page, you can exchange points for free meals costing 0 ₴! E.g. crispy French Fries or Apple Pies are waiting for you.`;
        actionTab = 'loyalty';
        actionLabel = language === 'ua' ? 'Каталог Бонусів' : 'Rewards Catalog';
      } 
      else if (normalized === 'delivery_status' || normalized.includes('доставк') || normalized.includes('час') || normalized.includes('статус') || normalized.includes('адрес') || normalized.includes('time') || normalized.includes('delivery') || normalized.includes('speed') || normalized.includes('status')) {
        botText = language === 'ua'
          ? 'Ми доставляємо замовлення гарячими всього за 15-35 хвилин за рахунок автоматичного призначення найближчого кур\'єра. Статус замовлення (Очікування -> Готується -> В дорозі -> Доставлено) можна контролювати покроково у твоєму Профілі!'
          : 'We deliver hot & fresh meals to your location in 15-35 minutes flat! This speed is secured by automatic nearest-branch dispatch. You can track preparation (Awaiting -> Preparing -> Dispensed -> Delivered) instantly inside your Profile tab!';
        actionTab = 'profile';
        actionLabel = language === 'ua' ? 'Перевірити статус' : 'Track Status';
      } 
      else if (normalized === 'find_spot' || normalized.includes('ресторан') || normalized.includes('карт') || normalized.includes('мап') || normalized.includes('де') || normalized.includes('location') || normalized.includes('map') || normalized.includes('where') || normalized.includes('restaurant')) {
        botText = language === 'ua'
          ? 'На вкладці "Ресторани" ти знайдеш усі наші заклади з точними картами, відстанню у кілометрах та годинами роботи. Усі відкриті точки підсвічуються зеленим маркером!'
          : 'Under the "Restaurants" grid, we host the listing of all our open spots accompanied by live distance, precise navigation maps, and operation hours. Fully active restaurants bear green badges!';
        actionTab = 'locator';
        actionLabel = language === 'ua' ? 'Знайти Ресторан' : 'Find Restaurant';
      }
      else if (normalized.includes('привіт') || normalized.includes('здрав') || normalized.includes('добрий') || normalized.includes('hello') || normalized.includes('hi') || normalized.includes('hey')) {
        botText = language === 'ua'
          ? 'Привіт-привіт! Радий поспілкуватися. Що б ти хотів замовити сьогодні? Нагадаю, що у нас діють персональні промокоди в розділі "Ваучери"!'
          : 'Hello there! So glad you reached out. What would you like to treat yourself to today? Let me remind you that exclusive promo codes are available in the "Vouchers" tab!';
        nextSuggestions = [
          { textUa: '🎟️ Хочу промокод на знижку', textEn: '🎟️ Show active promo codes', payload: 'vouchers' }
        ];
      }
      else if (normalized === 'vouchers' || normalized.includes('ваучер') || normalized.includes('промокод') || normalized.includes('знижк') || normalized.includes('coupon') || normalized.includes('promo') || normalized.includes('discount')) {
        botText = language === 'ua'
          ? 'Звісно! Поточні гарячі ваучери вже готові до копіювання на вкладці "Ваучери". Застосуй промокод в кошику та отримай знижку на друге меню або безкоштовний соус!'
          : 'Sure! Excellent hot discounts are waiting to be copied right now on the "Vouchers" tab. Add the promo code inside the Checkout / Cart to claim double-menu bundles or free dipping sauces!';
        actionTab = 'vouchers';
        actionLabel = language === 'ua' ? 'Переглянути Ваучери' : 'Check Vouchers';
      }
      else {
        botText = language === 'ua'
          ? 'Я постійно вчуся! 🎓 Не зміг розібрати питання повністю, але з радістю проконсультую про Конструктор бургерів або унікальні промокоди. Скористайся кнопками швидкої навігації:'
          : 'I am constantly expanding my knowledge base! 🎓 I couldn\'t quite parsed that, but I can guide you on our cool Burger Builder, Delivery maps, or Rewards program. Let\'s try popular questions:';
        nextSuggestions = [
          { textUa: '🍔 Зібрати Бургер', textEn: '🍔 Core Builder', payload: 'burger_builder' },
          { textUa: '🎁 Заробити бонуси', textEn: '🎁 Earn points', payload: 'loyalty_program' },
          { textUa: '⏱️ Швидкість доставки', textEn: '⏱️ Delivery speed', payload: 'delivery_status' }
        ];
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botText,
        timestamp: new Date(),
        suggestions: nextSuggestions
      };

      // If action tab exists, add a virtual suggestion card or attachment
      if (actionTab) {
        botMsg.text += `\n\n📌 *[Швидкий лінк]* Натисніть на посилання нижче, щоб швидко перейти на потрібну сторінку!`;
        botMsg.suggestions = [
          { 
            textUa: `🚀 ${actionLabel}`, 
            textEn: `🚀 ${actionLabel}`, 
            payload: `navigate_${actionTab}` 
          }
        ];
      }

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 850);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    const userInput = inputText;
    setInputText('');

    handleBotResponse(userInput);
  };

  const handleSuggestionClick = (payload: string, label: string) => {
    // Human message
    const userMsg: Message = {
      id: `user-s-${Date.now()}`,
      sender: 'user',
      text: label,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);

    if (payload.startsWith('navigate_')) {
      const targetTab = payload.replace('navigate_', '');
      setIsTyping(true);
      setTimeout(() => {
        onNavigate(targetTab);
        setIsOpen(false);
        setIsTyping(false);
      }, 400);
    } else {
      handleBotResponse('', payload);
    }
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-6 right-6 z-[80] flex flex-col items-end">
        <AnimatePresence>
          {unreadCount > 0 && !isOpen && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="bg-[#DB0007] text-white text-[11px] font-black px-2 py-0.5 rounded-full absolute -top-1 -right-1 z-[81] border border-white shadow-md animate-bounce"
            >
              {unreadCount}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          id="mac-bot-launcher"
          onClick={handleToggleOpen}
          className="bg-[#DB0007] hover:bg-[#b00005] active:scale-95 text-white p-4 rounded-full shadow-2xl border-2 border-[#FFC72C] transition-all relative cursor-pointer"
          title="Задати питання МакБоту"
        >
          {isOpen ? <X className="w-6 h-6 text-[#FFC72C]" /> : <MessageSquare className="w-6 h-6 text-[#FFC72C]" />}
          
          {/* Active status pulse animation */}
          {!isOpen && (
            <span className="absolute bottom-0.5 right-0.5 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
          )}
        </button>
      </div>

      {/* Expandable Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 280, damping: 25 }}
            className="fixed bottom-24 right-4 sm:right-6 w-[92vw] sm:w-[380px] h-[480px] sm:h-[520px] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-150 dark:border-gray-800 flex flex-col overflow-hidden z-[80] transition-colors duration-200"
          >
            {/* Bot Header */}
            <div className="bg-[#DB0007] text-white px-5 py-4 flex items-center justify-between border-b border-red-700/20 shadow-sm relative">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FFC72C] flex items-center justify-center shadow-md relative">
                  <Bot className="w-6 h-6 text-[#DB0007]" />
                  <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 border border-white" />
                </div>
                <div>
                  <h3 className="font-black text-sm tracking-wide">MacBot AI</h3>
                  <div className="flex items-center gap-1.5 text-[10px] text-amber-100 font-bold">
                    <Sparkles className="w-3 h-3 text-[#FFC72C]" />
                    <span>{language === 'ua' ? 'Асистент онлайн' : 'Support Online'}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const welcomeMsg: Message = {
                      id: `init-${Date.now()}`,
                      sender: 'bot',
                      text: language === 'ua' ? 'МакБот перезавантажено! Чим ще допомогти?' : 'MacBot reset! How else can I assist?',
                      timestamp: new Date()
                    };
                    setMessages([welcomeMsg]);
                  }}
                  className="p-1 px-1.5 hover:bg-black/10 rounded-lg text-amber-200 hover:text-white transition-colors"
                  title="Очистити чат"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 px-1.5 hover:bg-black/10 rounded-lg text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Message Area */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950 transition-colors duration-205"
            >
              {messages.map((msg) => {
                const isBot = msg.sender === 'bot';

                return (
                  <div key={msg.id} className="space-y-2">
                    <div className={`flex items-start gap-2.5 ${isBot ? '' : 'flex-row-reverse'}`}>
                      {/* Avatar for bot */}
                      {isBot && (
                        <div className="w-7 h-7 rounded-full bg-amber-100 dark:bg-gray-800 flex items-center justify-center shadow-sm flex-shrink-0">
                          <Bot className="w-4 h-4 text-[#DB0007]" />
                        </div>
                      )}

                      {/* Bubble Text */}
                      <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-medium shadow-sm transition-all text-gray-900 dark:text-gray-105 ${
                        isBot 
                          ? 'bg-white dark:bg-gray-800 border border-gray-150/40 dark:border-gray-800 rounding-tl-none rounded-tl-sm' 
                          : 'bg-[#DB0007] text-white dark:text-white rounded-tr-sm font-semibold'
                      }`}>
                        <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                      </div>
                    </div>

                    {/* Render Quick Click Suggestions inside Bot message if any */}
                    {isBot && msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="flex flex-col gap-1.5 pl-9 mt-1 pr-4">
                        {msg.suggestions.map((sug, idx) => {
                          const label = language === 'ua' ? sug.textUa : sug.textEn;
                          return (
                            <button
                              key={idx}
                              onClick={() => handleSuggestionClick(sug.payload, label)}
                              className="w-full text-left bg-white hover:bg-amber-50 dark:bg-gray-900 dark:hover:bg-amber-955/10 border border-gray-200 dark:border-gray-800 hover:border-[#FFC72C] text-gray-700 dark:text-gray-300 rounded-xl px-3 py-2 text-xs font-bold transition-all shadow-subtle flex items-center justify-between group cursor-pointer"
                            >
                              <span>{label}</span>
                              <Check className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#DB0007] transition-colors" />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Typing Dot indicator */}
              {isTyping && (
                <div className="flex items-center gap-2.5 pl-1.5">
                  <div className="w-7 h-7 rounded-full bg-amber-105 dark:bg-gray-800 flex items-center justify-center shadow-sm">
                    <Bot className="w-4 h-4 text-[#DB0007]" />
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 border border-gray-150 dark:border-gray-800 shadow-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-[#DB0007] rounded-full animate-bounce delay-0" />
                    <span className="w-1.5 h-1.5 bg-[#FFC72C] rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-[#DB0007] rounded-full animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form 
              onSubmit={handleSendMessage}
              className="p-3 bg-white dark:bg-gray-900 border-t border-gray-150 dark:border-gray-800 flex items-center gap-2 transition-colors duration-200"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={language === 'ua' ? 'Напишіть МакБоту питання...' : 'Ask MacBot a question...'}
                className="flex-1 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-805 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#DB0007] transition-all"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="bg-[#DB0007] text-white disabled:bg-gray-200 dark:disabled:bg-gray-800 disabled:text-gray-400 p-2.5 rounded-xl hover:bg-[#b00005] transition-all shadow-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
