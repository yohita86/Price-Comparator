'use client'

import React, { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-purple-500/20">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-neon text-2xl font-orbitron font-bold">
          Price Comparator
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8">
          <a href="#inicio" className="text-light hover:text-neon transition-colors">Inicio</a>
          <a href="#instrucciones" className="text-light hover:text-neon transition-colors">Instrucciones</a>
          <a href="#comparador" className="text-light hover:text-neon transition-colors">Comparador</a>
          <a href="#contacto" className="text-light hover:text-neon transition-colors">Contacto</a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-neon focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-md border-t border-purple-500/20">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <a href="#inicio" className="text-light hover:text-neon transition-colors" onClick={toggleMenu}>Inicio</a>
            <a href="#instrucciones" className="text-light hover:text-neon transition-colors" onClick={toggleMenu}>Instrucciones</a>
            <a href="#comparador" className="text-light hover:text-neon transition-colors" onClick={toggleMenu}>Comparador</a>
            <a href="#contacto" className="text-light hover:text-neon transition-colors" onClick={toggleMenu}>Contacto</a>
          </nav>
        </div>
      )}
    </header>
  );
}