export default function Inicio() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
      <h1 className="text-5xl md:text-7xl font-orbitron font-bold text-neon mb-6 drop-shadow-glow">
        Price Comparator
      </h1>
      <p className="text-xl md:text-2xl text-light mb-8 max-w-3xl">
        Sistema inteligente de comparación y normalización de listas de precios.
        Sube tus archivos Excel o PDF y obtén resultados precisos en segundos.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href="#comparador"
          className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-glow"
        >
          Comenzar Ahora
        </a>
        <a
          href="#instrucciones"
          className="border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-dark px-8 py-3 rounded-lg font-semibold transition-all"
        >
          Ver Instrucciones
        </a>
      </div>
    </section>
  );
}