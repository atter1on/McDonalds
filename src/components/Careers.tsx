import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, MapPin, DollarSign, Clock, CheckCircle, ChevronDown, Send, FileText, Sparkles, X, ChevronRight } from 'lucide-react';
import { VACANCIES, RESTAURANTS, Vacancy } from '../data';

interface CareersProps {
  language: 'ua' | 'en';
}

export function Careers({ language }: CareersProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'crew' | 'courier' | 'manager'>('all');
  const [activeApplyVacancy, setActiveApplyVacancy] = useState<Vacancy | null>(null);
  const [showAppliedSuccess, setShowAppliedSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    restaurant: RESTAURANTS[0].id,
    schedule: 'flexible',
    motivation: '',
    isChecked: false
  });

  const filteredVacancies = VACANCIES.filter((vaca) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'crew') return vaca.id === 'vaca1';
    if (selectedCategory === 'courier') return vaca.id === 'vaca2';
    if (selectedCategory === 'manager') return vaca.id === 'vaca3';
    return true;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, isChecked: e.target.checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.isChecked) return;

    setShowAppliedSuccess(true);
    setActiveApplyVacancy(null);

    // Reset Form
    setFormData({
      name: '',
      phone: '',
      email: '',
      restaurant: RESTAURANTS[0].id,
      schedule: 'flexible',
      motivation: '',
      isChecked: false
    });

    setTimeout(() => {
      setShowAppliedSuccess(false);
    }, 4500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200">
      
      {/* Hero Banner Area */}
      <div className="relative rounded-3xl overflow-hidden mb-10 bg-gradient-to-r from-yellow-500 via-amber-500 to-[#DB0007] text-white p-8 md:p-12 shadow-md">
        <div className="absolute -left-12 -top-12 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-black/10 blur-3xl animate-pulse" />
        
        <div className="max-w-2xl relative z-10">
          <span className="text-white text-xs font-extrabold uppercase tracking-widest bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-3">
            <Briefcase className="w-4 h-4" />
            {language === 'ua' ? 'Кар\'єра в McDonald\'s' : 'Careers at McDonald\'s'}
          </span>
          <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tight leading-none text-white">
            {language === 'ua' ? 'Розпочни успішну історію разом з нами!' : 'Step into leader mode. Join McD Family!'}
          </h1>
          <p className="text-sm md:text-base text-red-50 font-medium leading-relaxed">
            {language === 'ua' 
              ? 'Ми пропонуємо стабільну офіційну оплату праці, гнучкий помісячний графік роботи, медичну страховку, безкоштовне харчування та шалену дружню команду. Обирайте вакансію та заповнюйте анкету за 1 хвилину!' 
              : 'Grab competitive guaranteed salaries, fully flexible schedules to combine with your university, premium insurance coverage, and free delicious meals. Apply online in under 60 seconds!'}
          </p>
        </div>
      </div>

      {/* Applications Submitted success bubble popup */}
      <AnimatePresence>
        {showAppliedSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="mb-8 p-6 bg-emerald-500 text-white rounded-3xl shadow-xl flex flex-col md:flex-row items-center gap-4 text-center md:text-left border-4 border-emerald-100 dark:border-emerald-900/30"
          >
            <CheckCircle className="w-12 h-12 text-white flex-shrink-0 animate-bounce" />
            <div>
              <h3 className="text-lg font-black">{language === 'ua' ? 'Резюме успішно надіслано!' : 'Application Sent successfully!'}</h3>
              <p className="text-xs text-emerald-50 font-semibold mt-0.5">
                {language === 'ua' 
                  ? 'Дякуємо за ваш відгук! Наші менеджери з персоналу переглянуть анкету та зв\'яжуться з вами у Viber чи телефоном упродовж 24 годин.' 
                  : 'Thanks for choosing us. Our HR recruitment managers will inspect your profile and schedule an interview in Viber/Telegram within 24 hours.'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tabs Filter Controls */}
      <div className="flex flex-wrap gap-2 mb-8 bg-gray-50 dark:bg-gray-950 p-2 rounded-2xl border border-gray-150 dark:border-gray-805">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all cursor-pointer ${
            selectedCategory === 'all' 
              ? 'bg-[#DB0007] text-white shadow-sm' 
              : 'text-gray-650 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900'
          }`}
        >
          {language === 'ua' ? 'Всі Вакансії' : 'All Roles'}
        </button>
        <button
          onClick={() => setSelectedCategory('crew')}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all cursor-pointer ${
            selectedCategory === 'crew' 
              ? 'bg-[#DB0007] text-white shadow-sm' 
              : 'text-gray-650 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900'
          }`}
        >
          {language === 'ua' ? 'Члени Бригади' : 'Crew Handlers'}
        </button>
        <button
          onClick={() => setSelectedCategory('courier')}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all cursor-pointer ${
            selectedCategory === 'courier' 
              ? 'bg-[#DB0007] text-white shadow-sm' 
              : 'text-gray-650 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900'
          }`}
        >
          {language === 'ua' ? 'Кур\'єри' : 'Couriers'}
        </button>
        <button
          onClick={() => setSelectedCategory('manager')}
          className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all cursor-pointer ${
            selectedCategory === 'manager' 
              ? 'bg-[#DB0007] text-white shadow-sm' 
              : 'text-gray-650 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900'
          }`}
        >
          {language === 'ua' ? 'Керівництво / Менеджери' : 'Leaders / Trainees'}
        </button>
      </div>

      {/* Vacancy Card Listings */}
      <div className="space-y-6">
        {filteredVacancies.map((vaca) => {
          const title = language === 'ua' ? vaca.titleUa : vaca.titleEn;
          const type = language === 'ua' ? vaca.typeUa : vaca.typeEn;
          const loc = language === 'ua' ? vaca.locationUa : vaca.locationEn;
          const desc = language === 'ua' ? vaca.descriptionUa : vaca.descriptionEn;
          const reqs = language === 'ua' ? vaca.requirementsUa : vaca.requirementsEn;

          return (
            <div 
              key={vaca.id} 
              className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-150 dark:border-gray-800 p-6 md:p-8 shadow-sm flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6 transition-all hover:border-amber-400 theme-transition"
            >
              
              {/* Info Block */}
              <div className="flex-grow space-y-4 max-w-3xl">
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-gray-950 dark:text-white leading-tight">
                    {title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-extrabold text-gray-500 mt-2 font-mono uppercase tracking-wide">
                    <span className="flex items-center gap-1 text-[#DB0007] dark:text-[#FFC72C]">
                      <DollarSign className="w-4 h-4" />
                      {vaca.salary}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {type}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {loc}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 font-semibold leading-relaxed">
                  {desc}
                </p>

                {/* Requirements list */}
                <div>
                  <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-2">
                    {language === 'ua' ? 'Наші очікування від кандидата:' : 'Candidate Requirements:'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
                    {reqs.map((req, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2.5">
                        <span className="text-[#DB0007] dark:text-[#FFC72C] text-sm leading-none mt-0.5">✓</span>
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action Button Block */}
              <div className="lg:border-l lg:border-gray-100 dark:lg:border-gray-800 lg:pl-8 lg:w-60 flex-shrink-0 flex items-center justify-center lg:items-start lg:justify-start">
                <button
                  onClick={() => setActiveApplyVacancy(vaca)}
                  className="w-full py-4 text-center bg-[#DB0007] hover:bg-[#b00005] text-white text-xs uppercase tracking-wider font-black rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 shadow hover:shadow-md"
                >
                  <span>{language === 'ua' ? 'Надіслати Анкету' : 'Quick Application'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Interactive Form Modal Overlay background */}
      <AnimatePresence>
        {activeApplyVacancy && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-150 dark:border-gray-800 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative border-t-8 border-t-[#DB0007]"
            >
              <button 
                onClick={() => setActiveApplyVacancy(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 dark:hover:text-white p-2"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2 leading-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FFC72C] animate-spin delay-1000" />
                {language === 'ua' ? 'Заявка на працевлаштування' : 'Candidate Application'}
              </h3>
              <p className="text-xs text-gray-500 font-semibold mb-6">
                {language === 'ua' ? 'Посада:' : 'Targeting Position:'} <span className="text-[#DB0007] font-black">{language === 'ua' ? activeApplyVacancy.titleUa : activeApplyVacancy.titleEn}</span>
              </p>

              {/* Recruitment application form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Canditate name */}
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">
                    {language === 'ua' ? 'Прізвище, Ім\'я кандидата *' : 'Your First & Last Name *'}
                  </label>
                  <input 
                    required
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={language === 'ua' ? 'Марченко Олексій' : 'John Doe'}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold text-sm focus:ring-2 focus:ring-[#FFC72C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Canditate phone */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">
                      {language === 'ua' ? 'Номер мобільного *' : 'Phone Number *'}
                    </label>
                    <input 
                      required
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+38 (067) 123 45 67"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold text-sm focus:ring-2 focus:ring-[#FFC72C] focus:outline-none"
                    />
                  </div>

                  {/* Canditate email */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">
                      {language === 'ua' ? 'Електронна пошта *' : 'Email Address *'}
                    </label>
                    <input 
                      required
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="alex@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold text-sm focus:ring-2 focus:ring-[#FFC72C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Town / closest store selection */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">
                      {language === 'ua' ? 'Бажаний Ресторан' : 'Work Location'}
                    </label>
                    <select
                      name="restaurant"
                      value={formData.restaurant}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold text-sm focus:ring-2 focus:ring-[#FFC72C] focus:outline-none"
                    >
                      {RESTAURANTS.map(r => (
                        <option key={r.id} value={r.id}>{r.name} - {r.address}</option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred shift schedule */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">
                      {language === 'ua' ? 'Графік зміни' : 'Shift Schedule'}
                    </label>
                    <select
                      name="schedule"
                      value={formData.schedule}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold text-sm focus:ring-2 focus:ring-[#FFC72C] focus:outline-none"
                    >
                      <option value="flexible">{language === 'ua' ? 'Повністю Гнучкий' : 'Fully Flexible'}</option>
                      <option value="morning">{language === 'ua' ? 'Ранок (06:00 - 14:00)' : 'Mornings (06:00 - 14:00)'}</option>
                      <option value="evening">{language === 'ua' ? 'Вечір (14:00 - 22:00)' : 'Evenings (14:00 - 22:00)'}</option>
                      <option value="night">{language === 'ua' ? 'Нічні підготовки (22:00 - 06:00)' : 'Night prep (22:00 - 06:00)'}</option>
                    </select>
                  </div>
                </div>

                {/* Motivation letter text area */}
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">
                    {language === 'ua' ? 'Розкажіть трохи про себе та мотивацію (необов\'язково)' : 'Short motivation/experience letter (optional)'}
                  </label>
                  <textarea 
                    name="motivation"
                    value={formData.motivation}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder={language === 'ua' ? 'Чому хочете працювати в МакДональдз?' : 'I want to build my soft skills and grow in management...'}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold text-sm focus:ring-2 focus:ring-[#FFC72C] focus:outline-none resize-none"
                  />
                </div>

                {/* File input mockup decoration */}
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">
                    {language === 'ua' ? 'Завантажити резюме (CV / PDF / DOCX)' : 'Attach Resume/CV (PDF/DOCX)'}
                  </label>
                  <div className="border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer bg-gray-50 hover:bg-gray-100 dark:bg-gray-950/20">
                    <FileText className="w-8 h-8 text-gray-400 mb-1.5" />
                    <span className="text-xs font-black text-[#DB0007] dark:text-[#FFC72C]">{language === 'ua' ? 'Оберіть файл на пристрої' : 'Upload document'}</span>
                    <span className="text-[10px] text-gray-400 mt-1 font-semibold">{language === 'ua' ? 'Максимальний розмір: 10 MB' : 'Max size limit: 10 MB'}</span>
                  </div>
                </div>

                {/* Terms and consent */}
                <div className="flex items-start gap-2.5 pt-2">
                  <input 
                    required
                    type="checkbox" 
                    id="consentCheck"
                    name="isChecked"
                    checked={formData.isChecked}
                    onChange={handleCheckboxChange}
                    className="mt-0.5 rounded border-gray-300 dark:border-gray-700 text-[#DB0007] focus:ring-[#FFC72C]" 
                  />
                  <label htmlFor="consentCheck" className="text-[10px] text-gray-550 dark:text-gray-400 leading-snug font-semibold select-none">
                    {language === 'ua' 
                      ? 'Я даю згоду на обробку моїх персональних даних для підбору персоналу та підтверджую, що мені виповнилось 18 років.' 
                      : 'I consent to the collection & storage of my profile details for hiring processes and confirm I am over 18 years old.'}
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={!formData.isChecked}
                  className={`w-full py-3.5 mt-2 rounded-2xl text-xs uppercase tracking-widest font-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow ${
                    formData.isChecked 
                      ? 'bg-[#DB0007] hover:bg-[#b00005] text-white hover:shadow-md' 
                      : 'bg-gray-100 dark:bg-gray-850 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>{language === 'ua' ? 'Подати Заявку' : 'Submit Application Form'}</span>
                </button>

              </form>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
