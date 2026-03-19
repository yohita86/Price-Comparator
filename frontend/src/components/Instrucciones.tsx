export default function Instrucciones() {
  return (
    <section className="py-20 bg-dark-gradient">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-orbitron text-neon text-center mb-12 drop-shadow-glow">
          Cómo Funciona
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-purple-600/20 p-6 rounded-2xl mb-4">
              <span className="text-4xl">📁</span>
            </div>
            <h3 className="text-2xl font-bold text-light mb-2">1. Sube tus Archivos</h3>
            <p className="text-gray-300">
              Carga listas de precios en formato Excel (.xlsx) o PDF. Soporta múltiples archivos simultáneamente.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-purple-600/20 p-6 rounded-2xl mb-4">
              <span className="text-4xl">🔍</span>
            </div>
            <h3 className="text-2xl font-bold text-light mb-2">2. Procesamiento Inteligente</h3>
            <p className="text-gray-300">
              Nuestro sistema extrae y normaliza automáticamente los datos, detectando productos similares.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-purple-600/20 p-6 rounded-2xl mb-4">
              <span className="text-4xl">📊</span>
            </div>
            <h3 className="text-2xl font-bold text-light mb-2">3. Resultados Claros</h3>
            <p className="text-gray-300">
              Obtén comparaciones detalladas con mejores precios, exporta a Excel y toma decisiones informadas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}