import React, { useState } from 'react';
import { RotateCcw, HelpCircle, Hand } from 'lucide-react';

interface Dish3DViewProps {
  item: {
    id: string;
    name: string;
    category: string;
  };
  language: 'ua' | 'en';
}

export function Dish3DView({ item, language }: Dish3DViewProps) {
  const [rotateX, setRotateX] = useState(-15);
  const [rotateY, setRotateY] = useState(45);
  const [isPressing, setIsPressing] = useState(false);
  const [lastCoords, setLastCoords] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsPressing(true);
    setLastCoords({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPressing) return;
    const deltaX = e.clientX - lastCoords.x;
    const deltaY = e.clientY - lastCoords.y;
    setRotateY(prev => prev + deltaX * 0.5);
    setRotateX(prev => Math.max(-50, Math.min(50, prev - deltaY * 0.5)));
    setLastCoords({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUpOrLeave = () => {
    setIsPressing(false);
  };

  const resetRotation = () => {
    setRotateX(-15);
    setRotateY(45);
  };

  const isBurger = item.category === 'Бургери' || item.name.includes('Бургер') || item.name.includes('Мак') || item.name.includes('Тейсті');
  const isFries = item.category === 'Картопля' || item.name.includes('Фрі') || item.name.includes('селянськи');
  const isDrink = item.category === 'Напої' || item.name.includes('Кола') || item.name.includes('Сік') || item.name.includes('Капучино');

  return (
    <div className="flex flex-col items-center justify-between w-full h-full p-4 bg-gray-50 dark:bg-gray-950 rounded-2xl border border-gray-150 dark:border-gray-805 relative overflow-hidden select-none">
      
      {/* 3D control advice label */}
      <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-black text-amber-300 uppercase tracking-widest flex items-center gap-1 z-10">
        <Hand className="w-3 h-3 animate-pulse" />
        <span>{language === 'ua' ? 'Тягніть мишкою, щоб обертати!' : 'Drag to rotate 3D!'}</span>
      </div>

      {/* Main rotation stage */}
      <div 
        className="w-full h-64 cursor-grab active:cursor-grabbing flex items-center justify-center relative perspective-1000"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        style={{ perspective: '1000px' }}
      >
        <div 
          className="w-48 h-48 relative transition-transform duration-75 preserve-3d"
          style={{ 
            transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Shadow platform reflection */}
          <div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-black/15 dark:bg-black/40 blur-xl p-0"
            style={{ transform: 'rotateX(90deg) translateZ(-40px)' }}
          />

          {/* Render Burger Layers */}
          {isBurger && (
            <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
              
              {/* TOP BUN */}
              <div 
                className="w-28 h-6 bg-amber-600 rounded-t-full border border-amber-700 relative flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                style={{ transform: 'translateY(-30px)', transformStyle: 'preserve-3d' }}
              >
                {/* Sesame Seeds dots */}
                <div className="absolute top-1 left-4 w-1 h-0.5 bg-yellow-100 rounded-full" />
                <div className="absolute top-2 left-10 w-0.5 h-1 bg-yellow-100 rounded-full" />
                <div className="absolute top-1.5 right-6 w-1 h-0.5 bg-yellow-105 rounded-full" />
                <div className="absolute top-3 right-12 w-1 h-1 bg-yellow-101 rounded-full" />
              </div>

              {/* SAVORY VEGGIES */}
              <div 
                className="w-26 h-2 bg-emerald-505 bg-green-500 rounded-full border border-emerald-600 flex justify-between px-2"
                style={{ transform: 'translateY(-12px)', transformStyle: 'preserve-3d' }}
              >
                <div className="w-1.5 h-1.5 bg-emerald-300 rounded-full" />
                <div className="w-1 h-1 bg-emerald-250 rounded-full" />
                <div className="w-2 h-1.5 bg-emerald-400 rounded-full" />
              </div>

              {/* CHEESE FLUID */}
              <div 
                className="w-26 h-1.5 bg-yellow-450 bg-[#FFC72C] rounded-full relative"
                style={{ transform: 'translateY(-2px)' }}
              >
                {/* Dripping corners */}
                <div className="absolute -bottom-1 left-4 w-1.5 h-2 bg-[#FFC72C] rounded-b-md" />
                <div className="absolute -bottom-1.5 right-6 w-2 h-2.5 bg-[#FFC72C] rounded-b-md" />
              </div>

              {/* BEEF PATTY */}
              <div 
                className="w-26 h-5 bg-amber-900 rounded-md border-y-2 border-amber-950 shadow-md"
                style={{ transform: 'translateY(10px)' }}
              />

              {/* BOTTOM BUN */}
              <div 
                className="w-26 h-4 bg-amber-600 rounded-b-lg border border-amber-700"
                style={{ transform: 'translateY(24px)' }}
              />

            </div>
          )}

          {/* Render French Fries */}
          {isFries && (
            <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
              
              {/* Individual 3D fries popping up */}
              <div className="absolute inset-0 flex justify-center items-end pb-8" style={{ transformStyle: 'preserve-3d' }}>
                {/* Fry 1 */}
                <div className="w-1.5 h-20 bg-[#FFC72C] border-r border-amber-500 rounded relative" 
                     style={{ transform: 'rotateZ(-10deg) translateZ(10px) translateY(-5px)' }} />
                {/* Fry 2 */}
                <div className="w-1.5 h-24 bg-amber-400 border-r border-amber-500 rounded relative" 
                     style={{ transform: 'rotateZ(5deg) translateZ(5px) translateY(-10px)' }} />
                {/* Fry 3 */}
                <div className="w-1.5 h-18 bg-[#FFC72C] rounded relative" 
                     style={{ transform: 'rotateZ(12deg) translateZ(-8px) translateY(-2px)' }} />
                {/* Fry 4 */}
                <div className="w-1.5 h-22 bg-amber-300 rounded relative shadow-inner" 
                     style={{ transform: 'rotateZ(-5deg) translateZ(-2px) translateY(-8px)' }} />
              </div>

              {/* RED CONTAINER CUP FRONT */}
              <div 
                className="w-18 h-18 bg-[#DB0007] rounded-b-xl border border-red-700 shadow-xl flex items-center justify-center p-1.5"
                style={{ transform: 'translateZ(15px) translateY(8px)' }}
              >
                {/* Yellow circle M logotype */}
                <div className="w-8 h-8 rounded-full bg-[#FFC72C] flex items-center justify-center font-black text-[#DB0007] text-md leading-none shadow-sm">
                  M
                </div>
              </div>

            </div>
          )}

          {/* Render Chilled Drinks */}
          {isDrink && (
            <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
              
              {/* Dynamic Straw */}
              <div 
                className="w-1.5 h-24 bg-red-100 border border-red-300 rounded-full relative"
                style={{ transform: 'rotateY(0) rotateX(15deg) translate3d(8px, -45px, 5px)' }}
              >
                {/* Straw stripe decoration */}
                <div className="absolute top-4 w-full h-1 bg-[#DB0007]" />
                <div className="absolute top-12 w-full h-1 bg-[#DB0007]" />
              </div>

              {/* Soda Glass Cup */}
              <div 
                className="w-18 h-28 bg-amber-950/20 dark:bg-amber-950/40 border border-white/20 rounded-b-2xl relative shadow flex flex-col items-center justify-between py-4"
                style={{ transform: 'translateY(-10px)', transformStyle: 'preserve-3d' }}
              >
                {/* Chilled Condensation drops */}
                <div className="w-1 h-1 bg-sky-200/45 rounded-full absolute top-6 left-3" />
                <div className="w-1 h-2.5 bg-sky-200/35 rounded-full absolute top-12 left-4" />
                <div className="w-1 h-1.5 bg-sky-200/40 rounded-full absolute top-8 right-3" />

                {/* Yellow logo on cup */}
                <div className="w-6 h-6 rounded-md bg-[#FFC72C] flex items-center justify-center font-black text-xs text-gray-900 leading-none">
                  M
                </div>

                {/* Liquid fill */}
                <div className="absolute bottom-1 w-[90%] h-[75%] bg-amber-950/80 rounded-b-xl border-t border-amber-900 flex justify-around items-end pb-3">
                  {/* Soda fizzy bubble 1 */}
                  <div className="w-1 h-1 bg-amber-200/50 rounded-full animate-bounce delay-100" />
                  {/* Soda fizzy bubble 2 */}
                  <div className="w-1 h-1 bg-amber-200/60 rounded-full animate-bounce" />
                </div>
              </div>

            </div>
          )}

          {/* Generic Carousel plate for other items (Kit Kat MacFlurry, Cherry Pie) */}
          {!isBurger && !isFries && !isDrink && (
            <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
              
              {/* Flying topping fragments */}
              <div className="absolute -top-12 text-md animate-bounce">🍓</div>
              <div className="absolute -top-6 left-12 text-sm">🍫</div>
              
              {/* Food Sweet / Dish element */}
              <div 
                className="w-22 h-20 bg-amber-50/90 dark:bg-amber-900/60 border border-amber-200/40 rounded-2xl flex items-center justify-center shadow-lg relative p-2 text-center"
                style={{ transform: 'translateY(-10px)' }}
              >
                <span className="text-4xl text-center leading-none">🍨</span>
              </div>

              {/* Interactive Plate Base */}
              <div 
                className="w-32 h-3 bg-red-100 dark:bg-gray-800 rounded-full border border-red-200 dark:border-gray-700 shadow"
                style={{ transform: 'translateY(12px) rotateX(0deg)' }}
              >
                <div className="w-full h-1 bg-[#FFC72C] rounded-full mt-0.5" />
              </div>

            </div>
          )}

        </div>
      </div>

      {/* Control reset action */}
      <button 
        onClick={resetRotation}
        className="text-[10px] font-black text-gray-400 hover:text-white bg-gray-150 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors cursor-pointer self-end"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        {language === 'ua' ? 'Скинути вигляд' : 'Reset Pitch'}
      </button>

    </div>
  );
}
