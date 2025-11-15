import React from "react";

export default function Resultado({ results }) {
  return (
    <div className="w-full max-w-5xl overflow-x-auto mt-6">
      <table className="w-full text-left border-collapse shadow-lg rounded-2xl overflow-hidden">
        <thead>
          <tr className="bg-dark-gradient border-b border-grayLight">
            <th className="px-4 py-3 text-neon text-sm md:text-base">Producto</th>
            <th className="px-4 py-3 text-neon text-sm md:text-base">Precio total</th>
            <th className="px-4 py-3 text-neon text-sm md:text-base">Precio unitario</th>
            <th className="px-4 py-3 text-neon text-sm md:text-base">Distribuidora</th>
          </tr>
        </thead>

        <tbody>
          {results.map((r, idx) => (
            <tr
              key={idx}
              className="border-b border-grayLight hover:bg-gray-800 transition-colors"
            >
              <td className="px-4 py-2 text-light text-sm md:text-base">{r.product}</td>

              <td className="px-4 py-2 text-light text-sm md:text-base">
                {r.bestPrice !== null && !isNaN(r.bestPrice)
                  ? `$${Number(r.bestPrice).toFixed(3)}`
                  : "-"}
              </td>

              <td className="px-4 py-2 text-light text-sm md:text-base">
                {r.unitPrice !== null && !isNaN(r.unitPrice)
                  ? `$${Number(r.unitPrice).toFixed(3)}`
                  : "-"}
              </td>

              <td className="px-4 py-2 text-light text-sm md:text-base">{r.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
