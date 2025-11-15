import stringSimilarity from "string-similarity";

/**
 * Normaliza un nombre de producto para agruparlo (quita acentos, símbolos, unidades, etc)
 */
function normalizeText(s) {
  return s
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quitar acentos
    .replace(/[^a-z0-9\s]/g, " ") // quitar símbolos
    .replace(/\b(caja|pack|unidad|unidades|u|x|ml|gr|g|lts|l|kg|kilo|kgs|pz|pzs)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Detecta unidades (por ejemplo “x40u” → 40)
 */
function extractUnits(productName) {
  const match = productName.match(/x\s*(\d{1,4})\s*(u|un|uni|unid|unidades)?/i);
  if (match) return parseInt(match[1], 10);
  const match2 = productName.match(/\b(\d{1,4})\s*(u|un|uni|unid|unidades)\b/i);
  if (match2) return parseInt(match2[1], 10);
  return 1; // si no detecta, 1 unidad
}

/**
 * Convierte precios como “5.567,890” o “987,900” → 5567.89 o 987.90
 */
function parsePrice(value) {
  let clean = value.toString().replace(/[^\d,\.]/g, "");
  if (clean.includes(",") && clean.includes(".")) {
    // último símbolo es decimal
    if (clean.lastIndexOf(",") > clean.lastIndexOf(".")) {
      clean = clean.replace(/\./g, "").replace(",", ".");
    } else {
      clean = clean.replace(/,/g, "");
    }
  } else if (clean.includes(",")) {
    clean = clean.replace(",", ".");
  }
  const num = parseFloat(clean);
  return isNaN(num) ? null : num;
}

/**
 * Devuelve el nombre "más representativo" de un grupo
 */
function chooseCanonicalName(groupEntries) {
  const counts = {};
  for (const e of groupEntries) {
    const key = e.productRaw || e.product || "";
    counts[key] = (counts[key] || 0) + 1;
  }
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (sorted.length) return sorted[0][0];
  return groupEntries[0].productRaw || "Sin nombre";
}

/**
 * Agrupa productos similares y elige el más económico por unidad.
 * Input: [{ productRaw, price, source }]
 * Output: [{ product, bestPrice, unitPrice, source }]
 */
export function comparePrices(entries = [], similarityThreshold = 0.83) {
  // preparar entradas normalizadas
  const prepared = entries
    .map(e => {
      const normalized = normalizeText(e.productRaw || e.product || "");
      const priceNum = typeof e.price === "string" ? parsePrice(e.price) : e.price;
      const units = extractUnits(e.productRaw || e.product || "");
      const unitPrice = priceNum && units ? priceNum / units : priceNum;
      return { ...e, normalized, price: priceNum, units, unitPrice };
    })
    .filter(e => e.normalized && e.price && e.price > 0.1 && !Number.isNaN(e.price));

  const groups = [];

  // agrupar por similitud
  for (const item of prepared) {
    let matchedIndex = -1;
    if (groups.length) {
      const candidates = groups.map(g => g.canonicalNormalized);
      const matches = stringSimilarity.findBestMatch(item.normalized, candidates);
      const best = matches.bestMatch;
      if (best && best.rating >= similarityThreshold) matchedIndex = matches.bestMatchIndex;
    }

    if (matchedIndex >= 0) groups[matchedIndex].entries.push(item);
    else groups.push({ canonicalNormalized: item.normalized, entries: [item] });
  }

  // seleccionar mejor precio por grupo
  const aggregated = groups.map(g => {
    const bestEntry = g.entries.reduce((best, curr) =>
      !best || curr.unitPrice < best.unitPrice ? curr : best
    , null);
    const productLabel = chooseCanonicalName(g.entries);

    return {
      product: productLabel,
      bestPrice: Number(bestEntry.price).toFixed(3),
      unitPrice: Number(bestEntry.unitPrice).toFixed(3),
      source: bestEntry.source
    };
  });

  // ordenar alfabéticamente
  aggregated.sort((a, b) => a.product.localeCompare(b.product, "es"));
  return aggregated;
}
