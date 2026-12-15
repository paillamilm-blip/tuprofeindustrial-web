/** Nombre del archivo desde la ruta del asset, sin la consulta de caché `?v=`. */
export function nombreDeDescarga(url: string): string {
  return url.split("?")[0].split("/").pop() || "video.mp4";
}

/**
 * Agrega el token de sesión a los assets del cockpit. El reproductor ya lo hace;
 * sin él, una descarga con la cookie vencida devuelve 401 del candado del PIN.
 */
export function urlConToken(url: string, token: string): string {
  if (!token || !url.startsWith("/motor-assets/")) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}token=${encodeURIComponent(token)}`;
}

/**
 * Guarda el archivo bajándolo como blob. Safari en iPhone ve `video/mp4`, lo abre y
 * lo reproduce ignorando el atributo `download`, así que el enlace directo nunca
 * llega al celular: con el blob el sistema ofrece «Guardar en Archivos».
 */
export async function descargarArchivo(url: string, token: string): Promise<void> {
  const respuesta = await fetch(urlConToken(url, token));
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  const blob = await respuesta.blob();
  const objectUrl = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = objectUrl;
  enlace.download = nombreDeDescarga(url);
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  // El guardado en iOS arranca después del clic; retirar la URL antes corta la descarga.
  setTimeout(() => URL.revokeObjectURL(objectUrl), 2000);
}