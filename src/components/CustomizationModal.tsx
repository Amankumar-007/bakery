import { useState, useEffect } from 'react';
import { X, ShoppingCart, Check, Minus, Plus } from 'lucide-react';
import { Product, CustomizationOption } from '../types';

interface CustomizationModalProps {
  product: Product | null;
  customizationOptions: CustomizationOption[];
  onClose: () => void;
  onAddToCart: (product: Product, selectedOptions: CustomizationOption[], quantity: number) => void;
}

export default function CustomizationModal({
  product,
  customizationOptions,
  onClose,
  onAddToCart
}: CustomizationModalProps) {
  const [selectedOptions, setSelectedOptions] = useState<CustomizationOption[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedOptions([]);
    setQuantity(1);
  }, [product]);

  if (!product) return null;

  const productOptions = customizationOptions.filter(opt => opt.product_id === product.id);
  const optionTypes = [...new Set(productOptions.map(opt => opt.option_type))];

  const totalPrice = product.base_price +
    selectedOptions.reduce((sum, opt) => sum + opt.price_modifier, 0);

  const handleOptionSelect = (option: CustomizationOption) => {
    const existingIndex = selectedOptions.findIndex(
      opt => opt.option_type === option.option_type
    );

    if (existingIndex >= 0) {
      const newOptions = [...selectedOptions];
      newOptions[existingIndex] = option;
      setSelectedOptions(newOptions);
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  };

  const isOptionSelected = (option: CustomizationOption) => {
    return selectedOptions.some(opt => opt.id === option.id);
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedOptions, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up border border-gray-100">
        <div className="sticky top-0 bg-white/95 backdrop-blur-lg border-b border-gray-200 p-6 flex items-center justify-between z-10 rounded-t-3xl">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">{product.name}</h2>
          <button
            onClick={onClose}
            className="group p-2.5 hover:bg-gray-100 rounded-2xl transition-all duration-200 hover:scale-105"
          >
            <X className="w-6 h-6 text-gray-600 group-hover:text-gray-900 transition-colors" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl z-10"></div>
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-72 object-cover rounded-3xl shadow-lg transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">{product.description}</p>

          {product.is_customizable && productOptions.length > 0 ? (
            <div className="space-y-8 mb-8">
              {optionTypes.map(type => (
                <div key={type}>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 capitalize flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-gradient-to-b from-amber-600 to-orange-600 rounded-full"></div>
                    {type}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {productOptions
                      .filter(opt => opt.option_type === type)
                      .map(option => (
                        <button
                          key={option.id}
                          onClick={() => handleOptionSelect(option)}
                          className={`group/option relative p-5 rounded-2xl border-2 transition-all duration-300 text-left overflow-hidden ${
                            isOptionSelected(option)
                              ? 'border-amber-500 bg-gradient-to-br from-amber-50 to-orange-50 shadow-lg scale-105'
                              : 'border-gray-200 hover:border-amber-300 hover:shadow-md bg-white'
                          }`}
                        >
                          {isOptionSelected(option) && (
                            <div className="absolute top-3 right-3 w-6 h-6 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full flex items-center justify-center">
                              <Check className="w-4 h-4 text-white" strokeWidth={3} />
                            </div>
                          )}
                          <div className="font-semibold text-gray-900 pr-8">{option.option_name}</div>
                          {option.price_modifier > 0 && (
                            <div className="text-sm font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mt-1">
                              +${option.price_modifier.toFixed(2)}
                            </div>
                          )}
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mb-8 p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
              <p className="text-gray-600 text-center">This product has no customization options</p>
            </div>
          )}

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-1.5 h-6 bg-gradient-to-b from-amber-600 to-orange-600 rounded-full"></div>
              Quantity
            </h3>
            <div className="flex items-center gap-6 bg-gray-50 rounded-2xl p-4 w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 rounded-xl bg-white hover:bg-gradient-to-r hover:from-amber-600 hover:to-orange-600 hover:text-white text-gray-700 flex items-center justify-center font-bold text-xl transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 border border-gray-200 hover:border-transparent"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="text-3xl font-bold text-gray-900 w-16 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 rounded-xl bg-white hover:bg-gradient-to-r hover:from-amber-600 hover:to-orange-600 hover:text-white text-gray-700 flex items-center justify-center font-bold text-xl transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 border border-gray-200 hover:border-transparent"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg text-gray-600 font-medium">Total Price</span>
              <span className="text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                ${(totalPrice * quantity).toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-amber-500/25 hover:shadow-2xl hover:shadow-amber-500/40 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            >
              <ShoppingCart className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
