import React from 'react';

export default function Navbar({ cartCount, setCurrentPage, selectedBike }) {
  const navItems = ['Home', 'Modifications', 'Tuning', 'Checkout'];
  const pageRoutes = {
    Home: 'home',
    Modifications: 'mods',
    Tuning: 'tuning',
    Checkout: 'checkout',
  };

  return (
    <nav className="sticky top-0 z-50 bg-kawasaki-dark border-b border-kawasaki-green/30 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🏍️</span>
            <span className="text-xl font-extrabold tracking-wider text-kawasaki-green">
              KAWASAKI
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setCurrentPage(pageRoutes[item])}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  (item === 'Modifications' || item === 'Tuning' || item === 'Checkout') && !selectedBike
                    ? 'text-gray-500 cursor-not-allowed'
                    : 'text-gray-300 hover:bg-kawasaki-green/10 hover:text-kawasaki-green'
                }`}
                disabled={(item === 'Modifications' || item === 'Tuning' || item === 'Checkout') && !selectedBike}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Cart icon */}
          <button
            onClick={() => setCurrentPage('checkout')}
            className="relative p-2 text-gray-300 hover:text-kawasaki-green transition-colors"
            disabled={!selectedBike}
          >
            <span className="text-2xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-kawasaki-green text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
      {/* Mobile nav (simplified) */}
      <div className="md:hidden flex overflow-x-auto space-x-2 px-4 pb-2">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => setCurrentPage(pageRoutes[item])}
            disabled={(item === 'Modifications' || item === 'Tuning' || item === 'Checkout') && !selectedBike}
            className="whitespace-nowrap px-3 py-1 text-sm rounded-full bg-kawasaki-darker border border-kawasaki-green/30 text-gray-300 disabled:opacity-40"
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}