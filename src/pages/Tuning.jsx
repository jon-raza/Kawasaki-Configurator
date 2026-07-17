import React, { useState, useEffect, useRef } from 'react';

const tuneOptions = [
  { name: 'Factory Tune', price: 0, hpGain: 0 },
  { name: 'Stage 1 Street Tune', price: 750, hpGain: 15 },
  { name: 'Stage 2 Track Spec', price: 1500, hpGain: 30 },
];

function AnimatedHP({ baseHP, gain }) {
  const [displayHP, setDisplayHP] = useState(baseHP + gain);
  const prevHP = useRef(baseHP + gain);

  useEffect(() => {
    const target = baseHP + gain;
    if (prevHP.current === target) return;
    const start = prevHP.current;
    const diff = target - start;
    const duration = 400;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setDisplayHP(Math.round(start + diff * eased));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        prevHP.current = target;
      }
    };

    requestAnimationFrame(step);
  }, [baseHP, gain]);

  return (
    <span className="hp-value text-kawasaki-green font-bold text-4xl">
      {displayHP}
    </span>
  );
}

export default function Tuning({ selectedBike, selectedTune, setSelectedTune, onProceed }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-2">ECU PERFORMANCE TUNING</h1>
      <p className="text-gray-400 mb-8">Unlock hidden horsepower with precision calibration.</p>

      {/* Live HP Display */}
      <div className="bg-kawasaki-dark p-8 rounded-xl border border-gray-800 mb-10 text-center">
        <div className="text-6xl mb-4">⚡</div>
        <div className="text-gray-400 uppercase tracking-wider text-sm mb-2">Estimated Horsepower</div>
        <AnimatedHP baseHP={selectedBike.hp} gain={selectedTune.hpGain} />
        <div className="text-gray-500 mt-2 text-sm">
          Base: {selectedBike.hp} HP + {selectedTune.hpGain > 0 ? `+${selectedTune.hpGain}` : '0'} HP
        </div>
      </div>

      {/* Tune selection cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {tuneOptions.map((tune) => (
          <button
            key={tune.name}
            onClick={() => setSelectedTune(tune)}
            className={`p-5 rounded-xl border-2 transition-all text-left ${
              selectedTune.name === tune.name
                ? 'border-kawasaki-green bg-kawasaki-green/10'
                : 'border-gray-700 hover:border-gray-500'
            }`}
          >
            <h3 className="font-bold text-white text-lg">{tune.name}</h3>
            <div className="mt-2 text-sm text-gray-300">
              {tune.hpGain > 0 ? `+${tune.hpGain} HP` : 'Stock power'}
            </div>
            <div className="mt-2 text-kawasaki-green font-semibold">
              {tune.price === 0 ? 'Included' : `+$${tune.price}`}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-kawasaki-darker p-5 rounded-xl border border-kawasaki-green/20 mb-8">
        <div className="flex justify-between text-lg">
          <span className="text-gray-300">Tuning Package</span>
          <span className="text-kawasaki-green font-bold">
            {selectedTune.price === 0 ? 'Included' : `$${selectedTune.price}`}
          </span>
        </div>
      </div>

      <button
        onClick={onProceed}
        className="w-full bg-kawasaki-green hover:bg-green-400 text-black font-bold py-3.5 rounded-lg transition-colors text-lg"
      >
        Proceed to Checkout
      </button>
    </div>
  );
}