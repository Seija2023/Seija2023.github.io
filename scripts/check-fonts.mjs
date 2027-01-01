import console from "node:console";
import { resolve } from "node:path";

import { assertCoverage, auditFonts } from "../src/plugins/journalFonts.mjs";

const root = resolve(import.meta.dirname, "..");
const report = auditFonts(resolve(root, "dist"), root);
assertCoverage(report);
console.log(`Journal SC: ${report.pages} pages, ${report.required.size} CJK characters, 0 missing`);
