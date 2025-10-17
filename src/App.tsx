import { useState, useEffect } from 'react';
import { ShoppingCart, ChefHat } from 'lucide-react';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CustomizationModal from './components/CustomizationModal';
import Cart from './components/Cart';
import { Product, CustomizationOption, CartItem } from './types';
import { categories, products, customizationOptions } from './data/mockData';

import Bakery from './components/Bakery'; 

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOrderClick = () => {
    const productsSection = document.getElementById('products');
    productsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCustomize = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleAddToCart = (
    product: Product,
    selectedOptions: CustomizationOption[],
    quantity: number
  ) => {
    const newItem: CartItem = {
      product,
      customizations: selectedOptions,
      quantity
    };
    setCartItems([...cartItems, newItem]);
  };

  const handleRemoveItem = (index: number) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white">
      <nav className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-100'
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-xl transition-all duration-200 ${
              scrolled ? 'bg-amber-100' : 'bg-white/90 backdrop-blur-sm shadow'
            }`}>
              <ChefHat className="w-5 h-5 text-amber-600" strokeWidth={2} />
            </div>
            <h1 className="text-xl font-serif font-bold text-gray-900">Artisan Bakery</h1>
          </div>
          <button
            onClick={() => setIsCartOpen(true)}
            className={`group relative p-2 rounded-xl transition-all duration-200 ${
              scrolled
                ? 'hover:bg-gray-100'
                : 'bg-white/90 backdrop-blur-sm shadow hover:shadow-md'
            }`}
          >
            <ShoppingCart className="w-6 h-6 text-gray-900 transition-transform duration-300 group-hover:scale-110" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white text-xs font-bold min-w-6 h-6 px-1.5 rounded-full flex items-center justify-center shadow-lg animate-bounce-soft">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      <Hero onOrderClick={handleOrderClick} />
      <Bakery/>

      <ProductGrid
        products={products}
        categories={categories}
        onCustomize={handleCustomize}
      />

      <CustomizationModal
        product={selectedProduct}
        customizationOptions={customizationOptions}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <Cart
        items={cartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveItem}
      />

      <footer className="relative bg-[#b0dcd1] text-black py-16 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5OTk5OTkiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE0YzAtMS4xLS45LTItMi0yaC00Yy0xLjEgMC0yIC45LTIgMnY0YzAgMS4xLjkgMiAyIDJoNGMxLjEgMCAyLS45IDItMnYtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="inline-block p-4 bg-amber-600/10 backdrop-blur-sm rounded-2xl mb-6">
            <ChefHat className="w-12 h-12 text-amber-500 mx-auto" strokeWidth={1.5} />
          </div>
          <h2 className="text-4xl font-serif font-bold mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Artisan Bakery</h2>
          <p className="text-gray-400 mb-8 text-lg">Baking happiness since 2009</p>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-600 to-orange-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-sm text-gray-500">© 2025 Artisan Bakery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
