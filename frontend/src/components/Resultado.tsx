'use client'

import React, { useState } from 'react';

interface Result {
  product: string;
  bestPriceTotal: string;
  bestUnitPrice: string | null;
  unitsPerPack: number | null;
  source: string;
  entries: any[];
}

interface ResultadoProps {
  results: Result[];
}

export default function Resultado({ results }: ResultadoProps) {
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedProduct(expandedProduct === idx ? null : idx);
  };

  return (
    <div className="w-full max-w-6xl overflow-x-auto mt-10">
      <table className="w-full text-left border-collapse shadow-2xl rounded-2xl overflow-hidden bg-gray-900/40 backdrop-blur-md border border-purple-300/20">
        <thead>
          <tr className="bg-gray-900/60 border-b border-purple-300/30">
            <th className="px-4 py-3 text-neon text-sm md:text-base">Producto</th>
            <th className="px-4 py-3 text-neon text-sm md:text-base">Precio por Caja</th>
            <th className="px-4 py-3 text-neon text-sm md:text-base">Precio Unitario</th>
            <th className="px-4 py-3 text-neon text-sm md:text-base">Unidades</th>
            <th className="px-4 py-3 text-neon text-sm md:text-base">Distribuidora</th>
            <th className="px-4 py-3 text-neon text-sm md:text-base">Detalles</th>
          </tr>
        </thead>

        <tbody>
          {results.map((r, idx) => (
            <React.Fragment key={idx}>
              <tr
                className="border-b border-purple-300/10 hover:bg-purple-200/10 transition-all cursor-pointer"
                onClick={() => toggleExpand(idx)}
              >
                <td className="px-4 py-3 text-light text-sm md:text-base font-medium">
                  {r.product}
                </td>

                <td className="px-4 py-3 text-light text-sm md:text-base">
                  {r.bestPriceTotal !== null ? `$${Number(r.bestPriceTotal).toFixed(2)}` : '-'}
                </td>

                <td className="px-4 py-3 text-light text-sm md:text-base">
                  {r.bestUnitPrice !== null ? `$${Number(r.bestUnitPrice).toFixed(2)}` : '-'}
                </td>

                <td className="px-4 py-3 text-light text-sm md:text-base">
                  {r.unitsPerPack ? `${r.unitsPerPack} u.` : '-'}
                </td>

                <td className="px-4 py-3 text-light text-sm md:text-base font-semibold text-green-400">
                  {r.source}
                </td>

                <td className="px-4 py-3 text-center">
                  <button
                    className="text-purple-400 hover:text-purple-300 text-lg"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpand(idx);
                    }}
                  >
                    {expandedProduct === idx ? '▼' : '▶'}
                  </button>
                </td>
              </tr>

              {expandedProduct === idx && r.entries && r.entries.length > 1 && (
                <tr className="bg-gray-900/30 border-b border-purple-300/20">
                  <td colSpan={6} className="px-4 py-3">
                    <div className="text-sm text-gray-300">
                      <p className="font-semibold text-purple-300 mb-2">
                        Alternativas encontradas ({r.entries.length}):
                      </p>
                      <div className="space-y-1">
                        {r.entries.map((entry: any, entryIdx: number) => (
                          <div
                            key={entryIdx}
                            className="flex justify-between items-center bg-gray-900/50 p-2 rounded text-xs"
                          >
                            <span className="flex-1">{entry.source}</span>
                            <span className="text-yellow-400 font-semibold">
                              ${Number(entry.totalPrice).toFixed(2)}
                            </span>
                            {entry.unitPrice && (
                              <span className="text-green-400 ml-2">
                                (${Number(entry.unitPrice).toFixed(2)}/u)
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}