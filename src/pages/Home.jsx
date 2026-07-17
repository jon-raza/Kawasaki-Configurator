import React from 'react';
import bikes from '../data/bikes';

export default function Home({ onSelectBike }) {
  return (
    <div className="min-h-screen">
      {/* Hero Section with background image option */}
      <div
        className="relative py-20 px-4 text-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://motownindia.com/images/Auto-Pit-Bikes/New-MY26-Kawasaki-Ninja-ZX-6R-launched-at-Rs-1169-lakh-onward-Roy-P-Tharyan-1-1467.jpg')" }} // 👈 apni image ka path
      >
        {/* Dark overlay to keep text readable */}
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Emoji / Sticker change */}

          {/* Agar custom logo/sticker image lagani hai to: */}
          {/* <img src="/logo.png" alt="Kawasaki" className="h-24 mx-auto mb-6" /> */}

          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
            BUILD YOUR <span className="text-kawasaki-green">LEGEND</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Choose from Kawasaki’s most iconic machines, then tailor every detail to your perfect ride.
          </p>
        </div>
        {/* Subtle green glow (optional) */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(0,230,0,0.15),_transparent_70%)]"></div>
      </div>

      {/* Bike Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white mb-8 border-l-4 border-kawasaki-green pl-4">
          SELECT YOUR MACHINE
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bikes.map((bike) => (
            <div
              key={bike.id}
              className="bg-kawasaki-dark rounded-xl overflow-hidden border border-gray-800 hover:border-kawasaki-green/50 transition-all duration-300 group"
            >
              {/* Bike image / placeholder */}
              <div className="h-48 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                {bike.imageUrl ? (
                  <img
                    src={bike.imageUrl}
                    alt={bike.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-6xl">🏍️</span>
                )}
              </div>

              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white">{bike.name}</h3>
                  <span className="text-kawasaki-green font-bold text-lg">
                    ${bike.price.toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-3">{bike.category}</p>
                <div className="flex space-x-3 mb-4">
                  <span className="bg-gray-700 text-gray-200 text-xs px-2 py-1 rounded-full">
                    {bike.cc}cc
                  </span>
                  <span className="bg-gray-700 text-gray-200 text-xs px-2 py-1 rounded-full">
                    {bike.hp} HP
                  </span>
                </div>
                <button
                  onClick={() => onSelectBike(bike)}
                  className="w-full bg-kawasaki-green hover:bg-green-400 text-black font-bold py-2.5 rounded-lg transition-colors duration-200 transform hover:scale-[1.02]"
                >
                  Configure Bike
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}