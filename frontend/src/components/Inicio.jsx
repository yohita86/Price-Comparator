import React from "react";

export default function Inicio() {
  return (
    <section id="inicio" className="min-h-screen bg-dark-gradient flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-neon text-4xl md:text-5xl font-orbitron drop-shadow-glow mb-6">
        Bienvenido al Comparador
      </h2>
      <p className="text-light text-lg md:text-xl max-w-2xl">
        Utiliza el menú para navegar entre las instrucciones, el comparador de precios y el contacto.
      </p>
    </section>
  );
}
