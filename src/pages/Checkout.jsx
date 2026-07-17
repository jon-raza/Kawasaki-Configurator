import React, { useState } from 'react';

// Mock dealer list
const dealers = [
  'Kawasaki City Motors',
  'Speed Demon Kawasaki',
  'Green Machine Dealership',
  'Rider’s Edge Kawasaki',
];

export default function Checkout({
  selectedBike,
  selectedPaint,
  selectedExhaust,
  selectedTune,
  setTradeIn,
  tradeIn,
  resetAll,
}) {
  const [localTrade, setLocalTrade] = useState({
    make: '',
    model: '',
    year: '',
    condition: 'Good',
  });
  const [valuation, setValuation] = useState(null);
  const [address, setAddress] = useState('');
  const [dealer, setDealer] = useState(dealers[0]);
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const basePrice = selectedBike.price;
  const paintPrice = selectedPaint.price;
  const exhaustPrice = selectedExhaust.price;
  const tunePrice = selectedTune.price;
  const totalBeforeTrade = basePrice + paintPrice + exhaustPrice + tunePrice;
  const tradeValue = valuation || 0;
  const grandTotal = Math.max(totalBeforeTrade - tradeValue, 0);

  const handleValuate = () => {
    // Simple mock valuation based on condition
    const condMultiplier = localTrade.condition === 'Excellent' ? 1 : localTrade.condition === 'Good' ? 0.8 : 0.6;
    const baseVal = Math.floor(Math.random() * 2000) + 2500; // 2500-4499
    const val = Math.round(baseVal * condMultiplier);
    setValuation(val);
    setTradeIn({ ...localTrade, valuation: val });
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
  };

  const closeModal = () => {
    setOrderPlaced(false);
    resetAll();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-2">ORDER SUMMARY</h1>
      <p className="text-gray-400 mb-8">Review your configuration and complete the purchase.</p>

      {/* Itemised Invoice */}
      <div className="bg-kawasaki-dark rounded-xl p-6 border border-gray-800 mb-8">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-4xl">🏍️</span>
          <div>
            <h2 className="text-xl font-bold text-white">{selectedBike.name}</h2>
            <p className="text-sm text-gray-400">{selectedBike.cc}cc | {selectedBike.hp} HP</p>
          </div>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span>Base Bike</span>
            <span>${basePrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Paint ({selectedPaint.name})</span>
            <span>{paintPrice === 0 ? 'Included' : `$${paintPrice}`}</span>
          </div>
          <div className="flex justify-between">
            <span>Exhaust ({selectedExhaust.name})</span>
            <span>{exhaustPrice === 0 ? 'Included' : `$${exhaustPrice}`}</span>
          </div>
          <div className="flex justify-between">
            <span>Tuning ({selectedTune.name})</span>
            <span>{tunePrice === 0 ? 'Included' : `$${tunePrice}`}</span>
          </div>
          <hr className="border-gray-700" />
          <div className="flex justify-between font-semibold text-base">
            <span>Subtotal</span>
            <span>${totalBeforeTrade.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Trade-in calculator */}
      <div className="bg-kawasaki-dark rounded-xl p-6 border border-gray-800 mb-8">
        <h3 className="text-lg font-semibold text-white mb-4">💰 Trade-in Your Old Bike</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Make (e.g. Yamaha)"
            value={localTrade.make}
            onChange={(e) => setLocalTrade({ ...localTrade, make: e.target.value })}
            className="bg-kawasaki-darker border border-gray-700 rounded-lg p-2 text-white"
          />
          <input
            type="text"
            placeholder="Model"
            value={localTrade.model}
            onChange={(e) => setLocalTrade({ ...localTrade, model: e.target.value })}
            className="bg-kawasaki-darker border border-gray-700 rounded-lg p-2 text-white"
          />
          <input
            type="number"
            placeholder="Year"
            value={localTrade.year}
            onChange={(e) => setLocalTrade({ ...localTrade, year: e.target.value })}
            className="bg-kawasaki-darker border border-gray-700 rounded-lg p-2 text-white"
          />
          <select
            value={localTrade.condition}
            onChange={(e) => setLocalTrade({ ...localTrade, condition: e.target.value })}
            className="bg-kawasaki-darker border border-gray-700 rounded-lg p-2 text-white"
          >
            <option>Excellent</option>
            <option>Good</option>
            <option>Fair</option>
          </select>
        </div>
        <button
          onClick={handleValuate}
          className="bg-kawasaki-green/20 border border-kawasaki-green text-kawasaki-green font-semibold px-6 py-2 rounded-lg hover:bg-kawasaki-green/30 transition"
        >
          Valuate
        </button>
        {valuation !== null && (
          <div className="mt-3 text-white">
            Estimated trade-in value:{' '}
            <span className="text-kawasaki-green font-bold text-xl">${valuation.toLocaleString()}</span>
          </div>
        )}
      </div>

      {/* Delivery & Payment */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-kawasaki-dark p-5 rounded-xl border border-gray-800">
          <label className="block text-sm text-gray-400 mb-1">Delivery Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="123 Main St, City"
            className="w-full bg-kawasaki-darker border border-gray-700 rounded-lg p-2 text-white"
          />
        </div>
        <div className="bg-kawasaki-dark p-5 rounded-xl border border-gray-800">
          <label className="block text-sm text-gray-400 mb-1">Dealer Pick-up</label>
          <select
            value={dealer}
            onChange={(e) => setDealer(e.target.value)}
            className="w-full bg-kawasaki-darker border border-gray-700 rounded-lg p-2 text-white"
          >
            {dealers.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div className="bg-kawasaki-dark p-5 rounded-xl border border-gray-800 md:col-span-2">
          <label className="block text-sm text-gray-400 mb-1">Payment Method</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full bg-kawasaki-darker border border-gray-700 rounded-lg p-2 text-white"
          >
            <option>Credit Card</option>
            <option>PayPal</option>
            <option>Cash on Delivery</option>
          </select>
        </div>
      </div>

      {/* Grand Total & Order */}
      <div className="bg-kawasaki-darker p-6 rounded-xl border border-kawasaki-green/30 mb-8">
        <div className="flex justify-between text-2xl font-bold">
          <span className="text-gray-200">Grand Total</span>
          <span className="text-kawasaki-green">${grandTotal.toLocaleString()}</span>
        </div>
        {valuation !== null && (
          <p className="text-sm text-gray-400 mt-2">
            After trade-in credit of ${valuation.toLocaleString()}
          </p>
        )}
      </div>

      <button
        onClick={handlePlaceOrder}
        className="w-full bg-kawasaki-green hover:bg-green-400 text-black font-extrabold py-4 rounded-lg transition-colors text-xl uppercase tracking-wider"
      >
        Place Order
      </button>

      {/* Order Confirmation Modal */}
      {orderPlaced && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-kawasaki-darker max-w-md w-full rounded-2xl p-8 text-center border border-kawasaki-green/40">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-kawasaki-green mb-2">
              Order Successfully Configured!
            </h2>
            <p className="text-gray-300 mb-6">
              Your custom {selectedBike.name} is now being processed. A dealer will contact you shortly.
            </p>
            <button
              onClick={closeModal}
              className="bg-kawasaki-green hover:bg-green-400 text-black font-bold px-8 py-3 rounded-lg transition-colors"
            >
              Finish & Start Over
            </button>
          </div>
        </div>
      )}
    </div>
  );
}