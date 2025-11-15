import React, { useState } from "react";
import axios from "axios";
import { utils, write } from "xlsx";
import { saveAs } from "file-saver";
import Resultado from "./Resultado";

export default function Comparador() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!files.length) return alert("Subí al menos un archivo");

    const formData = new FormData();
    files.forEach(file => formData.append("files", file));

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:4000/compare", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setResults(res.data.results);
    } catch (err) {
      console.error("Error al procesar archivos:", err);
      alert("Ocurrió un error al procesar los archivos");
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

    // Preparar datos para Excel
    const data = results.map(r => ({
      Producto: r.product,
      "Precio más bajo": r.bestPrice,
      Distribuidora: r.source
    }));

    const ws = utils.json_to_sheet(data);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, "Comparación");

    const excelBuffer = write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "comparacion_precios.xlsx");
  };

  return (
    <section className="min-h-screen bg-dark-gradient flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-neon text-4xl md:text-5xl font-orbitron drop-shadow-glow mb-6">
        Comparador de Precios
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4 mb-8">
        <input type="file" multiple accept=".pdf,.docx" onChange={handleFileChange} className="text-light" />

        {files.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {files.map((file, idx) => <span key={idx} className="bg-light text-dark px-2 py-1 rounded text-sm">{file.name}</span>)}
          </div>
        )}

        <div className="flex gap-4 mt-4">
          <button type="submit" className="bg-neon hover:bg-neonSoft text-dark px-6 py-2 rounded font-semibold transition-colors">
            {loading ? "Procesando..." : "Comparar"}
          </button>
          {files.length > 0 && (
            <button type="button" onClick={handleClearFiles} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-semibold transition-colors">
              Limpiar
            </button>
          )}
          {results.length > 0 && (
            <button type="button" onClick={handleExportExcel} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded font-semibold transition-colors">
              Exportar a Excel
            </button>
          )}
        </div>
      </form>

      {results.length > 0 && <Resultado results={results} />}
    </section>
  );
}
