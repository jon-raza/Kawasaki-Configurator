import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Modifications from './pages/Modifications';
import Tuning from './pages/Tuning';
import Checkout from './pages/Checkout';

const defaultPaint = { name: 'Signature Lime Green', price: 0 };
const defaultExhaust = { name: 'Stock Exhaust', price: 0 };
const defaultTune = { name: 'Factory Tune', price: 0, hpGain: 0 };

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedBike, setSelectedBike] = useState(null);
  const [selectedPaint, setSelectedPaint] = useState(defaultPaint);
  const [selectedExhaust, setSelectedExhaust] = useState(defaultExhaust);
  const [selectedTune, setSelectedTune] = useState(defaultTune);
  const [tradeIn, setTradeIn] = useState({ make: '', model: '', year: '', condition: 'Good', valuation: 0 });

  const handleSelectBike = (bike) => {
    setSelectedBike(bike);
    // Reset modifications when new bike selected
    setSelectedPaint(defaultPaint);
    setSelectedExhaust(defaultExhaust);
    setSelectedTune(defaultTune);
    setTradeIn({ make: '', model: '', year: '', condition: 'Good', valuation: 0 });
    setCurrentPage('mods');
  };

  const resetAll = () => {
    setSelectedBike(null);
    setSelectedPaint(defaultPaint);
    setSelectedExhaust(defaultExhaust);
    setSelectedTune(defaultTune);
    setTradeIn({ make: '', model: '', year: '', condition: 'Good', valuation: 0 });
    setCurrentPage('home');
  };

  const cartCount = selectedBike ? 1 : 0;

  const renderPage = () => {
    if (!selectedBike && currentPage !== 'home') {
      setCurrentPage('home');
      return <Home onSelectBike={handleSelectBike} />;
    }

    switch (currentPage) {
      case 'home':
        return <Home onSelectBike={handleSelectBike} />;
      case 'mods':
        return (
          <Modifications
            selectedBike={selectedBike}
            selectedPaint={selectedPaint}
            setSelectedPaint={setSelectedPaint}
            selectedExhaust={selectedExhaust}
            setSelectedExhaust={setSelectedExhaust}
            onProceed={() => setCurrentPage('tuning')}
          />
        );
      case 'tuning':
        return (
          <Tuning
            selectedBike={selectedBike}
            selectedTune={selectedTune}
            setSelectedTune={setSelectedTune}
            onProceed={() => setCurrentPage('checkout')}
          />
        );
      case 'checkout':
        return (
          <Checkout
            selectedBike={selectedBike}
            selectedPaint={selectedPaint}
            selectedExhaust={selectedExhaust}
            selectedTune={selectedTune}
            setTradeIn={setTradeIn}
            tradeIn={tradeIn}
            resetAll={resetAll}
          />
        );
      default:
        return <Home onSelectBike={handleSelectBike} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-kawasaki-darker">
      <Navbar
        cartCount={cartCount}
        setCurrentPage={setCurrentPage}
        selectedBike={selectedBike}
      />
      <main className="flex-grow">{renderPage()}</main>
      <Footer />
    </div>
  );
}