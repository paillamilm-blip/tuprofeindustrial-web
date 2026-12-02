import os from "node:os";
import path from "node:path";
import fs from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

/**
 * Resuelve rutas portables (`~/...` o relativas a `TPI_PUBLICAR_DIR`) al home del usuario actual
 * para que la grilla funcione en cualquier PC (macOS, Windows o Linux) sin rutas fijas.
 */
export function resolvePortablePath(rawPath: string): string | null {
  const clean = String(rawPath ?? "").trim();
  if (!clean || clean.includes("..")) return null;

  const home = os.homedir();
  const baseCustom = process.env.TPI_PUBLICAR_DIR?.trim();

  let resolved: string;
  if (clean.startsWith("~/")) {
    resolved = path.join(home, clean.slice(2));
  } else if (clean.startsWith("/Users/documentos/")) {
    resolved = path.join(home, clean.slice("/Users/documentos/".length));
  } else if (path.isAbsolute(clean)) {
    resolved = clean;
  } else if (baseCustom) {
    resolved = path.resolve(baseCustom, clean);
  } else {
    return null;
  }

  const normalized = path.normalize(resolved);
  if (!normalized.startsWith(path.normalize(home))) {
    return null;
  }
  return normalized;
}

export async function openPathInLocalFileManager(
  rawPath: string
): Promise<{ opened: boolean; path: string }> {
  if (process.env.VERCEL) {
    return { opened: false, path: rawPath };
  }
  const resolved = resolvePortablePath(rawPath);
  if (!resolved) {
    return { opened: false, path: rawPath };
  }

  try {
    const target = fs.existsSync(resolved) ? resolved : path.dirname(resolved);
    if (!fs.existsSync(target)) {
      return { opened: false, path: resolved };
    }
    const isDir = fs.statSync(target).isDirectory();

    if (process.platform === "darwin") {
      await execFileAsync("open", isDir ? [target] : ["-R", target]);
      return { opened: true, path: target };
    }
    if (process.platform === "win32") {
      await execFileAsync("explorer.exe", isDir ? [target] : [`/select,${target}`]);
      return { opened: true, path: target };
    }
    await execFileAsync("xdg-open", [isDir ? target : path.dirname(target)]);
    return { opened: true, path: target };
  } catch {
    return { opened: false, path: resolved };
  }
}
