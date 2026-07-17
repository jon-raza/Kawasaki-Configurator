import React, { useState, useEffect } from 'react';

const paintOptions = [
  { name: 'Signature Lime Green', price: 0, color: 'bg-kawasaki-green' },
  { name: 'Metallic Black', price: 250, color: 'bg-gray-800' },
  { name: 'Pearl White', price: 300, color: 'bg-white' },
];

const exhaustOptions = [
  { name: 'Stock Exhaust', price: 0 },
  { name: 'Akrapovič Carbon', price: 1200 },
  { name: 'Yoshimura Performance', price: 950 },
];

export default function Modifications({ selectedBike, selectedPaint, setSelectedPaint, selectedExhaust, setSelectedExhaust, onProceed }) {
  const subtotal = selectedBike.price + selectedPaint.price + selectedExhaust.price;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-2">CUSTOMIZE YOUR {selectedBike.name}</h1>
      <p className="text-gray-400 mb-8">Personalize with paint, exhaust & more.</p>

      {/* Bike quick view */}
      <div className="bg-kawasaki-dark p-6 rounded-xl border border-gray-800 mb-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="text-6xl">🏍️</div>
        <div>
          <h2 className="text-xl font-bold text-white">{selectedBike.name}</h2>
          <div className="flex space-x-4 mt-2">
            <span className="text-gray-300">{selectedBike.cc}cc</span>
            <span className="text-gray-300">{selectedBike.hp} HP</span>
            <span className="text-kawasaki-green font-semibold">${selectedBike.price.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Paint Selection */}
      <section className="mb-10">
        <h3 className="text-lg font-semibold text-white mb-3">🎨 Custom Paint</h3>
        <div className="grid grid-cols-3 gap-4">
          {paintOptions.map((paint) => (
            <button
              key={paint.name}
              onClick={() => setSelectedPaint(paint)}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedPaint.name === paint.name
                  ? 'border-kawasaki-green bg-kawasaki-green/10'
                  : 'border-gray-700 hover:border-gray-500'
              }`}
            >
              <div className={`w-full h-8 rounded mb-2 ${paint.color}`}></div>
              <p className="text-sm font-medium text-white">{paint.name}</p>
              <p className="text-xs text-gray-400">
                {paint.price === 0 ? 'Included' : `+$${paint.price}`}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Exhaust Selection */}
      <section className="mb-10">
        <h3 className="text-lg font-semibold text-white mb-3">🔧 Performance Exhaust</h3>
        <div className="grid grid-cols-3 gap-4">
          {exhaustOptions.map((exhaust) => (
            <button
              key={exhaust.name}
              onClick={() => setSelectedExhaust(exhaust)}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                selectedExhaust.name === exhaust.name
                  ? 'border-kawasaki-green bg-kawasaki-green/10'
                  : 'border-gray-700 hover:border-gray-500'
              }`}
            >
              <p className="font-medium text-white">{exhaust.name}</p>
              <p className="text-xs text-gray-400 mt-1">
                {exhaust.price === 0 ? 'Included' : `+$${exhaust.price}`}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Live subtotal */}
      <div className="bg-kawasaki-darker p-5 rounded-xl border border-kawasaki-green/20 mb-8">
        <div className="flex justify-between text-lg">
          <span className="text-gray-300">Subtotal</span>
          <span className="text-kawasaki-green font-bold">${subtotal.toLocaleString()}</span>
        </div>
      </div>

      <button
        onClick={onProceed}
        className="w-full bg-kawasaki-green hover:bg-green-400 text-black font-bold py-3.5 rounded-lg transition-colors text-lg"
      >
        Proceed to Tuning
      </button>
    </div>
  );
}