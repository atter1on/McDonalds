import { VOUCHERS } from '../data';
import { Ticket, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export function Vouchers() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200">
      <div className="flex items-center mb-8">
        <Ticket className="w-8 h-8 text-[#DB0007] dark:text-[#FFC72C] mr-3 transition-colors" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white transition-colors">Ваші Ваучери</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {VOUCHERS.map(voucher => (
          <div key={voucher.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col transition-colors">
            <div className="h-48 overflow-hidden relative">
              <img src={voucher.imageUrl} alt={voucher.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-[#DB0007] text-white px-3 py-1 rounded-full font-bold text-sm shadow">
                Дійсний до {voucher.validUntil}
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">{voucher.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow transition-colors">{voucher.description}</p>
              
              <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex items-center justify-between transition-colors">
                <span className="font-mono font-bold text-lg text-gray-800 dark:text-gray-200 tracking-wider w-full text-center mr-2 transition-colors">{voucher.code}</span>
                <button 
                  onClick={() => handleCopy(voucher.code)}
                  className="bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:text-[#DB0007] dark:hover:text-[#FFC72C] border border-gray-200 dark:border-gray-600 p-2 rounded-md transition-colors flex-shrink-0"
                  title="Скопіювати код"
                >
                  {copiedCode === voucher.code ? <Check className="w-5 h-5 text-green-500 dark:text-green-400" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
