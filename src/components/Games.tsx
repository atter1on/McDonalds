import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Award, RotateCcw, ArrowLeft, ArrowRight, Star, Flame, Clock, Check, Sparkles, AlertCircle, Gamepad2 } from 'lucide-react';

const playSound = (type: 'win' | 'fail' | 'catch' | 'click') => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'catch') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(640, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } else if (type === 'fail') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(70, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === 'win') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(392.00, ctx.currentTime); // G4
      osc.frequency.setValueAtTime(523.25, ctx.currentTime + 0.08); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.16); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.24); // G5
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.45);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } else if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.06);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    }
  } catch (e) {
    // Ignore audio failures if blocked
  }
};

interface GamesProps {
  language: 'ua' | 'en';
  bonusPoints: number;
  onRewardEarned: (points: number, gameNameUa: string, gameNameEn: string) => void;
}

export function Games({ language, bonusPoints, onRewardEarned }: GamesProps) {
  const [activeGame, setActiveGame] = useState<'lobby' | 'fry-catcher' | 'burger-stack'>('lobby');
  const [claimedRewardToday, setClaimedRewardToday] = useState<Record<string, boolean>>({});
  const [justClaimedBonus, setJustClaimedBonus] = useState<number | null>(null);

  const handleClaimPoints = (gameKey: string, amount: number) => {
    if (claimedRewardToday[gameKey]) return;
    
    onRewardEarned(
      amount, 
      gameKey === 'fry' ? 'Рекорд у міні-грі: Ловець Картоплі' : 'Рекорд у міні-грі: Збірка Бургерів',
      gameKey === 'fry' ? 'Record in Fry Catcher mini-game' : 'Record in Burger Assembly mini-game'
    );

    setClaimedRewardToday(prev => ({ ...prev, [gameKey]: true }));
    setJustClaimedBonus(amount);
    setTimeout(() => setJustClaimedBonus(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200">
      
      {/* Alert pop up for reward */}
      <AnimatePresence>
        {justClaimedBonus && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-x-0 top-20 mx-auto max-w-sm z-50 p-4 bg-emerald-500 text-white font-black rounded-2xl flex items-center justify-between shadow-xl ring-4 ring-emerald-100 dark:ring-emerald-900/30"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-300 animate-spin" />
              <span>
                {language === 'ua' 
                  ? `+${justClaimedBonus} балів успішно додано на ваш рахунок!` 
                  : `+${justClaimedBonus} loyalty points added to your account!`}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight flex items-center gap-2.5">
          <Gamepad2 className="w-8 h-8 text-[#DB0007] dark:text-[#FFC72C]" />
          {language === 'ua' ? 'Мак-Розваги та Ігри' : 'McFun & Arcade Arena'}
        </h1>
        <p className="text-sm text-gray-550 dark:text-gray-400 font-medium">
          {language === 'ua' 
            ? 'Зіграйте у веселі ігри, встановлюйте нові рекорди та заробляйте реальні бонуси для покупки смачної їжі!' 
            : 'Play interactive cooking & arcade games, beat highscores, and claim real free points to redeem on meals!'}
        </p>
      </div>

      {activeGame === 'lobby' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Game 1 Card */}
          <div className="bg-gradient-to-br from-red-50 to-red-100/50 dark:from-red-950/10 dark:to-gray-800/20 rounded-3xl border border-red-100/60 dark:border-red-900/20 p-6 flex flex-col justify-between transition-all hover:shadow-lg hover:border-red-400 group relative overflow-hidden">
            <div className="absolute top-[-30px] right-[-30px] w-28 h-28 rounded-full bg-[#DB0007]/5 group-hover:scale-125 transition-transform" />
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🍟</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-950 dark:text-white group-hover:text-[#DB0007] dark:group-hover:text-[#FFC72C] transition-colors">
                    {language === 'ua' ? 'Ловець Картоплі Фрі' : 'Golden Fry Catcher'}
                  </h3>
                  <span className="text-[10px] uppercase font-black tracking-wider text-red-650 bg-red-100/50 dark:bg-red-950 px-2 py-0.5 rounded-md">
                    {language === 'ua' ? 'Аркада' : 'Classic Arcade'}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300 font-semibold mb-6">
                {language === 'ua' 
                  ? 'Спімайте якомога більше гарячих золотистих картоплин червоною коробочкою! Стережіться бомбочок, які можуть все підірвати.' 
                  : 'Catch as many hot golden potato fries as you can utilizing the Red Box! Avoid explosive bombs falling from the conveyor belt.'}
              </p>

              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 rounded-2xl mb-6 flex justify-between items-center text-xs">
                <div>
                  <p className="text-gray-400 font-bold uppercase tracking-wider">{language === 'ua' ? 'Прохідна та нагорода' : 'Challenge rewards'}</p>
                  <p className="text-sm font-black text-gray-800 dark:text-white mt-1">
                    {language === 'ua' ? 'Наберіть 25 балів відсіву' : 'Reach 25 falling score'} &rarr; <span className="text-emerald-500 font-black">+15 {language === 'ua' ? 'бонусів' : 'pts'}</span>
                  </p>
                </div>
                {claimedRewardToday['fry'] ? (
                  <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-black px-2.5 py-1 rounded-xl flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    {language === 'ua' ? 'Отримано' : 'Claimed'}
                  </span>
                ) : (
                  <span className="text-red-500 font-black flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {language === 'ua' ? 'Доступно' : 'Available'}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => setActiveGame('fry-catcher')}
              className="w-full py-3 bg-[#DB0007] hover:bg-[#b00005] text-white rounded-2xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow cursor-pointer active:scale-95 text-center font-black"
            >
              <Play className="w-4 h-4" />
              {language === 'ua' ? 'Грати в Лови Картоплю' : 'Play Fry Catcher'}
            </button>
          </div>

          {/* Game 2 Card */}
          <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/10 dark:to-gray-800/20 rounded-3xl border border-amber-100/60 dark:border-amber-900/20 p-6 flex flex-col justify-between transition-all hover:shadow-lg hover:border-amber-400 group relative overflow-hidden">
            <div className="absolute top-[-30px] right-[-30px] w-28 h-28 rounded-full bg-amber-400/5 group-hover:scale-125 transition-transform" />
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🍔</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-950 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors">
                    {language === 'ua' ? 'Збірка Бургерів на швидкість' : 'Chef Burger Stack master'}
                  </h3>
                  <span className="text-[10px] uppercase font-black tracking-wider text-amber-700 bg-amber-100 dark:bg-amber-950/50 px-2 py-0.5 rounded-md">
                    {language === 'ua' ? 'Симулятор Кухаря' : 'Cooking Skill'}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300 font-semibold mb-6">
                {language === 'ua' 
                  ? 'Зберіть бургер за вказаним рецептом, клікаючи на правильні інгредієнти по порядку! Покажіть швидкість справжнього шефа.' 
                  : 'Stack fresh burgers exactly matching the targeted orders. Click correct ingredients at hyper speed before time runs out!'}
              </p>

              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 rounded-2xl mb-6 flex justify-between items-center text-xs">
                <div>
                  <p className="text-gray-400 font-bold uppercase tracking-wider">{language === 'ua' ? 'Прохідна та нагорода' : 'Challenge rewards'}</p>
                  <p className="text-sm font-black text-gray-800 dark:text-white mt-1">
                    {language === 'ua' ? 'Зберіть 4 правильні бургери' : 'Assemble 4 perfect orders'} &rarr; <span className="text-emerald-500 font-black">+20 {language === 'ua' ? 'бонусів' : 'pts'}</span>
                  </p>
                </div>
                {claimedRewardToday['burger'] ? (
                  <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-black px-2.5 py-1 rounded-xl flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    {language === 'ua' ? 'Отримано' : 'Claimed'}
                  </span>
                ) : (
                  <span className="text-red-500 font-black flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {language === 'ua' ? 'Доступно' : 'Available'}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => setActiveGame('burger-stack')}
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow cursor-pointer active:scale-95 text-center font-black"
            >
              <Play className="w-4 h-4" />
              {language === 'ua' ? 'Запустити Кухню' : 'Stack Burger Ready'}
            </button>
          </div>

        </div>
      )}

      {/* GAME 1: FRY CATCHER SCREEN */}
      {activeGame === 'fry-catcher' && (
        <FryCatcherScreen 
          language={language}
          onBack={() => setActiveGame('lobby')}
          claimed={!!claimedRewardToday['fry']}
          onClaimPoints={() => handleClaimPoints('fry', 15)}
        />
      )}

      {/* GAME 2: BURGER STACK SCREEN */}
      {activeGame === 'burger-stack' && (
        <BurgerStackScreen 
          language={language}
          onBack={() => setActiveGame('lobby')}
          claimed={!!claimedRewardToday['burger']}
          onClaimPoints={() => handleClaimPoints('burger', 20)}
        />
      )}

    </div>
  );
}

/* FRY CATCHER SCREEN COMPONENT */
function FryCatcherScreen({ language, onBack, claimed, onClaimPoints }: any) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [basketPos, setBasketPos] = useState(50); // 0 to 100% position
  const [items, setItems] = useState<{ id: number; x: number; y: number; type: 'fry' | 'bomb'; speed: number }[]>([]);
  const gameLoopRef = useRef<number | null>(null);
  const speedMultiplierRef = useRef(1);

  // Use a ref to keep basketPos fresh in the game loop without restarting it
  const basketPosRef = useRef(basketPos);
  useEffect(() => {
    basketPosRef.current = basketPos;
  }, [basketPos]);

  // Keyboard listening
  useEffect(() => {
    if (!isPlaying) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        moveLeft();
      } else if (e.key === 'ArrowRight') {
        moveRight();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isPlaying]);

  const moveLeft = () => setBasketPos(p => Math.max(5, p - 6));
  const moveRight = () => setBasketPos(p => Math.min(95, p + 6));

  const startGame = () => {
    setScore(0);
    setLives(3);
    setBasketPos(50);
    setItems([]);
    speedMultiplierRef.current = 1;
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying) {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      return;
    }

    let spawnTimer = 0;
    let itemIdSeq = 0;

    const gameTick = () => {
      spawnTimer += 1;
      
      // Spawn item
      if (spawnTimer >= 45) {
        spawnTimer = 0;
        const isBomb = Math.random() < 0.25;
        setItems(prev => [
          ...prev, 
          {
            id: itemIdSeq++,
            x: Math.random() * 90 + 5,
            y: 0,
            type: isBomb ? 'bomb' : 'fry',
            speed: (Math.random() * 1.5 + 2) * speedMultiplierRef.current
          }
        ]);
      }

      // Update position of items and collision checking
      setItems(prev => {
        const nextItems = prev.map(item => ({ ...item, y: item.y + item.speed }));
        const surviving: any[] = [];

        nextItems.forEach(item => {
          // If hits bottom
          if (item.y > 90) {
            // Collision check with basket (basket matches x within delta)
            const basketDistance = Math.abs(item.x - basketPosRef.current);
            if (basketDistance < 10) {
              // Collided
              if (item.type === 'fry') {
                playSound('catch');
                setScore(s => {
                  const newScore = s + 1;
                  // Accelerate speed as score grows!
                  if (newScore % 8 === 0) speedMultiplierRef.current += 0.15;
                  return newScore;
                });
              } else {
                playSound('fail');
                setLives(l => l - 1);
              }
            } else if (item.type === 'fry') {
              // Missed a fry
              playSound('fail');
              setLives(l => l - 1);
            }
          } else {
            surviving.push(item);
          }
        });

        return surviving;
      });

      // Loop
      gameLoopRef.current = requestAnimationFrame(gameTick);
    };

    gameLoopRef.current = requestAnimationFrame(gameTick);

    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [isPlaying]);

  // Check gameover
  useEffect(() => {
    if (lives <= 0 && isPlaying) {
      setIsPlaying(false);
      playSound('fail');
    }
  }, [lives, isPlaying]);

  const targetScoreMet = score >= 25;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 text-white overflow-hidden max-w-2xl mx-auto flex flex-col justify-between min-h-[500px]">
      
      {/* Header bar controls */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-800 mb-4 ">
        <button 
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-black text-gray-400 hover:text-white bg-gray-800 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {language === 'ua' ? 'Повернутись' : 'Back'}
        </button>
        <span className="font-extrabold text-xs text-amber-400 uppercase tracking-widest flex items-center gap-1">
          <Flame className="w-4 h-4 text-orange-500 animate-pulse animate-bounce" />
          {language === 'ua' ? 'Насолоджуйтесь грою!' : 'ENJOY MCARCADE!'}
        </span>
      </div>

      {!isPlaying ? (
        <div className="py-8 text-center flex-grow flex flex-col justify-center items-center">
          <span className="text-6xl mb-4 animate-bounce select-none">🍟</span>
          <h3 className="text-2xl font-black mb-2 text-[#FFC72C]">
            {lives <= 0 ? (language === 'ua' ? 'ГРУ ЗАКІНЧЕНО!' : 'GAME OVER!') : (language === 'ua' ? 'Ловець Картоплі Фрі' : 'Golden Fry Catcher')}
          </h3>
          <p className="text-xs text-gray-400 max-w-sm mb-6 leading-relaxed">
            {language === 'ua' 
              ? 'Ловіть гарячі картоплини коробкою! Кожна впущена фрі або упіймана бомба забирає життя. Для управління клікайте на стрілочки або використовуйте кнопки вліво/вправо клавіатури.' 
              : 'Interact with bottom arrows or keyboard Left/Right tags to position the container. Missing yellow potato or caching explosive bombs costs lives.'}
          </p>

          {lives <= 0 && (
            <div className="mb-6 p-4 rounded-2xl bg-gray-950 border border-gray-800 flex flex-col items-center">
              <span className="text-gray-400 text-xs font-semibold">{language === 'ua' ? 'Ваш рахунок:' : 'Your Score:'}</span>
              <span className="text-4xl font-black text-white mt-1">{score} {language === 'ua' ? 'фрі' : 'fries'}</span>
              
              {targetScoreMet && !claimed ? (
                <button 
                  onClick={onClaimPoints}
                  className="mt-4 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-xl text-xs font-black text-white flex items-center gap-1.5 cursor-pointer shadow"
                >
                  <Award className="w-4 h-4" />
                  {language === 'ua' ? 'Забрати +15 Бонусів!' : 'Claim +15 Loyalty points now!'}
                </button>
              ) : targetScoreMet ? (
                <span className="text-emerald-500 text-xs mt-3 font-semibold">
                  ✓ {language === 'ua' ? 'Бонуси за цю гру вже отримано' : 'You have already collected points for this match'}
                </span>
              ) : (
                <span className="text-amber-500 text-xs mt-3 font-bold flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {language === 'ua' ? 'Потрібно 25 балів, щоб відкрити нагороду (Ще ' + (25-score) + ')' : 'Minimum 25 score required to award points (' + (25-score) + ' left)'}
                </span>
              )}
            </div>
          )}

          <button
            onClick={startGame}
            className="px-8 py-3 bg-[#DB0007] hover:bg-[#b00005] rounded-2xl text-sm font-black flex items-center gap-2 cursor-pointer shadow transition-all active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            {lives <= 0 ? (language === 'ua' ? 'Зіграти знову' : 'Try Again!') : (language === 'ua' ? 'Почати Гру' : 'Start Match Now')}
          </button>
        </div>
      ) : (
        <div className="flex-grow flex flex-col justify-between">
          
          {/* Dashboard stats */}
          <div className="flex justify-between items-center bg-gray-950 px-4 py-2 rounded-xl mb-4">
            <span className="text-sm font-black flex items-center gap-1.5 text-amber-300">
              Score: <span className="text-white font-black font-mono text-base">{score}</span> / 25
            </span>
            <span className="text-sm font-black flex items-center gap-1 text-red-500">
              {[...Array(3)].map((_, idx) => (
                <span key={idx} className="text-lg leading-none">
                  {idx < lives ? '❤️' : '🖤'}
                </span>
              ))}
            </span>
          </div>

          {/* Game Stage Canvas wrapper */}
          <div className="relative flex-grow bg-gray-950 border border-gray-805 rounded-2xl h-80 overflow-hidden select-none">
            
            {/* Falling items */}
            {items.map(item => (
              <span 
                key={item.id}
                className="absolute text-2xl transition-all"
                style={{ 
                  left: `${item.x}%`, 
                  top: `${item.y}%`, 
                  transform: 'translate(-50%, -50%)',
                  transition: 'top 50ms linear'
                }}
              >
                {item.type === 'fry' ? '🍟' : '💣'}
              </span>
            ))}

            {/* Conveyor line ornament */}
            <div className="absolute top-1 border-t-2 border-dashed border-gray-800 w-full" />

            {/* Target Catch line indicator */}
            <div className="absolute bottom-[10%] w-full h-[0.5px] bg-red-500/10" />

            {/* Red Box Basket */}
            <div 
              className="absolute bottom-[6%] w-[68px] h-[34px] bg-[#DB0007] rounded-b-lg border-2 border-amber-300 shadow flex items-center justify-center transition-all duration-75"
              style={{ left: `${basketPos}%`, transform: 'translateX(-50%)' }}
            >
              <span className="text-[10px] font-black tracking-tighter text-amber-300 select-none">MCD</span>
            </div>

          </div>

          {/* Bottom mobile-friendly clickable arrows */}
          <div className="flex justify-between gap-6 py-4 mt-2">
            <button
              onClick={moveLeft}
              className="flex-1 py-4 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 rounded-2xl flex items-center justify-center text-xl cursor-pointer"
            >
              <ArrowLeft className="w-6 h-6 text-[#FFC72C]" />
            </button>
            <button
              onClick={moveRight}
              className="flex-1 py-4 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 rounded-2xl flex items-center justify-center text-xl cursor-pointer"
            >
              <ArrowRight className="w-6 h-6 text-[#FFC72C]" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
}

/* BURGER STACK SCREEN COMPONENT */
function BurgerStackScreen({ language, onBack, claimed, onClaimPoints }: any) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [stack, setStack] = useState<string[]>([]);
  const [targetBurger, setTargetBurger] = useState<{ name: string; recipe: string[] }>({ name: '', recipe: [] });
  const [completedCount, setCompletedCount] = useState(0);
  const [showError, setShowError] = useState(false);

  const INGREDIENTS_OPTIONS = [
    { key: 'bun-bottom', labelUa: 'Булочка Низ', labelEn: 'Bottom Bun', icon: '🍞' },
    { key: 'patty', labelUa: 'Котлета яловича', labelEn: 'Beef Patty', icon: '🥩' },
    { key: 'cheese', labelUa: 'Сир Чеддер', labelEn: 'Cheese Slices', icon: '🧀' },
    { key: 'veg', labelUa: 'Овочі / Айсберг', labelEn: 'Lettuce/Veggies', icon: '🥬' },
    { key: 'sauce', labelUa: 'Фірмовий соус', labelEn: 'Special Sauce', icon: '🥫' },
    { key: 'bun-top', labelUa: 'Булочка з кунжутом', labelEn: 'Top sesame Bun', icon: '🥯' }
  ];

  const BURGERS_RECIPES = [
    { 
      nameUa: 'Дабл Чізбургер', 
      nameEn: 'Double Cheeseburger', 
      recipe: ['bun-bottom', 'patty', 'cheese', 'patty', 'cheese', 'sauce', 'bun-top'] 
    },
    { 
      nameUa: 'Біг Мак®', 
      nameEn: 'Big Mac® Classic', 
      recipe: ['bun-bottom', 'patty', 'cheese', 'veg', 'sauce', 'patty', 'veg', 'sauce', 'bun-top'] 
    },
    { 
      nameUa: 'Роял Бургер', 
      nameEn: 'Royal Burger Deluxe', 
      recipe: ['bun-bottom', 'patty', 'cheese', 'veg', 'sauce', 'bun-top'] 
    }
  ];

  const selectRandomBurger = () => {
    const random = BURGERS_RECIPES[Math.floor(Math.random() * BURGERS_RECIPES.length)];
    setTargetBurger({
      name: language === 'ua' ? random.nameUa : random.nameEn,
      recipe: random.recipe
    });
    setStack(['bun-bottom']); // always starts with bun bottom
  };

  const startGame = () => {
    setCompletedCount(0);
    setTimeLeft(30);
    selectRandomBurger();
    setIsPlaying(true);
  };

  // Timer loop
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setIsPlaying(false);
          playSound('fail');
          clearInterval(interval);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleAddIngredient = (key: string) => {
    if (!isPlaying || showError) return;

    // Check if adding this ingredient matches the next targeted element in recipe
    const nextExpectedIndex = stack.length;
    const expectedIngredient = targetBurger.recipe[nextExpectedIndex];

    if (key === expectedIngredient) {
      playSound('click');
      const nextStack = [...stack, key];
      setStack(nextStack);

      // Check if target burger is finished
      if (nextStack.length === targetBurger.recipe.length) {
        // Success completed burger!
        playSound('win');
        setCompletedCount(v => v + 1);
        // Select next order
        setTimeout(() => selectRandomBurger(), 300);
      }
    } else {
      // Mistake! Reset active stack to start with feedback
      playSound('fail');
      setShowError(true);
      setStack(['bun-bottom']);
      setTimeout(() => setShowError(false), 600);
    }
  };

  const targetMet = completedCount >= 4;

  return (
    <div className="bg-gray-900 border border-gray-805 rounded-3xl p-6 text-white max-w-2xl mx-auto flex flex-col justify-between min-h-[500px]">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-800 mb-4 font-black">
        <button 
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-black text-gray-400 hover:text-white bg-gray-800 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {language === 'ua' ? 'Повернутись' : 'Back'}
        </button>
        <span className="font-extrabold text-xs text-[#FFC72C] uppercase tracking-widest flex items-center gap-1">
          <Clock className="w-4 h-4 text-amber-400" />
          {isPlaying ? (language === 'ua' ? `Часу залишилось: ${timeLeft}с` : `Time left: ${timeLeft}s`) : (language === 'ua' ? 'КУХНЯ ШЕФА' : 'CHEF KITCHEN')}
        </span>
      </div>

      {!isPlaying ? (
        <div className="py-8 text-center flex-grow flex flex-col justify-center items-center">
          <span className="text-6xl mb-4 animate-bounce select-none">🍔</span>
          <h3 className="text-2xl font-black mb-2 text-amber-400">
            {timeLeft === 0 ? (language === 'ua' ? 'ЧАС ВИЙШОВ!' : 'TIME OVER!') : (language === 'ua' ? 'Майстер швидкої збірки' : 'Quick Burger Stack')}
          </h3>
          <p className="text-xs text-gray-400 max-w-sm mb-6 leading-relaxed">
            {language === 'ua' 
              ? 'Зберіть якнайбільше бургерів за 30 секунд за вказаними рецептами! Натискайте на інгредієнти у правильному порядку знизу вгору.' 
              : 'Stack burgers matching the target list from bottom bun to top slice. Fast accurate taps keep your streak, wrong ingredients reset standard active assembly.'}
          </p>

          {timeLeft === 0 && (
            <div className="mb-6 p-4 rounded-2xl bg-gray-950 border border-gray-850 flex flex-col items-center">
              <span className="text-gray-400 text-xs font-semibold">{language === 'ua' ? 'Приготовано бургерів:' : 'Burgers completed:'}</span>
              <span className="text-3xl font-black text-white mt-1">{completedCount} / 4</span>
              
              {targetMet && !claimed ? (
                <button 
                  onClick={onClaimPoints}
                  className="mt-4 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-xl text-xs font-black text-white flex items-center gap-1.5 cursor-pointer shadow animate-pulse"
                >
                  <Award className="w-4 h-4" />
                  {language === 'ua' ? 'Забрати +20 Бонусів!' : 'Claim +20 Loyalty points now!'}
                </button>
              ) : targetMet ? (
                <span className="text-emerald-500 text-xs mt-3 font-semibold">
                  ✓ {language === 'ua' ? 'Бонуси за цю гру вже отримано' : 'You have already collected points for this match'}
                </span>
              ) : (
                <span className="text-amber-500 text-xs mt-3 font-bold flex items-center gap-1 text-center max-w-xs">
                  <AlertCircle className="w-4 h-4" />
                  {language === 'ua' ? `Потрібно зібрати як мінімум 4 бургери, щоб отримати нагороду! (Ще ${4 - completedCount})` : `Stack minimum 4 burgers under 30s to claim free loyalty reward! (${4 - completedCount} left)`}
                </span>
              )}
            </div>
          )}

          <button
            onClick={startGame}
            className="px-8 py-3 bg-amber-500 hover:bg-amber-600 rounded-2xl text-sm font-black flex items-center gap-2 cursor-pointer shadow transition-all active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            {timeLeft === 0 ? (language === 'ua' ? 'Грати ще раз' : 'Try Again!') : (language === 'ua' ? 'Почати Готувати' : 'Start Designing')}
          </button>
        </div>
      ) : (
        <div className="flex-grow flex flex-col justify-between">
          
          {/* Dashboard stats */}
          <div className="grid grid-cols-2 gap-4 text-center bg-gray-950 px-4 py-2.5 rounded-xl mb-4 text-xs font-extrabold text-gray-300">
            <div>
              {language === 'ua' ? 'Приготовано:' : 'Assembled:'} <span className="text-[#FFC72C] font-black">{completedCount}</span>
            </div>
            <div>
              {language === 'ua' ? 'Час:' : 'Timer:'} <span className="text-[#FFC72C] font-black font-mono">{timeLeft}с</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch flex-grow">
            
            {/* Target recipe blueprint indicator */}
            <div className="bg-gray-950/60 p-4 rounded-2xl border border-gray-805 flex flex-col justify-between">
              <div>
                <span className="block text-[10px] text-amber-500 font-extrabold uppercase tracking-widest">{language === 'ua' ? 'ПОТОЧНЕ ЗАМОВЛЕННЯ:' : 'TARGET ORDER DETAILS:'}</span>
                <h4 className="text-lg font-black text-white mt-1">{targetBurger.name}</h4>
                
                <div className="mt-3 space-y-1 text-xs">
                  {targetBurger.recipe.map((ingredientKey, idx) => {
                    const option = INGREDIENTS_OPTIONS.find(o => o.key === ingredientKey);
                    const label = option ? (language === 'ua' ? option.labelUa : option.labelEn) : '';
                    const isAdded = idx < stack.length;
                    const isCurrentGoal = idx === stack.length;

                    return (
                      <div 
                        key={idx} 
                        className={`flex items-center gap-2 p-1.5 rounded-md ${
                          isAdded 
                            ? 'text-gray-500 font-medium line-through decoration-emerald-500/40 bg-zinc-900/40' 
                            : isCurrentGoal 
                              ? 'text-yellow-400 font-black bg-yellow-950/20 border border-yellow-500/10 animate-pulse'
                              : 'text-gray-300'
                        }`}
                      >
                        <span className="text-sm">{option?.icon}</span>
                        <span>{label}</span>
                        {isAdded && <span className="text-emerald-500 text-[10px] ml-auto font-bold">OK</span>}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-gray-850 pt-2 text-[10px] text-gray-500">
                💡 {language === 'ua' ? 'Яловичі біфштекси та сир кладуться знизу вгору!' : 'Always assemble beginning with bottom bun elements.'}
              </div>
            </div>

            {/* Simulated burger stack view & triggers */}
            <div className="flex flex-col justify-between gap-4">
              
              {/* Stack Visual preview */}
              <motion.div 
                animate={showError ? { x: [-8, 8, -8, 8, 0] } : {}}
                transition={{ duration: 0.4 }}
                className={`bg-gray-950 rounded-2xl p-4 flex flex-col-reverse items-center justify-center min-h-[140px] border relative transition-all duration-300 ${
                  showError 
                    ? 'border-red-500 bg-red-950/25 shadow-[0_0_15px_rgba(239,68,68,0.25)]' 
                    : 'border-gray-855'
                }`}
              >
                {showError ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-950/30 rounded-2xl text-red-500 font-extrabold text-xs uppercase tracking-wide gap-1">
                    <span className="text-xl">⚠️</span>
                    <span>{language === 'ua' ? 'Неправильно!' : 'Incorrect!'}</span>
                  </div>
                ) : (
                  stack.map((ingredientKey, idx) => {
                    const option = INGREDIENTS_OPTIONS.find(o => o.key === ingredientKey);
                    return (
                      <motion.div 
                        key={idx}
                        initial={{ y: -30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-2xl -my-1 pb-1 selection:bg-transparent"
                      >
                        {option?.icon}
                      </motion.div>
                    );
                  })
                )}
              </motion.div>

              {/* Grid selectors button inputs */}
              <div className="grid grid-cols-2 gap-2 mt-auto">
                {INGREDIENTS_OPTIONS.map((ing) => {
                  return (
                    <button
                      key={ing.key}
                      onClick={() => handleAddIngredient(ing.key)}
                      disabled={showError}
                      className="p-3 bg-gray-800 hover:bg-gray-700 active:bg-gray-650 disabled:opacity-40 rounded-xl text-left flex items-center gap-2 text-xs transition-colors cursor-pointer select-none"
                    >
                      <span className="text-lg">{ing.icon}</span>
                      <span className="font-extrabold truncate text-gray-200">{language === 'ua' ? ing.labelUa : ing.labelEn}</span>
                    </button>
                  );
                })}
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
