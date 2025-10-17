import { ChefHat, Sparkles, ArrowDown } from 'lucide-react';

interface HeroProps {
  onOrderClick: () => void;
}

export default function Hero({ onOrderClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-stone-50">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-amber-100/10 to-orange-100/10 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto py-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/10 to-orange-500/10 backdrop-blur-sm rounded-full border border-amber-200/50 mb-8">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span className="text-sm font-medium text-amber-900">Handcrafted with Love Since 2009</span>
        </div>

        <div className="mb-8 relative">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-24 bg-gradient-to-br from-amber-400/20 to-orange-400/20 rounded-full blur-2xl"></div>
          <ChefHat className="w-20 h-20 text-amber-600 mx-auto relative z-10 drop-shadow-lg animate-bounce-slow" strokeWidth={1.5} />
        </div>

        <h1 className="text-6xl md:text-8xl font-serif font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent mb-6 leading-tight tracking-tight">
          Artisan Bakery
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
          Experience the art of baking with our fresh pastries, cakes, and breads crafted daily
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <button
            onClick={onOrderClick}
            className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl font-semibold text-lg shadow hover:shadow-md transition-shadow"
          >
            <span className="flex items-center gap-2">
              Order Now
              <ArrowDown className="w-4 h-4" />
            </span>
          </button>

          <button
            onClick={onOrderClick}
            className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-900 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-amber-200 shadow hover:shadow-md transition-all"
          >
            View Menu
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
          <div className="p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100 shadow">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-amber-600 to-orange-600 bg-clip-text text-transparent mb-2">15+</div>
            <div className="text-xs md:text-sm text-gray-600 font-medium">Years of Excellence</div>
          </div>
          <div className="p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100 shadow">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-amber-600 to-orange-600 bg-clip-text text-transparent mb-2">50+</div>
            <div className="text-xs md:text-sm text-gray-600 font-medium">Artisan Products</div>
          </div>
          <div className="p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100 shadow">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-amber-600 to-orange-600 bg-clip-text text-transparent mb-2">100%</div>
            <div className="text-xs md:text-sm text-gray-600 font-medium">Fresh Daily</div>
          </div>
        </div>
      </div>
    </section>
  );
}
