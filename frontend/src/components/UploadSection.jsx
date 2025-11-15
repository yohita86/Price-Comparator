import { useState } from "react";

export default function UploadSection() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleUpload = () => {
    alert("Subida simulada 🚀 (más adelante conectamos con el backend)");
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 max-w-lg mx-auto mt-10 text-center">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Subir listas de precios</h2>
      <input
        type="file"
        multiple
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg p-2 mb-4"
      />
      <button
        onClick={handleUpload}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
      >
        Subir archivos
      </button>
      {files.length > 0 && (
        <ul className="mt-4 text-left text-gray-700">
          {files.map((file, idx) => (
            <li key={idx} className="border-b py-1">{file.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
