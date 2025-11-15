import React from "react";

export default function Instrucciones() {
  return (
    <section id="instrucciones" className="min-h-screen bg-dark-gradient flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-neon text-4xl md:text-5xl font-orbitron drop-shadow-glow mb-6">
        Instrucciones de uso
      </h2>
      <ul className="text-light text-lg md:text-xl max-w-3xl list-disc list-inside space-y-4">
        <li>1. Ingresa los productos que quieras comparar en el comparador.</li>
        <li>2. Completa los campos con precios, tiendas y detalles.</li>
        <li>3. Haz clic en "Comparar" para ver los resultados ordenados.</li>
        <li>4. Puedes exportar o guardar tus comparaciones si quieres.</li>
        <li>5. Consulta nuestra sección de contacto para dudas o sugerencias.</li>
      </ul>
    </section>
  );
}
