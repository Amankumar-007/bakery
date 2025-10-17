import React from 'react';

export default function Bakery() {
  return (
    <div className="w-full bg-gradient-to-b from-amber-50 to-white py-16 px-4">
      {/* Promo Banner */}
      <div className="text-center mb-12">
        <p className="text-amber-600 text-sm font-medium">
          Upto Rs. 200 OFF on the First Order. T&C apply.
        </p>
      </div>

      {/* Main Heading */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-serif text-amber-700 mb-4">
          Food of The Gods, Freshly Baked!
        </h1>
        <div className="flex justify-center gap-2 mb-6">
          <span className="text-teal-300 text-2xl">✦</span>
          <span className="text-teal-300 text-2xl">✦</span>
          <span className="text-teal-300 text-2xl">✦</span>
          <span className="text-teal-300 text-2xl">✦</span>
        </div>
        <p className="text-gray-600 text-base max-w-2xl mx-auto">
          Since 2004, we've been serving our guests the best quality treats,
          traditionally made and presented with care.
        </p>
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left Column */}
          <div className="space-y-12 text-center md:text-right">
            <div>
              <h3 className="text-xl font-serif text-amber-700 mb-3 uppercase tracking-wide">
                Authentic Recipes
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our products are based on traditional home-style recipes using fresh ingredients.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-serif text-amber-700 mb-3 uppercase tracking-wide">
                Baked With Love
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our passion for baking is poured into every recipe, serving smiles on a plate everyday.
              </p>
            </div>
          </div>

          {/* Center Column - Image Placeholder */}
          <div className="flex justify-center items-center">
            <img 
  src="https://theobroma.in/cdn/shop/files/theo-home_03c4e3a4-9dc9-4de7-9464-16e655a238ed_2.jpg?v=1630652883" 
  alt="Theobroma Bakery" 
  className="w-full h-auto"
/>
          </div>

          {/* Right Column */}
          <div className="space-y-12 text-center md:text-left">
            <div>
              <h3 className="text-xl font-serif text-amber-700 mb-3 uppercase tracking-wide">
                Committed to Quality
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                From our ingredients to our kitchen operations & guest services, we always prioritize quality.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-serif text-amber-700 mb-3 uppercase tracking-wide">
                Honestly Priced
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We constantly strive to offer the best products at the right prices.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Know More Button */}
      <div className="text-center mt-12">
        <button className="bg-teal-200 hover:bg-teal-300 text-amber-800 font-medium px-8 py-3 rounded-full transition-colors duration-300 uppercase tracking-wide text-sm">
          Know More
        </button>
      </div>
    </div>
  );
}