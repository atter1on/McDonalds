import { User, Package, ChevronDown, ChevronUp, Save, X, Truck, Store, Clock, ChefHat, CheckCircle2, Award, Star, Coins, Gamepad2, Trophy, Hammer } from 'lucide-react';
import { useState } from 'react';
import { Order, UserProfile } from '../types';
import { ACHIEVEMENTS, Achievement } from '../data';

interface ProfileProps {
  orders: Order[];
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  onUpdateOrderStatus?: (orderId: string, nextStatus: Order['status']) => void;
  bonusPoints?: number;
}

const getDeliveryTimeInfo = (order: Order) => {
  const isDelivery = order.deliveryDetails?.type === 'delivery';
  const orderTime = new Date(order.date);
  
  // Calculate ETA time
  const etaMinutes = isDelivery ? 30 : 15;
  const etaTime = new Date(orderTime.getTime() + etaMinutes * 60000);
  const etaFormatted = etaTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  let timeString = '';
  let statusDesc = '';
  let activeStep = 0; // 0, 1, 2, 3

  if (order.status === 'Очікується') {
    activeStep = 0;
    timeString = isDelivery ? '25-35 хв' : '10-15 хв';
    statusDesc = isDelivery ? 'Очікуємо на підтвердження замовлення рестораном.' : 'Очікуємо підтвердження вашого самовивозу.';
  } else if (order.status === 'Готується') {
    activeStep = 1;
    timeString = isDelivery ? '15-20 хв' : '5-10 хв';
    statusDesc = 'Ваші страви вже смажаться та готуються на кухні ресторану!';
  } else if (order.status === 'В дорозі') {
    activeStep = 2;
    timeString = '5-10 хв';
    statusDesc = 'Кур\'єр забрав замовлення і вже мчить за вашою адресою!';
  } else if (order.status === 'Готове до видачі') {
    activeStep = 2;
    timeString = '1-3 хв';
    statusDesc = 'Ваше гаряче замовлення готовеньке і чекає на прилавку видачі!';
  } else if (order.status === 'Доставлено') {
    activeStep = 3;
    timeString = '0 хв';
    statusDesc = isDelivery 
      ? 'Замовлення успішно доставлено за вашою адресою. Смачного!' 
      : 'Замовлення успішно видано у ресторані. Смачного!';
  }

  return { activeStep, timeString, statusDesc, etaFormatted };
};

const getStatusBadgeStyles = (status: Order['status']) => {
  switch (status) {
    case 'Очікується':
      return 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 border border-amber-200/50 dark:border-amber-900/30';
    case 'Готується':
      return 'bg-blue-100 dark:bg-blue-950/40 text-blue-800 dark:text-blue-400 border border-blue-200/50 dark:border-blue-900/30 animate-pulse';
    case 'В дорозі':
      return 'bg-indigo-100 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-900/30 animate-pulse';
    case 'Готове до видачі':
      return 'bg-purple-100 dark:bg-purple-950/40 text-purple-800 dark:text-purple-400 border border-purple-200/50 dark:border-purple-900/30';
    case 'Доставлено':
      return 'bg-green-100 dark:bg-green-950/40 text-green-800 dark:text-green-400 border border-green-200/50 dark:border-green-900/30';
    default:
      return 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200';
  }
};

function OrderReviewForm({ orderId, onSubmit }: { orderId: string, onSubmit: (rating: number, comment: string) => void }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRating(star);
            }}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(null)}
            className="focus:outline-none transition-transform hover:scale-110 cursor-pointer"
          >
            <Star 
              className={`w-5 h-5 ${
                star <= (hoverRating ?? rating)
                  ? 'text-[#FFC72C] fill-[#FFC72C]' 
                  : 'text-gray-300 dark:text-gray-650'
              }`} 
            />
          </button>
        ))}
        <span className="text-xs font-black text-[#DB0007] dark:text-[#FFC72C] ml-2">
          {rating} / 5
        </span>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Напишіть ваші враження від доставки та гарячої їжі..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          onClick={(e) => e.stopPropagation()}
          className="flex-1 text-xs px-3 py-1.5 border border-gray-350 dark:border-gray-600 bg-white dark:bg-gray-755 text-gray-900 dark:text-white rounded-lg focus:ring-1 focus:ring-[#DB0007] focus:outline-none transition-colors"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSubmit(rating, comment);
          }}
          className="bg-[#DB0007] hover:bg-red-800 text-white font-black text-xs px-4 py-1.5 rounded-lg transition-colors cursor-pointer shadow-sm"
        >
          Надіслати
        </button>
      </div>
    </div>
  );
}

export function Profile({ orders, userProfile, onUpdateProfile, onUpdateOrderStatus, bonusPoints = 0 }: ProfileProps) {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(() => {
    const active = orders.find(o => o.status !== 'Доставлено');
    return active ? active.id : null;
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<UserProfile>(userProfile);
  const [ratedOrders, setRatedOrders] = useState<Record<string, { rating: number, comment: string }>>({
    'ORD-001': { rating: 5, comment: 'Неймовірний фірмовий Біг Мак! Приїхав дуже гарячим та вчасно.' }
  });

  const toggleOrder = (id: string) => {
    setExpandedOrder(expandedOrder === id ? null : id);
  };

  const handleSaveProfile = () => {
    onUpdateProfile(editForm);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 transition-colors duration-200">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 transition-colors">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0 transition-colors">
          <User className="w-12 h-12 text-gray-400 dark:text-gray-500" />
        </div>
        <div className="flex-1 w-full">
          {isEditing ? (
            <div className="space-y-4 w-full max-w-md mx-auto sm:mx-0">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors">Ім'я</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors">Телефон</label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors">Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                />
              </div>
              <div className="flex space-x-3 pt-2 justify-center sm:justify-start">
                <button
                  onClick={handleSaveProfile}
                  className="bg-[#DB0007] hover:bg-red-800 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                >
                  <Save className="w-4 h-4 mr-2" /> Зберегти
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditForm(userProfile);
                  }}
                  className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                >
                  <X className="w-4 h-4 mr-2" /> Скасувати
                </button>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">{userProfile.name}</h1>
              <p className="text-gray-500 dark:text-gray-400 mb-4 transition-colors">{userProfile.phone} • {userProfile.email}</p>
              <button 
                onClick={() => setIsEditing(true)}
                className="text-[#DB0007] dark:text-[#FFC72C] font-medium hover:underline text-sm transition-colors"
              >
                Редагувати профіль
              </button>
            </>
          )}
        </div>
      </div>

      {/* Achievements Card Grid */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sm:p-8 mb-8 transition-colors">
        <h2 className="text-xl font-extrabold text-gray-900 dark:text-white mb-1 tracking-tight flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <span>Досягнення та значки клієнта</span>
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold mb-6">
          Будьте активними в додатку McDonald's, збирайте ексклюзивні значки та розблоковуйте цінні бали лояльності!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ACHIEVEMENTS.map((ach) => {
            // Check if unlocked
            let isUnlocked = false;
            if (ach.id === 'ach1') isUnlocked = orders.length > 0;
            if (ach.id === 'ach2') isUnlocked = orders.some(o => o.items.some(i => i.name.includes('Кастом') || i.name.includes('Бургер від') || i.name.includes('кастом') || i.id.includes('custom')));
            if (ach.id === 'ach3') isUnlocked = (bonusPoints || 0) >= 500;
            if (ach.id === 'ach4') isUnlocked = (bonusPoints || 0) !== 250; 
            if (ach.id === 'ach5') isUnlocked = Object.keys(ratedOrders).length > 0;

            // Set icon
            let IconComponent = Award;
            if (ach.iconType === 'order') IconComponent = Package;
            if (ach.iconType === 'builder') IconComponent = Hammer;
            if (ach.iconType === 'points') IconComponent = Coins;
            if (ach.iconType === 'game') IconComponent = Gamepad2;
            if (ach.iconType === 'stars') IconComponent = Star;

            return (
              <div 
                key={ach.id}
                className={`p-4 rounded-xl border flex flex-col justify-between items-center text-center transition-all duration-300 ${
                  isUnlocked 
                    ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-500/5 dark:bg-emerald-950/10' 
                    : 'border-gray-200 dark:border-gray-750 bg-gray-50/50 dark:bg-gray-900/10 opacity-70'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 relative transition-all ${
                  isUnlocked 
                    ? 'bg-emerald-500 text-white shadow-md' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                }`}>
                  <IconComponent className="w-6 h-6" />
                  {isUnlocked && (
                    <span className="absolute -top-1 -right-1 bg-[#FFC72C] text-gray-900 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-800">
                      ✓
                    </span>
                  )}
                </div>

                <div className="flex-grow flex flex-col justify-center">
                  <h4 className="text-xs font-bold text-gray-900 dark:text-white leading-tight mb-1">
                    {ach.titleUa}
                  </h4>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-normal mb-3">
                    {ach.descUa}
                  </p>
                </div>

                <div className="w-full mt-auto">
                  <span className={`block text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md transition-colors ${
                    isUnlocked 
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' 
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                  }`}>
                    {isUnlocked ? `+${ach.pointsReward} БОНУСІВ` : ach.conditionDescriptionUa}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center transition-colors">
        <Package className="w-6 h-6 mr-2 text-[#DB0007] dark:text-[#FFC72C] transition-colors" />
        Мої замовлення
      </h2>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 transition-colors">
            <Package className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3 transition-colors" />
            <p className="text-gray-500 dark:text-gray-400 transition-colors">У вас ще немає замовлень</p>
          </div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
              <div 
                className="p-4 sm:p-6 cursor-pointer flex flex-wrap sm:flex-nowrap justify-between items-center gap-4"
                onClick={() => toggleOrder(order.id)}
              >
              <div className="flex-1 min-w-[200px]">
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-bold text-gray-900 dark:text-white transition-colors">Замовлення {order.id}</span>
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full transition-colors ${getStatusBadgeStyles(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 transition-colors">
                  {new Date(order.date).toLocaleDateString('uk-UA', { 
                    year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                  })}
                </div>
              </div>
              <div className="text-right flex-shrink-0 w-full sm:w-auto flex justify-between sm:block">
                <span className="block text-gray-500 dark:text-gray-400 text-sm mb-1 sm:hidden transition-colors">Сума:</span>
                <span className="text-xl font-bold text-[#DB0007] dark:text-[#FFC72C] mr-4 sm:mr-0 transition-colors">{order.total} ₴</span>
              </div>
              <div className="hidden sm:block text-gray-400 dark:text-gray-500 transition-colors">
                {expandedOrder === order.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </div>
            </div>
            
            {expandedOrder === order.id && (
              <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-0 border-t border-gray-100 dark:border-gray-700 mt-4 transition-colors">
                
                {/* Visual Tracker Stepper Card */}
                {order.deliveryDetails && (() => {
                  const isDelivery = order.deliveryDetails.type === 'delivery';
                  const rawSteps: { key: Order['status']; label: string; icon: any }[] = isDelivery ? [
                    { key: 'Очікується', label: 'Прийнято', icon: Clock },
                    { key: 'Готується', label: 'Готується', icon: ChefHat },
                    { key: 'В дорозі', label: 'В дорозі', icon: Truck },
                    { key: 'Доставлено', label: 'Доставлено', icon: CheckCircle2 }
                  ] : [
                    { key: 'Очікується', label: 'Прийнято', icon: Clock },
                    { key: 'Готується', label: 'Готується', icon: ChefHat },
                    { key: 'Готове до видачі', label: 'Готове', icon: Store },
                    { key: 'Доставлено', label: 'Отримано', icon: CheckCircle2 }
                  ];

                  const timeInfo = getDeliveryTimeInfo(order);

                  return (
                    <div className="bg-gray-50/50 dark:bg-gray-900/30 border border-gray-105 dark:border-gray-800 rounded-xl p-5 mt-4 mb-4 transition-colors">
                      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                        <div>
                          <span className="block text-xs uppercase font-bold tracking-wider text-gray-450 dark:text-gray-500">Поточний етап</span>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-lg sm:text-xl font-extrabold text-[#DB0007] dark:text-[#FFC72C] transition-colors">{order.status}</span>
                            {order.status !== 'Доставлено' && (
                              <span className="w-2.5 h-2.5 rounded-full bg-[#118A31] animate-pulse" />
                            )}
                          </div>
                        </div>
                        
                        <div className="text-left sm:text-right">
                          <span className="block text-xs uppercase font-bold tracking-wider text-gray-450 dark:text-gray-500">
                            {order.status === 'Доставлено' ? 'Статус замовлення' : 'Орієнтовний час'}
                          </span>
                          <div className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white transition-colors">
                            {order.status === 'Доставлено' ? 'Виконано' : `~ ${timeInfo.timeString}`}
                          </div>
                          {order.status !== 'Доставлено' && (
                            <span className="text-xs text-gray-500 dark:text-gray-400">Орієнтовно о {timeInfo.etaFormatted}</span>
                          )}
                        </div>
                      </div>

                      {/* Progress steps animation */}
                      <div className="relative flex items-center justify-between my-8 px-2 select-none">
                        {/* Gray connecting line */}
                        <div className="absolute left-6 right-6 top-1/2 h-1 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 z-0" />
                        
                        {/* Active green connecting line */}
                        <div 
                          className="absolute left-6 top-1/2 h-1 bg-[#118A31] -translate-y-1/2 z-0 transition-all duration-500"
                          style={{ 
                            width: `${
                              timeInfo.activeStep === 0 ? '0%' : 
                              timeInfo.activeStep === 1 ? '50%' : 
                              timeInfo.activeStep === 2 ? '100%' : '100%'
                            }` 
                          }}
                        />

                        {rawSteps.map((step, idx) => {
                          const StepIcon = step.icon;
                          const isCompleted = idx < timeInfo.activeStep;
                          const isActive = idx === timeInfo.activeStep;

                          return (
                            <div key={idx} className="flex flex-col items-center relative z-10">
                              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                                isActive 
                                  ? 'bg-[#DB0007] border-[#DB0007] text-white shadow-md scale-110 ring-4 ring-red-100 dark:ring-red-900/30' 
                                  : isCompleted 
                                    ? 'bg-[#118A31] border-[#118A31] text-white' 
                                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500'
                              }`}>
                                <StepIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                              </div>
                              <span className={`text-[10px] sm:text-xs font-bold mt-2 text-center transition-colors ${
                                isActive 
                                  ? 'text-[#DB0007] dark:text-[#FFC72C]' 
                                  : isCompleted 
                                    ? 'text-[#118A31]' 
                                    : 'text-gray-400 dark:text-gray-500'
                              }`}>
                                {step.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Dynamic description of current state */}
                      <div className="p-3 bg-red-50/20 dark:bg-gray-800/10 rounded-lg text-xs sm:text-sm text-gray-600 dark:text-gray-400 text-center border border-dashed border-red-100/50 dark:border-gray-800">
                        {timeInfo.statusDesc}
                      </div>

                      {/* Live simulation controls for testing! */}
                      {onUpdateOrderStatus && (
                        <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 flex items-center">
                              <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse mr-1.5" />
                              Тестове керування статусом:
                            </span>
                            
                            <div className="flex flex-wrap gap-1">
                              {rawSteps.map((step, idx) => (
                                <button
                                  key={idx}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onUpdateOrderStatus(order.id, step.key);
                                  }}
                                  className={`text-[10px] px-2.5 py-1 rounded font-bold transition-all ${
                                    order.status === step.key
                                      ? 'bg-[#DB0007] text-white shadow-sm'
                                      : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-600'
                                  }`}
                                >
                                  {step.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {order.deliveryDetails && (
                  <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900/40 rounded-xl border border-gray-100 dark:border-gray-800 text-sm space-y-2 mb-4">
                    <h5 className="font-bold text-gray-900 dark:text-white transition-colors flex items-center">
                      {order.deliveryDetails.type === 'delivery' ? (
                        <>
                          <Truck className="w-4 h-4 mr-1.5 text-[#DB0007]" /> 
                          Інформація про доставку
                        </>
                      ) : (
                        <>
                          <Store className="w-4 h-4 mr-1.5 text-[#DB0007]" /> 
                          Інформація про самовивіз
                        </>
                      )}
                    </h5>
                    {order.deliveryDetails.type === 'delivery' ? (
                      <div className="text-gray-600 dark:text-gray-300 space-y-1">
                        <p><strong>Адреса:</strong> {order.deliveryDetails.city}, {order.deliveryDetails.street}, буд. {order.deliveryDetails.building}{order.deliveryDetails.apartment ? `, кв. ${order.deliveryDetails.apartment}` : ''}</p>
                        {(order.deliveryDetails.entrance || order.deliveryDetails.floor || order.deliveryDetails.intercom) && (
                          <p className="text-xs text-gray-400 dark:text-gray-500">
                            {order.deliveryDetails.entrance && `Під'їзд: ${order.deliveryDetails.entrance}`}
                            {order.deliveryDetails.floor && ` • Поверх: ${order.deliveryDetails.floor}`}
                            {order.deliveryDetails.intercom && ` • Домофон: ${order.deliveryDetails.intercom}`}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="text-gray-600 dark:text-gray-300 space-y-1">
                        <p><strong>Ресторан:</strong> {order.deliveryDetails.restaurantName}</p>
                      </div>
                    )}
                    <div className="text-gray-600 dark:text-gray-300 pt-1.5 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <p><strong>Отримувач:</strong> {order.deliveryDetails.recipientName} ({order.deliveryDetails.recipientPhone})</p>
                      {order.deliveryDetails.notes && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 italic"><strong>Коментар:</strong> "{order.deliveryDetails.notes}"</p>
                      )}
                    </div>
                  </div>
                )}

                <h4 className="font-medium text-gray-900 dark:text-white mt-4 mb-3 transition-colors">Деталі замовлення:</h4>
                <ul className="space-y-3">
                  {order.items.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded object-cover bg-gray-50 dark:bg-gray-900" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white transition-colors">{item.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 transition-colors">{item.quantity} шт. x {item.price} ₴</p>
                        </div>
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white transition-colors">{item.price * item.quantity} ₴</span>
                    </li>
                  ))}
                </ul>

                {/* Star Rating Review Panel */}
                {order.status === 'Доставлено' && (
                  <div className="mt-5 p-4 bg-amber-500/5 dark:bg-amber-950/15 border border-amber-200/40 dark:border-amber-900/40 rounded-xl">
                    <h5 className="font-bold text-gray-900 dark:text-white text-xs mb-2 flex items-center gap-1.5 transition-colors">
                      <Star className="w-3.5 h-3.5 text-[#FFC72C] fill-[#FFC72C]" />
                      <span>Оцінка та коментар замовлення</span>
                    </h5>

                    {ratedOrders[order.id] ? (
                      <div className="space-y-1">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star 
                              key={star} 
                              className={`w-3.5 h-3.5 ${
                                star <= ratedOrders[order.id].rating 
                                  ? 'text-[#FFC72C] fill-[#FFC72C]' 
                                  : 'text-gray-300 dark:text-gray-600'
                              }`} 
                            />
                          ))}
                        </div>
                        <p className="text-[11px] text-gray-600 dark:text-gray-400 italic">
                          "{ratedOrders[order.id].comment || 'Без коментаря. Смачного!'}"
                        </p>
                      </div>
                    ) : (
                      <OrderReviewForm 
                        orderId={order.id} 
                        onSubmit={(rating, comment) => {
                          setRatedOrders(prev => ({
                            ...prev,
                            [order.id]: { rating, comment }
                          }));
                        }}
                      />
                    )}
                  </div>
                )}

                <div className="mt-6 flex justify-end">
                  <button className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium py-2 px-4 rounded-lg text-sm transition-colors">
                    Повторити замовлення
                  </button>
                </div>
              </div>
            )}
          </div>
        ))
      )}
      </div>
    </div>
  );
}
