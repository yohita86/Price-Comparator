import React, { useState } from "react";
import logoJVU from "../assets/logoJVU.png"; // asegurate de que exista

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-dark-gradient shadow-glow py-6 px-4 md:px-12 flex flex-col md:flex-row items-center justify-between">
      {/* Logo + Título */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <img
            src={logoJVU}
            alt="Logo JVU"
            className="w-14 h-14 rounded-full relative z-10"
          />
          {/* Glow detrás del logo */}
          <div className="absolute top-0 left-0 w-14 h-14 rounded-full bg-neon opacity-30 blur-xl z-0"></div>
        </div>
        <h1 className="text-neon text-3xl md:text-4xl font-orbitron drop-shadow-glow">
          Comparador de precios Inteligente
        </h1>
      </div>

      {/* Botón hamburguesa en móvil */}
      <button
        className="md:hidden mt-4 md:mt-0 text-neon focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Navbar */}
      <nav
        className={`flex flex-col md:flex-row gap-4 mt-4 md:mt-0 md:items-center transition-all duration-300 ${
          menuOpen ? "block" : "hidden md:flex"
        }`}
      >
        <a href="#inicio" className="navbar-link">
          Inicio
        </a>
        <a href="#instrucciones" className="navbar-link">
          Instrucciones
        </a>
        <a href="#comparador" className="navbar-link">
          Comparador
        </a>
        <a href="#contacto" className="navbar-link">
          Contacto
        </a>
      </nav>
    </header>
  );
}
