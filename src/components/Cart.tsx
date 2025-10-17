import { ShoppingCart, X, Trash2, CreditCard, Package } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onRemoveItem: (index: number) => void;
}

export default function Cart({ items, isOpen, onClose, onRemoveItem }: CartProps) {
  const total = items.reduce((sum, item) => {
    const itemPrice = item.product.base_price +
      item.customizations.reduce((optSum, opt) => optSum + opt.price_modifier, 0);
    return sum + (itemPrice * item.quantity);
  }, 0);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in" onClick={onClose}></div>

      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-gradient-to-br from-white to-gray-50 shadow-2xl z-50 flex flex-col animate-fade-in-up border-l border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-white/80 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl">
              <ShoppingCart className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Your Cart</h2>
              {items.length > 0 && (
                <p className="text-sm text-gray-500">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="group p-2.5 hover:bg-gray-100 rounded-2xl transition-all duration-200 hover:scale-105"
          >
            <X className="w-6 h-6 text-gray-600 group-hover:text-gray-900 transition-colors" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="p-6 bg-gray-100 rounded-full mb-6">
                <Package className="w-16 h-16 text-gray-400" />
              </div>
              <p className="text-xl font-semibold text-gray-700 mb-2">Your cart is empty</p>
              <p className="text-sm text-gray-500">Add some delicious treats to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => {
                const itemPrice = item.product.base_price +
                  item.customizations.reduce((sum, opt) => sum + opt.price_modifier, 0);

                return (
                  <div key={index} className="group bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-amber-200">
                    <div className="flex gap-4">
                      <div className="relative">
                        <img
                          src={item.product.image_url}
                          alt={item.product.name}
                          className="w-24 h-24 object-cover rounded-xl ring-2 ring-gray-100 group-hover:ring-amber-200 transition-all duration-300"
                        />
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-lg">
                          {item.quantity}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-bold text-gray-900 text-lg leading-tight">{item.product.name}</h3>
                          <button
                            onClick={() => onRemoveItem(index)}
                            className="group/btn p-2 hover:bg-red-50 rounded-xl transition-all duration-200 hover:scale-105 ml-2"
                          >
                            <Trash2 className="w-4 h-4 text-gray-400 group-hover/btn:text-red-500 transition-colors" />
                          </button>
                        </div>

                        {item.customizations.length > 0 && (
                          <div className="text-sm text-gray-600 mb-3 space-y-1">
                            {item.customizations.map((opt, i) => (
                              <div key={i} className="flex items-center gap-1">
                                <span className="w-1 h-1 bg-amber-500 rounded-full"></span>
                                <span>
                                  {opt.option_name}
                                  {opt.price_modifier > 0 && (
                                    <span className="text-amber-600 font-semibold ml-1">
                                      +${opt.price_modifier.toFixed(2)}
                                    </span>
                                  )}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                          <span className="text-xs text-gray-500 font-medium">
                            {item.quantity} × ${itemPrice.toFixed(2)}
                          </span>
                          <span className="font-bold text-xl bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                            ${(itemPrice * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-200 p-6 bg-white/90 backdrop-blur-lg">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-4 mb-4 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Subtotal</span>
                <span className="text-sm font-semibold text-gray-900">${total.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-300">
                <span className="text-sm text-gray-600">Delivery</span>
                <span className="text-sm font-semibold text-green-600">Free</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            <button className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-amber-500/25 hover:shadow-2xl hover:shadow-amber-500/40 transition-all duration-300 hover:scale-105 hover:-translate-y-1">
              <CreditCard className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
