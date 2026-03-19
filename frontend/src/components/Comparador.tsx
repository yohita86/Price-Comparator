'use client'

import React, { useState } from 'react';
import axios from 'axios';
import { utils, write } from 'xlsx';
import { saveAs } from 'file-saver';
import Resultado from './Resultado';

export default function Comparador() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!files.length) return alert('Subí al menos un archivo');

    setLoading(true);
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));

    try {
      const res = await axios.post('http://localhost:4000/compare', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResults(res.data.results);
    } catch (err) {
      console.error('Error al procesar archivos:', err);
      alert('Ocurrió un error al procesar los archivos');
    } finally {
      setLoading(false);
    }
  };

  const handleClearFiles = () => {
    setFiles([]);
    setResults([]);
  };

  const handleExportExcel = () => {
    if (!results.length) return;

    const data = results.map((r) => ({
      Producto: r.product,
      'Precio por Caja': r.bestPriceTotal,
      'Precio Unitario': r.bestUnitPrice,
      Unidades: r.unitsPerPack,
      Distribuidora: r.source,
    }));

    const ws = utils.json_to_sheet(data);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, 'Comparación');

    const excelBuffer = write(wb, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(blob, 'comparacion_precios.xlsx');
  };

  return (
    <section
      id="comparador"
      className="min-h-screen bg-dark-gradient flex flex-col items-center justify-center text-center px-4"
    >
      <h2 className="text-neon text-4xl md:text-5xl font-orbitron drop-shadow-glow mb-8">
        Comparador de Precios
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-5 mb-10 bg-gray-900/40 p-8 rounded-2xl shadow-glow backdrop-blur-md"
      >
        <input
          type="file"
          multiple
          accept=".pdf,.docx,.xlsx"
          onChange={handleFileChange}
          className="text-light cursor-pointer"
        />

        {files.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {files.map((file, idx) => (
              <span
                key={idx}
                className="bg-purple-200 text-purple-900 px-3 py-1 rounded-md text-sm font-medium shadow"
              >
                {file.name}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-4 mt-4 justify-center">
          <button
            type="submit"
            disabled={loading}
            className={`bg-purple-400 hover:bg-purple-300 text-dark px-6 py-2 rounded-lg font-semibold transition-all shadow-glow ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Procesando...' : 'Comparar'}
          </button>

          {files.length > 0 && (
            <button
              type="button"
              onClick={handleClearFiles}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-semibold transition"
            >
              Limpiar
            </button>
          )}

          {results.length > 0 && (
            <button
              type="button"
              onClick={handleExportExcel}
              className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold transition"
            >
              Exportar Excel
            </button>
          )}
        </div>

        {loading && (
          <p className="text-neon text-lg animate-pulse mt-2">Analizando archivos… 🔍</p>
        )}
      </form>

      {results.length > 0 && <Resultado results={results} />}
    </section>
  );
}