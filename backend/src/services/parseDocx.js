import mammoth from "mammoth";

export async function parseDocxBuffer(buffer) {
  try {
    const result = await mammoth.extractRawText({ buffer });
    return (result.value || "")
      .replace(/\s{2,}/g, " ")
      .replace(/\r/g, "")
      .trim();
  } catch (err) {
    console.error("Error parseando DOCX:", err);
    return "";
  }
}
