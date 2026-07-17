import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-kawasaki-dark border-t border-kawasaki-green/20 py-6">
      <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} Kawasaki Configurator - Inspired by Kawasaki Motors.</p>
        <p className="mt-1">
          <span className="text-kawasaki-green font-semibold">Let the good times roll.</span>
        </p>
      </div>
    </footer>
  );
}