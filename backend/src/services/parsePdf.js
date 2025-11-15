import pdfParse from "pdf-parse";

export async function parsePdfBuffer(buffer) {
  try {
    const data = await pdfParse(buffer);
    // Limpiar texto, eliminar espacios dobles y normalizar saltos de línea
    return (data.text || "")
      .replace(/\s{2,}/g, " ")
      .replace(/\r/g, "")
      .trim();
  } catch (err) {
    console.error("Error parseando PDF:", err);
    return "";
  }
}
