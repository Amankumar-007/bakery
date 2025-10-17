import { Plus, Sparkles, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onCustomize: (product: Product) => void;
  className?: string;
}

export default function ProductCard({ product, onCustomize, className = '' }: ProductCardProps) {
  return (
    <div className={`group relative flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-amber-100 ${className}`}>
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none" />
        
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Customizable Badge */}
        {product.is_customizable && (
          <div className="absolute top-3 right-3 z-20">
            <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-amber-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm border border-amber-100">
              <Sparkles className="w-3 h-3" />
              <span>Customizable</span>
            </div>
          </div>
        )}

        {/* Quick Add Button */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent z-20 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onCustomize(product);
            }}
            className="w-full flex items-center justify-center gap-2 bg-white text-gray-900 py-2.5 rounded-xl font-medium text-sm shadow-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            Customize
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 p-4">
        <div className="mb-3">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
              {product.name}
            </h3>
            {product.rating && (
              <div className="flex items-center gap-0.5 bg-amber-50 text-amber-700 text-xs px-1.5 py-0.5 rounded">
                <Star className="w-3 h-3 fill-current" />
                <span>{product.rating}</span>
              </div>
            )}
          </div>
          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-3">
            {product.description}
          </p>
        </div>

        <div className="mt-auto pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-500 mb-0.5">Starting at</div>
              <div className="text-xl font-bold text-amber-700">
                ₹{Math.round(product.base_price * 83.5).toLocaleString('en-IN')}
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onCustomize(product);
              }}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
