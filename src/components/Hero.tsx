export function Hero() {
  return (
    <div className="relative bg-[#DB0007] text-white">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=2000"
          alt="McDonalds"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#DB0007] to-transparent mix-blend-multiply" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            McDonald's
          </h1>
          <p className="text-xl sm:text-2xl font-medium mb-8 text-white/90">
            Замовляй улюблені страви онлайн. Швидко, зручно, смачно.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              className="bg-[#FFC72C] hover:bg-[#ffb700] text-gray-900 font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg"
              onClick={() => document.getElementById('menu-trigger')?.click()}
            >
              Замовити зараз
            </button>
            <button 
              className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold px-8 py-4 rounded-xl text-lg transition-colors backdrop-blur-sm flex items-center justify-center"
              onClick={() => document.getElementById('locator-trigger')?.click()}
            >
              Знайти ресторан
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
