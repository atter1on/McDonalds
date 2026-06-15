import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Gift, Clock, Sparkles, Check, ArrowRight, Activity, Grid } from 'lucide-react';
import { translations } from '../translations';
import { MenuItem } from '../types';

interface LoyaltyProps {
  language: 'ua' | 'en';
  bonusPoints: number;
  onClaimReward: (rewardItem: MenuItem, pointsCost: number) => void;
  pointsHistory: { id: string; titleUa: string; titleEn: string; points: number; type: 'earn' | 'spend'; date: Date }[];
}

interface RewardCatalogItem {
  id: string;
  nameUa: string;
  nameEn: string;
  pointsCost: number;
  imageUrl: string;
  weight: string;
  calories: number;
  mcdId: string; // references menu item if appropriate
}

const REWARDS_CATALOG: RewardCatalogItem[] = [
  {
    id: 'r1',
    nameUa: 'Холодна Coca-Cola 0.5л',
    nameEn: 'Chilled Coca-Cola 0.5L',
    pointsCost: 150,
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=300&h=200',
    weight: '500 мл',
    calories: 180,
    mcdId: 'm5'
  },
  {
    id: 'r2',
    nameUa: 'Легендарна Картопля Фрі',
    nameEn: 'Legendary French Fries',
    pointsCost: 250,
    imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=300&h=200',
    weight: '120 г',
    calories: 330,
    mcdId: 'm3'
  },
  {
    id: 'r3',
    nameUa: 'Подвійний Чізбургер',
    nameEn: 'Double Cheeseburger',
    pointsCost: 350,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300&h=200',
    weight: '170 г',
    calories: 440,
    mcdId: 'm2'
  },
  {
    id: 'r4',
    nameUa: 'Фірмове Меню з Біг Мак®',
    nameEn: 'Signature Big Mac® Combo',
    pointsCost: 550,
    imageUrl: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=300&h=200',
    weight: '650 г',
    calories: 990,
    mcdId: 'm4'
  }
];

export function Loyalty({ language, bonusPoints, onClaimReward, pointsHistory }: LoyaltyProps) {
  const t = translations[language];
  const [successRedeemName, setSuccessRedeemName] = useState<string | null>(null);

  // Experience level configuration
  const { currentTier, nextTier, pointsNeededForNext, tierProgressPercentage, cashbackRate } = useMemo(() => {
    let currentTier = language === 'ua' ? 'Бронзовий' : 'Bronze';
    let nextTier = language === 'ua' ? 'Срібний' : 'Silver';
    let pointsNeededForNext = 500 - bonusPoints;
    let tierProgressPercentage = Math.min(100, (bonusPoints / 500) * 100);
    let cashbackRate = '5%';

    if (bonusPoints >= 500 && bonusPoints < 1500) {
      currentTier = language === 'ua' ? 'Срібний' : 'Silver';
      nextTier = language === 'ua' ? 'Золотий' : 'Gold';
      pointsNeededForNext = 1500 - bonusPoints;
      tierProgressPercentage = Math.min(100, ((bonusPoints - 500) / 1000) * 100);
      cashbackRate = '10%';
    } else if (bonusPoints >= 1500) {
      currentTier = language === 'ua' ? 'Золотий' : 'Gold';
      nextTier = language === 'ua' ? 'Максимум' : 'Maximized';
      pointsNeededForNext = 0;
      tierProgressPercentage = 100;
      cashbackRate = '15%';
    }

    return { currentTier, nextTier, pointsNeededForNext, tierProgressPercentage, cashbackRate };
  }, [bonusPoints, language]);

  const handleClaim = (item: RewardCatalogItem) => {
    if (bonusPoints < item.pointsCost) return;

    // Convert Reward item to a MenuItem with price 0
    const rewardedMenuItem: MenuItem = {
      id: `reward-${item.id}-${Date.now()}`,
      name: language === 'ua' ? `🎁 Безкоштовно: ${item.nameUa}` : `🎁 Free: ${item.nameEn}`,
      description: language === 'ua' 
        ? `Придбано за ${item.pointsCost} бонусних балів!` 
        : `Claimed in exchange for ${item.pointsCost} points!`,
      price: 0,
      category: 'Бургери', // categorized so cart displays it nicely
      imageUrl: item.imageUrl,
      weight: item.weight,
      calories: item.calories,
      deliveryTime: '15-25 хв'
    };

    onClaimReward(rewardedMenuItem, item.pointsCost);

    const successLabel = language === 'ua' ? item.nameUa : item.nameEn;
    setSuccessRedeemName(successLabel);
    setTimeout(() => {
      setSuccessRedeemName(null);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200">
      
      {/* Intro */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight flex items-center">
          <Award className="w-8 h-8 text-[#FFC72C] mr-2" />
          {t.loyTitle}
        </h1>
        <p className="text-sm text-gray-505 dark:text-gray-400 font-medium">
          {t.loySub}
        </p>
      </div>

      {/* Success Banner */}
      <AnimatePresence>
        {successRedeemName && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-6 p-4 bg-emerald-500 text-white rounded-2xl flex items-center justify-between font-bold"
          >
            <div className="flex items-center gap-2 text-sm sm:text-base">
              <Check className="w-5 h-5 bg-white text-emerald-500 rounded-full p-0.5" />
              <span>{successRedeemName} — {t.loySuccessRedeem}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Card: Points Balance & QR Code (Col 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Virtual Card Front */}
          <div className="bg-gradient-to-br from-[#DB0007] via-red-650 to-amber-655 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden ring-4 ring-red-100 dark:ring-red-950/20">
            {/* Absolute design decorations */}
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-white/10 blur-xl" />
            <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-amber-400/20 blur-2xl" />

            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-amber-205">{t.loyCardLabel}</span>
                <h3 className="text-lg font-black tracking-wide mt-1">Club McDonald's</h3>
              </div>
              <span className="bg-white/15 text-white text-[11px] font-black px-3 py-1 rounded-full border border-white/20 capitalize shadow-inner">
                {currentTier}
              </span>
            </div>

            <div className="my-6">
              <span className="block text-xs text-red-100 font-semibold">{t.loyPointsBalance}</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-black text-amber-300 drop-shadow-sm">{bonusPoints}</span>
                <span className="text-sm font-black text-red-50 uppercase tracking-wider">{language === 'ua' ? 'бонусів' : 'points'}</span>
              </div>
            </div>

            {/* Exp progress bar to next level */}
            {pointsNeededForNext > 0 ? (
              <div className="space-y-2 pt-4 border-t border-white/15">
                <div className="flex justify-between text-xs font-bold text-red-50">
                  <span>{language === 'ua' ? `Наступний рівень: ${nextTier}` : `Next Tier: ${nextTier}`}</span>
                  <span>{language === 'ua' ? `Ще ${pointsNeededForNext} балів` : `${pointsNeededForNext} pts left`}</span>
                </div>
                <div className="w-full bg-black/20 rounded-full h-2">
                  <div className="bg-[#FFC72C] h-2 rounded-full transition-all duration-500" style={{ width: `${tierProgressPercentage}%` }} />
                </div>
              </div>
            ) : (
              <div className="pt-4 border-t border-white/15 text-xs font-black flex items-center gap-1.5 text-amber-300">
                <Sparkles className="w-4 h-4 animate-spin delay-1000" />
                <span>{language === 'ua' ? 'У вас Максимальний рівень клієнта!' : 'Highest Gold level achieved!'}</span>
              </div>
            )}
          </div>

          {/* Virtual In-store Barcode scanner card */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-150 dark:border-gray-800 p-6 flex flex-col items-center justify-center text-center shadow-sm relative transition-colors duration-200">
            <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase mb-4 tracking-wide">
              {language === 'ua' ? 'Скануйте у ресторані' : 'Scan in restaurant'}
            </h4>
            
            {/* Realistic stylized barcode */}
            <div className="bg-gray-50 dark:bg-gray-950 p-4 rounded-2xl Border border-gray-100 dark:border-gray-800 flex flex-col items-center mb-4 shadow-inner">
              <div className="flex gap-0.5 h-14 w-60 items-center justify-center">
                {/* Simulated barcode stripes of varying widths */}
                {[2,4,1,3,1,4,2,1,3,2,4,1,2,1,3,3,1,4,2,1,4,3,1,2,1].map((width, idx) => (
                  <div key={idx} className="bg-gray-800 dark:bg-gray-250 h-full" style={{ width: `${width * 2}px` }} />
                ))}
              </div>
              <span className="block text-[11px] font-mono tracking-widest text-gray-500 dark:text-gray-400 mt-2 font-bold">
                *MCD-{bonusPoints}-LOYALTY*
              </span>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 leading-snug max-w-sm">
              {language === 'ua' 
                ? 'Покажіть цей код на касі або терміналі самообслуговування перед оплатою, щоб отримати кешбек балами!' 
                : 'Display this barcode to the cashier or scan it at the fast-order self-service kiosks to collect cashback points instantly!'}
            </p>
            <p className="text-[10px] text-amber-600 dark:text-[#FFC72C] font-extrabold mt-2">
              ⭐ {t.loyEarnMsg}
            </p>
          </div>
        </div>

        {/* Right Section: Rewards catalog (Col 7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-150 dark:border-gray-800 p-6 transition-colors duration-200">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight flex items-center">
                <Gift className="w-5.5 h-5.5 text-[#DB0007] mr-1.5" />
                {t.loyCatalogTitle}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold mt-0.5">
                {t.loyCatalogSub}
              </p>
            </div>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REWARDS_CATALOG.map((item) => {
                const isAffordable = bonusPoints >= item.pointsCost;
                const name = language === 'ua' ? item.nameUa : item.nameEn;

                return (
                  <div 
                    key={item.id}
                    className={`rounded-2xl border transition-all flex flex-col justify-between overflow-hidden relative shadow-sm ${
                      isAffordable
                        ? 'border-gray-205 dark:border-gray-800 bg-white dark:bg-gray-900/60 hover:border-[#FFC72C] hover:shadow-md'
                        : 'border-gray-100 dark:border-gray-850 bg-gray-50/50 dark:bg-gray-950/20'
                    }`}
                  >
                    <div className="h-32 bg-gray-100 relative">
                      <img src={item.imageUrl} alt={name} className="w-full h-full object-cover" />
                      <div className="absolute bottom-2 right-2 bg-black/60 text-[#FFC72C] backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-black tracking-wide flex items-center gap-1">
                        <Gift className="w-3 h-3" />
                        <span>{item.pointsCost} {language === 'ua' ? 'б.' : 'pts'}</span>
                      </div>
                    </div>

                    <div className="p-4 flex flex-col flex-grow justify-between">
                      <div className="mb-3">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white leading-tight min-h-[36px]">{name}</h4>
                        <span className="block text-[11px] text-gray-400 font-bold mt-1 uppercase tracking-wider font-mono">
                          {item.weight} | {item.calories} {language === 'ua' ? 'ккал' : 'kcal'}
                        </span>
                      </div>

                      <button
                        disabled={!isAffordable}
                        onClick={() => handleClaim(item)}
                        className={`w-full py-2 px-3 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          isAffordable
                            ? 'bg-[#FFC72C] hover:bg-[#ffb700] text-gray-900 shadow-sm active:scale-95'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {isAffordable ? t.loyGetForPoints : t.loyNotEnoughPoints}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* History list */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-150 dark:border-gray-800 p-6 transition-colors duration-200">
            <h3 className="text-base font-black text-gray-900 dark:text-white uppercase mb-4 tracking-wide">
              {t.loyHistoryTitle}
            </h3>

            {pointsHistory.length === 0 ? (
              <div className="py-6 text-center text-gray-400 dark:text-gray-500 text-sm">
                {t.loyHistoryEmpty}
              </div>
            ) : (
              <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                {pointsHistory.map((log) => {
                  const logTitle = language === 'ua' ? log.titleUa : log.titleEn;
                  const formattedDate = new Date(log.date).toLocaleDateString(language === 'ua' ? 'uk-UA' : 'en-US', {
                    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                  });

                  return (
                    <div 
                      key={log.id} 
                      className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-805 transition-colors"
                    >
                      <div>
                        <p className="text-xs font-bold text-gray-900 dark:text-white">{logTitle}</p>
                        <span className="text-[10px] text-gray-400 font-semibold">{formattedDate}</span>
                      </div>
                      <span className={`text-sm font-black ${
                        log.type === 'earn' 
                          ? 'text-emerald-600 dark:text-emerald-400' 
                          : 'text-[#DB0007] dark:text-[#FFC72C]'
                      }`}>
                        {log.type === 'earn' ? '+' : '-'}{log.points}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
