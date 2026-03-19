"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchType = void 0;
exports.compareRows = compareRows;
const string_similarity_1 = __importDefault(require("string-similarity"));
const parse_service_1 = require("./parse.service");
var MatchType;
(function (MatchType) {
    MatchType["EXACT"] = "EXACT";
    MatchType["FUZZY"] = "FUZZY";
    MatchType["NONE"] = "NONE";
})(MatchType || (exports.MatchType = MatchType = {}));
function compareRows(baseRows, targetRows, threshold = 0.80) {
    const results = [];
    const targetSignatures = targetRows.map((r) => ({
        row: r,
        sig: (0, parse_service_1.normalizeForMatch)(r),
    }));
    for (const base of baseRows) {
        const baseSig = (0, parse_service_1.normalizeForMatch)(base);
        if (!baseSig) {
            results.push({ base, target: null, matchType: MatchType.NONE, score: 0 });
            continue;
        }
        let bestScore = 0;
        let bestTarget = null;
        for (const target of targetSignatures) {
            const score = string_similarity_1.default.compareTwoStrings(baseSig, target.sig);
            if (score > bestScore) {
                bestScore = score;
                bestTarget = target.row;
            }
        }
        if (bestScore === 1) {
            results.push({ base, target: bestTarget, matchType: MatchType.EXACT, score: 1 });
        }
        else if (bestScore >= threshold) {
            results.push({ base, target: bestTarget, matchType: MatchType.FUZZY, score: Number(bestScore.toFixed(4)) });
        }
        else {
            results.push({ base, target: null, matchType: MatchType.NONE, score: Number(bestScore.toFixed(4)) });
        }
    }
    return results;
}
//# sourceMappingURL=compare.service.js.map