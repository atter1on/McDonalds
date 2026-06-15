import { CartItem } from '../types';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

interface CartProps {
  items: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  onCheckout: () => void;
}

export function Cart({ items, updateQuantity, removeItem, onCheckout }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center transition-colors">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-full w-24 h-24 mx-auto flex items-center justify-center mb-6 transition-colors">
          <ShoppingBag className="w-12 h-12 text-gray-400 dark:text-gray-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">Ваш кошик порожній</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 transition-colors">Додайте щось смачненьке з нашого меню!</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 transition-colors">Ваше замовлення</h1>
      
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden mb-8 transition-colors">
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {items.map((item) => (
            <li key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center">
              <div className="flex items-center flex-1 mb-4 sm:mb-0">
                <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-50 dark:bg-gray-900" />
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white transition-colors">{item.name}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 transition-colors">{item.price} ₴</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between sm:justify-end sm:space-x-8">
                <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg transition-colors">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-l-lg transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-medium text-gray-900 dark:text-white transition-colors">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-r-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className="font-bold text-gray-900 dark:text-white w-16 text-right transition-colors">
                    {item.price * item.quantity} ₴
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                    title="Видалити"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        
        <div className="bg-gray-50 dark:bg-gray-900/50 p-6 border-t border-gray-100 dark:border-gray-700 transition-colors">
          <div className="flex justify-between items-center mb-6">
            <span className="text-lg text-gray-600 dark:text-gray-400 transition-colors">До сплати:</span>
            <span className="text-3xl font-bold text-gray-900 dark:text-white transition-colors">{total} ₴</span>
          </div>
          
          <button
            onClick={onCheckout}
            className="w-full bg-[#118A31] hover:bg-[#0e7529] text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors shadow-sm"
          >
            Оформити замовлення
          </button>
        </div>
      </div>
    </div>
  );
}
