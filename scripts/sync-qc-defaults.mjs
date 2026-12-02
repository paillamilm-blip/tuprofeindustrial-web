#!/usr/bin/env node
/**
 * Sincroniza `.qc-local-state.json` hacia `app/grilla/grilla-data.ts`:
 * todo video marcado como `"approved"` pierde automáticamente `qcDefaultPending: true`
 * para que nunca reaparezca en Control de Calidad en Vercel u otro dispositivo.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const statePath = path.join(root, ".qc-local-state.json");
const dataPath = path.join(root, "app/grilla/grilla-data.ts");
const checkOnly = process.argv.includes("--check");

if (!fs.existsSync(statePath) || !fs.existsSync(dataPath)) {
  process.exit(0);
}

const state = JSON.parse(fs.readFileSync(statePath, "utf8"));
const approvedKeys = Object.entries(state.qcStatus ?? {})
  .filter(([, status]) => status === "approved")
  .map(([key]) => key);

if (approvedKeys.length === 0) {
  process.exit(0);
}

let content = fs.readFileSync(dataPath, "utf8");
let removed = 0;

for (const qcKey of approvedKeys) {
  const isIg = qcKey.endsWith("_ig");
  const isTt = qcKey.endsWith("_tt");
  if (!isIg && !isTt) continue;

  const actionId = qcKey.slice(0, -3);
  const idIdx = content.indexOf(`id: "${actionId}"`);
  if (idIdx === -1) continue;

  const nextActionIdx = content.indexOf("id: \"", idIdx + 10);
  const blockEnd = nextActionIdx === -1 ? content.length : nextActionIdx;
  const block = content.slice(idIdx, blockEnd);

  const laneMarker = isIg ? "ig: {" : "tiktok: {";
  const laneIdx = block.indexOf(laneMarker);
  if (laneIdx === -1) continue;

  const nextLaneEnd = isIg ? block.indexOf("tiktok: {", laneIdx) : block.length;
  const laneSlice = block.slice(laneIdx, nextLaneEnd === -1 ? block.length : nextLaneEnd);

  const cleanedLane = laneSlice.replace(/\n\s*qcDefaultPending:\s*true,\s*/g, "\n");
  if (cleanedLane !== laneSlice) {
    removed++;
    content =
      content.slice(0, idIdx + laneIdx) +
      cleanedLane +
      content.slice(idIdx + (nextLaneEnd === -1 ? block.length : nextLaneEnd));
  }
}

if (removed > 0) {
  if (checkOnly) {
    console.error(`❌ ${removed} video(s) ya aprobados siguen con qcDefaultPending: true en grilla-data.ts. Corre: npm run sync-qc`);
    process.exit(1);
  }
  fs.writeFileSync(dataPath, content, "utf8");
  console.log(`✅ sync-qc: limpiados ${removed} qcDefaultPending: true de videos ya aprobados.`);
} else {
  console.log("✅ sync-qc: grilla-data.ts al día con Control de Calidad.");
}
