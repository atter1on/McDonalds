import React, { useState } from 'react';
import { CreditCard, Lock, ArrowLeft, Truck, Store, MapPin, User, Phone, MessageSquare, Building, ChevronRight } from 'lucide-react';
import { CartItem, DeliveryDetails, UserProfile } from '../types';
import { RESTAURANTS } from '../data';

interface CheckoutProps {
  items: CartItem[];
  userProfile: UserProfile;
  onSuccess: (details: DeliveryDetails) => void;
  onCancel: () => void;
}

export function Checkout({ items, userProfile, onSuccess, onCancel }: CheckoutProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Delivery Details Form State
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [city, setCity] = useState('Київ');
  const [street, setStreet] = useState('');
  const [building, setBuilding] = useState('');
  const [apartment, setApartment] = useState('');
  const [entrance, setEntrance] = useState('');
  const [floor, setFloor] = useState('');
  const [intercom, setIntercom] = useState('');
  const [recipientName, setRecipientName] = useState(userProfile.name);
  const [recipientPhone, setRecipientPhone] = useState(userProfile.phone);
  const [notes, setNotes] = useState('');
  const [selectedRestaurantId, setSelectedRestaurantId] = useState(RESTAURANTS[0].id);

  // Payment Form State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // Validation
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!recipientName.trim()) errs.recipientName = "Ім'я обов'язкове";
    if (!recipientPhone.trim()) errs.recipientPhone = "Телефон обов'язковий";

    if (deliveryType === 'delivery') {
      if (!city.trim()) errs.city = "Місто обов'язкове";
      if (!street.trim()) errs.street = "Вулиця обов'язкова";
      if (!building.trim()) errs.building = "Будинок обов'язковий";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setStep(2);
    }
  };

  const selectedRestaurant = RESTAURANTS.find(r => r.id === selectedRestaurantId);

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const details: DeliveryDetails = {
      type: deliveryType,
      city: deliveryType === 'delivery' ? city : '',
      street: deliveryType === 'delivery' ? street : '',
      building: deliveryType === 'delivery' ? building : '',
      apartment: deliveryType === 'delivery' ? apartment : undefined,
      entrance: deliveryType === 'delivery' ? entrance : undefined,
      floor: deliveryType === 'delivery' ? floor : undefined,
      intercom: deliveryType === 'delivery' ? intercom : undefined,
      recipientName,
      recipientPhone,
      notes: notes.trim() !== '' ? notes : undefined,
      restaurantId: deliveryType === 'pickup' ? selectedRestaurantId : undefined,
      restaurantName: deliveryType === 'pickup' ? selectedRestaurant?.name : undefined,
    };

    // Simulate payment API call
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess(details);
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 transition-colors duration-200">
      <button 
        onClick={() => {
          if (step === 2) {
            setStep(1);
          } else {
            onCancel();
          }
        }}
        className="flex items-center text-gray-500 dark:text-gray-400 hover:text-[#DB0007] dark:hover:text-[#FFC72C] mb-6 transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> 
        {step === 2 ? 'Назад до інформації отримання' : 'Повернутися до кошика'}
      </button>

      {/* Progress Indicator */}
      <div className="mb-8 flex items-center justify-center space-x-4">
        <div className="flex items-center">
          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
            step === 1 ? 'bg-[#DB0007] text-white' : 'bg-green-600 text-white'
          }`}>
            1
          </span>
          <span className={`ml-2 text-sm font-medium ${step === 1 ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
            Отримання
          </span>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-400" />
        <div className="flex items-center">
          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
            step === 2 ? 'bg-[#DB0007] text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
          }`}>
            2
          </span>
          <span className={`ml-2 text-sm font-medium ${step === 2 ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
            Оплата
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
        
        {/* Step 1: Delivery Address & Metadata */}
        {step === 1 && (
          <form onSubmit={handleNextStep}>
            <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center transition-colors">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white transition-colors">Спосіб отримання</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 transition-colors">Оберіть зручний для вас варіант</p>
              </div>
              <div className="text-right">
                <span className="block text-sm text-gray-500 dark:text-gray-400 transition-colors">Разом</span>
                <span className="text-xl font-bold text-[#DB0007] dark:text-[#FFC72C] transition-colors">{total} ₴</span>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Delivery / Pickup Toggles */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setDeliveryType('delivery')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                    deliveryType === 'delivery' 
                      ? 'border-[#DB0007] bg-red-50/50 dark:bg-red-950/10 text-[#DB0007]' 
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <Truck className="w-8 h-8 mb-2" />
                  <span className="font-bold text-sm">Доставка кур'єром</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">Привеземо за 20-35 хв</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryType('pickup')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                    deliveryType === 'pickup' 
                      ? 'border-[#DB0007] bg-red-50/50 dark:bg-red-950/10 text-[#DB0007]' 
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <Store className="w-8 h-8 mb-2" />
                  <span className="font-bold text-sm">Самовивіз</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">Забрати в ресторані за 10 хв</span>
                </button>
              </div>

              {/* Address Fields for Delivery */}
              {deliveryType === 'delivery' ? (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white transition-colors border-b border-gray-100 dark:border-gray-700 pb-2">
                    Адреса доставки
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Місто</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                        className="block w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                      />
                      {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Вулиця</label>
                      <input
                        type="text"
                        placeholder="напр., вул. Хрещатик"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        required
                        className="block w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                      />
                      {errors.street && <p className="text-xs text-red-500 mt-1">{errors.street}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Будинок</label>
                      <input
                        type="text"
                        placeholder="19А"
                        value={building}
                        onChange={(e) => setBuilding(e.target.value)}
                        required
                        className="block w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                      />
                      {errors.building && <p className="text-xs text-red-500 mt-1">{errors.building}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Квартира</label>
                      <input
                        type="text"
                        placeholder="10"
                        value={apartment}
                        onChange={(e) => setApartment(e.target.value)}
                        className="block w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Під'їзд</label>
                      <input
                        type="text"
                        placeholder="2"
                        value={entrance}
                        onChange={(e) => setEntrance(e.target.value)}
                        className="block w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Поверх</label>
                      <input
                        type="text"
                        placeholder="4"
                        value={floor}
                        onChange={(e) => setFloor(e.target.value)}
                        className="block w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Домофон</label>
                      <input
                        type="text"
                        placeholder="44К"
                        value={intercom}
                        onChange={(e) => setIntercom(e.target.value)}
                        className="block w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Restaurant Selection for Pickup */
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white transition-colors border-b border-gray-100 dark:border-gray-700 pb-2">
                    Оберіть ресторан
                  </h3>

                  <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-2">
                    {RESTAURANTS.map((restaurant) => (
                      <label
                        key={restaurant.id}
                        className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                          selectedRestaurantId === restaurant.id
                            ? 'border-[#DB0007] bg-red-50/30 dark:bg-red-950/10 font-medium'
                            : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-center">
                          <input
                            type="radio"
                            name="restaurant"
                            checked={selectedRestaurantId === restaurant.id}
                            onChange={() => setSelectedRestaurantId(restaurant.id)}
                            className="text-[#DB0007] focus:ring-[#DB0007] h-4 w-4 mr-3"
                          />
                          <div className="text-left">
                            <span className="block text-sm font-bold text-gray-900 dark:text-white">{restaurant.name}</span>
                            <span className="block text-xs text-gray-500 dark:text-gray-400">{restaurant.address}</span>
                          </div>
                        </div>
                        <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full">
                          {restaurant.distance}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Recipient details */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white transition-colors border-b border-gray-100 dark:border-gray-700 pb-2">
                  Отримувач
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Ім'я
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        required
                        className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                      />
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    </div>
                    {errors.recipientName && <p className="text-xs text-red-500 mt-1">{errors.recipientName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Телефон
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        value={recipientPhone}
                        onChange={(e) => setRecipientPhone(e.target.value)}
                        required
                        placeholder="+38 (0XX) XXX XX XX"
                        className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors"
                      />
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    </div>
                    {errors.recipientPhone && <p className="text-xs text-red-500 mt-1">{errors.recipientPhone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Коментар до замовлення
                  </label>
                  <div className="relative">
                    <textarea
                      placeholder={deliveryType === 'delivery' ? 'напр., куди підійти кур\'єру, залишити біля дверей, не дзвонити тощо' : 'напр., коли саме підійдете, особливі побажання тощо'}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={2}
                      className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] outline-none transition-colors resize-none"
                    />
                    <MessageSquare className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#118A31] hover:bg-[#0e7529] text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors shadow-sm flex items-center justify-center mt-6"
              >
                Продовжити до оплати <ChevronRight className="w-5 h-5 ml-1" />
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Payment Component Form */}
        {step === 2 && (
          <form onSubmit={handleSubmitPayment}>
            <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center transition-colors">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white transition-colors">Оплата</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 transition-colors">Введіть дані вашої карти</p>
              </div>
              <div className="text-right">
                <span className="block text-sm text-gray-500 dark:text-gray-400 transition-colors">До сплати</span>
                <span className="text-2xl font-bold text-[#DB0007] dark:text-[#FFC72C] transition-colors">{total} ₴</span>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Delivery info preview summary so user knows where it's going */}
              <div className="bg-gray-50 dark:bg-gray-900/30 p-4 rounded-xl border border-gray-100 dark:border-gray-700 flex items-start justify-between">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Отримання замовлення
                  </span>
                  {deliveryType === 'delivery' ? (
                    <div className="mt-1 text-sm text-gray-800 dark:text-gray-200">
                      <p className="font-bold">Доставка кур'єром за адресою:</p>
                      <p className="mt-0.5">{city}, {street}, буд. {building}{apartment ? `, кв. ${apartment}` : ''}</p>
                      {floor || entrance || intercom ? (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          {entrance && `Під'їзд ${entrance}`} {floor && `• поверх ${floor}`} {intercom && `• домофон ${intercom}`}
                        </p>
                      ) : null}
                    </div>
                  ) : (
                    <div className="mt-1 text-sm text-gray-800 dark:text-gray-200">
                      <p className="font-bold">Самовивіз з ресторану:</p>
                      <p className="mt-0.5">{selectedRestaurant?.name} ({selectedRestaurant?.address})</p>
                    </div>
                  )}
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 flex items-center">
                    <User className="w-3 w-3 mr-1" /> {recipientName} • <Phone className="w-3 h-3 mx-1" /> {recipientPhone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs text-[#DB0007] dark:text-[#FFC72C] font-semibold hover:underline"
                >
                  Змінити
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors">Номер картки</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      maxLength={19}
                      placeholder="0000 0000 0000 0000"
                      required
                      value={cardNumber}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] shadow-sm transition-colors outline-none"
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '');
                        setCardNumber(val.replace(/(.{4})/g, '$1 ').trim());
                      }}
                    />
                    <CreditCard className="absolute left-3 top-3.5 h-5 w-5 text-gray-400 dark:text-gray-500 transition-colors" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors">Термін дії</label>
                    <input 
                      type="text" 
                      placeholder="ММ/РР"
                      maxLength={5}
                      required
                      value={cardExpiry}
                      className="block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] shadow-sm transition-colors outline-none"
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, '');
                        if (val.length >= 2) {
                            val = val.substring(0, 2) + '/' + val.substring(2, 4);
                        }
                        setCardExpiry(val);
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors">CVV</label>
                    <input 
                      type="password" 
                      placeholder="123"
                      maxLength={3}
                      required
                      value={cardCvv}
                      className="block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] shadow-sm transition-colors outline-none"
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors">Ім'я власника</label>
                  <input 
                    type="text" 
                    placeholder="LATIN LETTERS"
                    required
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    className="block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-[#DB0007] focus:border-[#DB0007] uppercase shadow-sm transition-colors outline-none placeholder-gray-400 dark:placeholder-gray-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[#118A31] hover:bg-[#0e7529] text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors shadow-sm flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed mt-4"
              >
                {isProcessing ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Обробка...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <Lock className="w-5 h-5 mr-2" /> Сплатити {total} ₴
                  </span>
                )}
              </button>
              
              <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-4 flex items-center justify-center transition-colors">
                <Lock className="w-3 h-3 mr-1" /> Ваші платежі надійно захищені
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
