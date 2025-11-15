import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { parsePdfBuffer } from "./services/parsePdf.js";
import { parseDocxBuffer } from "./services/parseDocx.js";
import { comparePrices } from "./services/comparePrices.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const UPLOADS_DIR = path.join(__dirname, "../uploads");
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const storage = multer.memoryStorage();
const upload = multer({ storage });

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Price Comparator Backend is running"));

app.post("/compare", upload.array("files", 20), async (req, res) => {
  try {
    const files = req.files || [];
    if (!files.length)
      return res.status(400).json({ error: "Subí al menos un archivo" });

    const extractedEntries = [];

    for (const f of files) {
      const originalName = f.originalname || "unknown";
      const ext = path.extname(originalName).toLowerCase();

      let text = "";
      if (ext === ".pdf") text = await parsePdfBuffer(f.buffer);
      else if (ext === ".docx") text = await parseDocxBuffer(f.buffer);
      else continue;

      const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);

      for (const line of lines) {
        if (line.length < 3) continue;
        const priceRegex =
          /(?:\$|€|U\$S|\b)(\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{1,2})?)/g;
        const matches = [...line.matchAll(priceRegex)];
        if (!matches.length) continue;

        const lastMatch = matches[matches.length - 1];
        let raw = lastMatch[1];

        // 🧠 Nueva lógica: detectar el separador decimal correctamente
        if (raw.includes(".") && raw.includes(",")) {
          // ambos presentes → el último símbolo es el decimal
          if (raw.lastIndexOf(".") > raw.lastIndexOf(",")) {
            raw = raw.replace(/,/g, "");
          } else {
            raw = raw.replace(/\./g, "").replace(",", ".");
          }
        } else if (raw.includes(",") && !raw.includes(".")) {
          // solo coma → decimal
          raw = raw.replace(",", ".");
        } else if (raw.includes(".") && !raw.includes(",")) {
          // solo punto → dejamos igual
          raw = raw;
        }

        let priceNum = Number(raw);
        if (isNaN(priceNum)) continue;

        const idx = lastMatch.index || 0;
        const productPart = line
          .slice(0, idx)
          .replace(/[-–—|:]+$/g, "")
          .trim();
        const product = productPart.length
          ? productPart
          : line.replace(lastMatch[0], "").trim();

        extractedEntries.push({
          productRaw: product || "Sin nombre",
          price: priceNum,
          source: originalName,
        });
      }
    }

    const aggregated = comparePrices(extractedEntries);

    return res.json({
      meta: {
        filesProcessed: files.length,
        rawEntries: extractedEntries.length,
        aggregatedCount: aggregated.length,
      },
      results: aggregated,
    });
  } catch (err) {
    console.error("Error en /compare:", err);
    return res
      .status(500)
      .json({ error: "Error procesando archivos", details: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
