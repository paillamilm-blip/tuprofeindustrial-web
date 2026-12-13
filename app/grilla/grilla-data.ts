export type DayKey =
  | "lun30"
  | "mar01"
  | "mie02"
  | "jue03"
  | "vie04"
  | "sab05"
  | "dom06";

export type CategoryType = "video" | "story" | "carrusel" | "facebook" | "whatsapp";

export interface CopyAction {
  key: string;
  label: string;
  text: string;
  tone?: "primary" | "default" | "green";
  waShare?: boolean;
}

export interface DualChannelTrack {
  theme: string;
  durationTarget: string;
  visualFocus: string;
  mp4Url?: string;
  mp4Label?: string;
  coverUrl?: string;
  coverName?: string;
  finderPath?: string;
  qcDefaultPending?: boolean;
}

export interface DualChannelSpec {
  ig: DualChannelTrack;
  tiktok: DualChannelTrack;
}

export interface ActionItem {
  id: string;
  time: string;
  minutesFromMidnight: number;
  category: CategoryType;
  role: "matias" | "agente";
  title: string;
  detail: string;
  dual?: DualChannelSpec;
  copies?: CopyAction[];
  openUrl?: { label: string; url: string };
  videoDownloadUrl?: string;
  videoLabel?: string;
  finderPath?: string;
  qcDefaultPending?: boolean;
  assetPreview?: {
    url: string;
    downloadUrl: string;
    name: string;
  };
}

export interface CarouselGroup {
  id: string;
  title: string;
  subtitle: string;
  folderPath: string;
  sheetUrl?: string;
  slides: { num: string; name: string; file: string }[];
}

export interface StoryAsset {
  id: string;
  title: string;
  tag: string;
  url: string;
  downloadName: string;
}

export interface VideoAsset {
  id: string;
  time: string;
  title: string;
  duration: string;
  mp4Url: string;
  mp4Name: string;
  coverUrl: string;
  coverName: string;
}

export interface DaySchedule {
  key: DayKey;
  shortLabel: string;
  fullLabel: string;
  isoDate: string;
  actions: ActionItem[];
  videos: VideoAsset[];
  carousels: CarouselGroup[];
  stories: StoryAsset[];
  storiesSheetUrl?: string;
}

export interface BackupVideoItem {
  id: string;
  title: string;
  duration: string;
  theme: string;
  status: string;
  statusTone: "inedito" | "parcial";
  note: string;
  mp4Url: string;
  mp4Name: string;
  coverUrl?: string;
  coverName?: string;
  finderPath?: string;
  copyText: string;
  /** Peso del MP4 en MiB, medido sobre el archivo publicado (lo lee la vista de parejas). */
  sizeMb?: number;
  /** Entra por defecto a Control de Calidad igual que los carriles duales de DAYS_DATA. */
  qcDefaultPending?: boolean;
  /** true = tema decidido pero la pieza todavía no se ha renderizado (sin MP4 ni portada). */
  pendiente?: boolean;
}

export const SUPERPROF_URL =
  "https://www.superprof.cl/ingeniero-industrial-diplomado-docencia-innovacion-educacion-superior-clases-calculo-algebra-fisica.html";

export const WEB_URL = "https://tuprofeindustrial-web.vercel.app/";
export const WHATSAPP_URL = "https://wa.me/56957936649";
export const FORMULARIO_MAESTRO_PDF = "/formulario_maestro_ingenieria.pdf";
export const SIMULACRO_M1_PDF = "/simulacro-paes-m1.pdf";

export const QUICK_APPS = [
  { label: "📱 TikTok", url: "https://www.tiktok.com/@tuprofeindustrial" },
  { label: "📸 Instagram", url: "https://www.instagram.com/tuprofeindustrial/" },
  { label: "👥 Facebook", url: "https://www.facebook.com/people/Tuprofeindustrial/61596403543170/" },
  { label: "🚀 Metricool", url: "https://app.metricool.com" },
] as const;

export const SLIDE_NAMES_9 = [
  { num: "01", name: "Portada", file: "slide_01_portada.png" },
  { num: "02", name: "2do Gancho", file: "slide_02_segundo_gancho.png" },
  { num: "03", name: "Enunciado", file: "slide_03_enunciado.png" },
  { num: "04", name: "Paso 1", file: "slide_04_paso_1.png" },
  { num: "05", name: "Desarrollo", file: "slide_05_desarrollo_final.png" },
  { num: "06", name: "Descarte", file: "slide_06_descarte.png" },
  { num: "07", name: "Formulario", file: "slide_07_formulario.png" },
  { num: "08", name: "Acertijo", file: "slide_08_acertijo.png" },
  { num: "09", name: "Cierre DM", file: "slide_09_cta_dm.png" },
];

export const SLIDE_NAMES_8 = [
  { num: "01", name: "Portada", file: "slide_01_portada.png" },
  { num: "02", name: "2do Gancho", file: "slide_02_segundo_gancho.png" },
  { num: "03", name: "Enunciado", file: "slide_03_enunciado.png" },
  { num: "04", name: "Paso 1", file: "slide_04_paso_1.png" },
  { num: "05", name: "Desarrollo", file: "slide_05_desarrollo_final.png" },
  { num: "06", name: "Descarte", file: "slide_06_descarte.png" },
  { num: "07", name: "Formulario", file: "slide_07_formulario.png" },
  { num: "08", name: "Cierre DM", file: "slide_08_cta_dm.png" },
];

const PINNED_COMMENT_TUTORIAS =
  "📌 ¿Quieres el PDF gratuito del Formulario Maestro o preparar tus exámenes? Comenta «FORMULARIO» y te envío el resumen al DM, o comenta «TUTORÍA» para evaluar tu caso (Tutorías personalizadas, Nivelación de Contenidos e Intensivo de Ingeniería) 📩📲";

const PINNED_COMMENT_NOCHE =
  "📌 ¿Quieres dominar Funciones, Cálculo y Física con método de Ingeniero Industrial? Comenta «TUTORÍA» aquí abajo y te envío por DM la info de cupos (online en todo Chile y presencial en Santiago), o comenta «FORMULARIO» por el PDF gratuito 📲";

export const DAYS_DATA: Record<DayKey, DaySchedule> = {
  lun30: {
    key: "lun30",
    shortLabel: "Lun",
    fullLabel: "Lunes 14 Dic",
    isoDate: "2026-12-14",
    actions: [
      {
        id: "lun-1300-video",
        time: "12:30",
        minutesFromMidnight: 12 * 60 + 30,
        category: "video",
        role: "matias",
        title: "Cálculo 1 · 3 errores al derivar en examen de repetición",
        detail:
          "Dual · IG: consola_error Rojo (producto, cadena, +C) | TikTok: cuaderno_del_profe (derivada de √(x² + 1) con tangente).",
        videoDownloadUrl: "/motor-assets/videos/LUN14-1230-IG-ERRORES-EXAMEN.mp4?v=202612131305",
        videoLabel: "LUN14-1230-IG-ERRORES-EXAMEN.mp4 + LUN14-1230-TIKTOK-ERRORES-EXAMEN.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/LUN14-1230-IG-ERRORES-EXAMEN.jpg?v=202612131305",
          downloadUrl: "/motor-assets/portadas/LUN14-1230-IG-ERRORES-EXAMEN.jpg?v=202612131305",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_error · Rojo",
            durationTarget: "50 s · 3 errores en Cálculo 1",
            visualFocus: "Producto (x·e^x)', cadena en √(x² + 1) e integral con +C",
            mp4Url: "/motor-assets/videos/LUN14-1230-IG-ERRORES-EXAMEN.mp4?v=202612131305",
            mp4Label: "LUN14-1230-IG-ERRORES-EXAMEN.mp4",
            coverUrl: "/motor-assets/portadas/LUN14-1230-IG-ERRORES-EXAMEN.jpg?v=202612131305",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Lunes 14-12/1230_IG_Errores_Derivadas/LUN14-1230-IG-ERRORES-EXAMEN.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Rojo",
            durationTarget: "35 s · Cadena en √(x² + 1)",
            visualFocus: "Cómo derivar √(x² + 1) paso a paso sin olvidar el 2x",
            mp4Url: "/motor-assets/videos/LUN14-1230-TIKTOK-ERRORES-EXAMEN.mp4?v=202612131305",
            mp4Label: "LUN14-1230-TIKTOK-ERRORES-EXAMEN.mp4",
            coverUrl: "/motor-assets/portadas/LUN14-1230-TIKTOK-ERRORES-EXAMEN.jpg?v=202612131305",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Lunes 14-12/1230_TikTok_Errores_Derivadas/LUN14-1230-TIKTOK-ERRORES-EXAMEN.mp4",
          },
        },
        copies: [
          {
            key: "lun1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `Ejercicios resueltos de Cálculo 1 para examen de repetición: estos 3 errores al derivar e integrar (regla del producto, cadena en √(x² + 1) y +C en ∫1/x dx) cuestan el ramo.

👉 Guárdalo antes de rendir y escríbeme «EXAMEN» por interno si quieres prepararlo.

#calculo1 #derivadas #examenderepeticion #ejerciciosresueltos #tuprofeindustrial`,
          },
          {
            key: "lun1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `Cómo derivar √(x² + 1) paso a paso sin perder puntos en tu examen de repetición de Cálculo 1. Escríbeme «EXAMEN» por interno.

#calculo1 #derivadas #examenderepeticion #ejerciciosresueltos #tuprofeindustrial`,
          },
          {
            key: "lun1300-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "lun-1330-wa",
        time: "13:30",
        minutesFromMidnight: 13 * 60 + 30,
        category: "whatsapp",
        role: "matias",
        title: "Difusión WhatsApp: Examen de repetición Cálculo 1",
        detail: "Compartir los 3 errores al derivar y abrir cupos para exámenes de diciembre.",
        copies: [
          {
            key: "lun1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Hola! 👋 Hoy en @tuprofeindustrial partimos la semana con Cálculo 1 para exámenes de repetición: los 3 errores más frecuentes al derivar producto, raíces con cadena e integrales. Si necesitas preparar tu examen o nivelación de verano con Tutorías personalizadas, escríbeme por acá y coordinamos 📐🚀`,
          },
        ],
      },
      {
        id: "lun-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Reto mental · ¿Cuánto es 35² sin calculadora?",
        detail:
          "Dual · IG: consola_reto Verde (demostración (10n+5)²) | TikTok (18:30): cuaderno_del_profe (cuenta atrás 5 s).",
        videoDownloadUrl: "/motor-assets/videos/LUN14-2100-IG-CUADRADO-5.mp4?v=202612131305",
        videoLabel: "LUN14-2100-IG-CUADRADO-5.mp4 + LUN14-1830-TIKTOK-CUADRADO-5.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/LUN14-2100-IG-CUADRADO-5.jpg?v=202612131305",
          downloadUrl: "/motor-assets/portadas/LUN14-2100-IG-CUADRADO-5.jpg?v=202612131305",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_reto · Verde",
            durationTarget: "47 s · Demostración (10n + 5)²",
            visualFocus: "Factorización 100n(n + 1) + 25 aplicada a 35² y 65²",
            mp4Url: "/motor-assets/videos/LUN14-2100-IG-CUADRADO-5.mp4?v=202612131305",
            mp4Label: "LUN14-2100-IG-CUADRADO-5.mp4",
            coverUrl: "/motor-assets/portadas/LUN14-2100-IG-CUADRADO-5.jpg?v=202612131305",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Lunes 14-12/2100_IG_Cuadrado_5/LUN14-2100-IG-CUADRADO-5.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Verde",
            durationTarget: "25 s · Cuenta atrás 5 s (18:30)",
            visualFocus: "Truco 3 × 4 = 12 + cierre 25 → 1225 y reto 75²",
            mp4Url: "/motor-assets/videos/LUN14-1830-TIKTOK-CUADRADO-5.mp4?v=202612131305",
            mp4Label: "LUN14-1830-TIKTOK-CUADRADO-5.mp4",
            coverUrl: "/motor-assets/portadas/LUN14-1830-TIKTOK-CUADRADO-5.jpg?v=202612131305",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Lunes 14-12/1830_TikTok_Cuadrado_5/LUN14-1830-TIKTOK-CUADRADO-5.mp4",
          },
        },
        copies: [
          {
            key: "lun2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `Nivelación matemática y PAES invierno: ¿por qué 35² = 1225 sale en 2 segundos sin calculadora? Demostración de (10n + 5)² = 100n(n + 1) + 25.

✍️ Ahora tú: ¿75² es 5625 o 4925? Comenta tu respuesta 👇

#nivelacionmatematica #paesinvierno #ejerciciosresueltos #tuprofeindustrial`,
          },
          {
            key: "lun2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `¿35² sin calculadora en 5 segundos? Ahora tú: ¿75² es 5625 o 4925? Comenta antes de revisar 👇

#nivelacionmatematica #paesinvierno #calculomental #tuprofeindustrial`,
          },
          {
            key: "lun2100-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_NOCHE,
          },
        ],
      },
    ],
    videos: [
      {
        id: "vid-lun-1230-ig",
        time: "12:30",
        title: "IG Consola Error: 3 errores al derivar (Cálculo 1)",
        duration: "50s",
        mp4Url: "/motor-assets/videos/LUN14-1230-IG-ERRORES-EXAMEN.mp4",
        mp4Name: "LUN14-1230-IG-ERRORES-EXAMEN.mp4",
        coverUrl: "/motor-assets/portadas/LUN14-1230-IG-ERRORES-EXAMEN.jpg",
        coverName: "LUN14-1230-IG-ERRORES-EXAMEN.jpg",
      },
      {
        id: "vid-lun-1230-tt",
        time: "12:30",
        title: "TikTok Cuaderno: Derivada de √(x² + 1)",
        duration: "35s",
        mp4Url: "/motor-assets/videos/LUN14-1230-TIKTOK-ERRORES-EXAMEN.mp4",
        mp4Name: "LUN14-1230-TIKTOK-ERRORES-EXAMEN.mp4",
        coverUrl: "/motor-assets/portadas/LUN14-1230-TIKTOK-ERRORES-EXAMEN.jpg",
        coverName: "LUN14-1230-TIKTOK-ERRORES-EXAMEN.jpg",
      },
      {
        id: "vid-lun-2100-ig",
        time: "21:00",
        title: "IG Consola Reto: ¿Por qué 35² = 1225?",
        duration: "47s",
        mp4Url: "/motor-assets/videos/LUN14-2100-IG-CUADRADO-5.mp4",
        mp4Name: "LUN14-2100-IG-CUADRADO-5.mp4",
        coverUrl: "/motor-assets/portadas/LUN14-2100-IG-CUADRADO-5.jpg",
        coverName: "LUN14-2100-IG-CUADRADO-5.jpg",
      },
      {
        id: "vid-lun-1830-tt",
        time: "18:30",
        title: "TikTok Cuaderno: ¿35² sin calculadora?",
        duration: "25s",
        mp4Url: "/motor-assets/videos/LUN14-1830-TIKTOK-CUADRADO-5.mp4",
        mp4Name: "LUN14-1830-TIKTOK-CUADRADO-5.mp4",
        coverUrl: "/motor-assets/portadas/LUN14-1830-TIKTOK-CUADRADO-5.jpg",
        coverName: "LUN14-1830-TIKTOK-CUADRADO-5.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },

  mar01: {
    key: "mar01",
    shortLabel: "Mar",
    fullLabel: "Martes 08 Dic",
    isoDate: "2026-12-08",
    actions: [
      {
        id: "mar-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Física · Ley de Hooke: 3 errores (IG) y ¿vuelve igual? (TikTok)",
        detail:
          "Dual · IG: consola_error Rojo (83.6s) | TikTok: pizarra_acrilica (78.0s deformación permanente).",
        videoDownloadUrl: "/motor-assets/videos/COMODIN-ig-hooke.mp4?v=2",
        videoLabel: "COMODIN-ig-hooke.mp4 + COMODIN-tiktok-hooke.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/COMODIN-ig-hooke.jpg",
          downloadUrl: "/motor-assets/portadas/COMODIN-ig-hooke.jpg",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_error · Rojo Alerta",
            durationTarget: "83.6 s · 3 Errores Hooke",
            visualFocus: "Unidades en m, extensión Δx y límite elástico 10 cm",
            mp4Url: "/motor-assets/videos/COMODIN-ig-hooke.mp4?v=2",
            mp4Label: "COMODIN-ig-hooke.mp4",
            coverUrl: "/motor-assets/portadas/COMODIN-ig-hooke.jpg",
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "78.0 s · Límite elástico en vivo",
            visualFocus: "Sobrecarga 15 cm vs carga sana 5 cm con resorte animado",
            mp4Url: "/motor-assets/videos/COMODIN-tiktok-hooke.mp4?v=3",
            mp4Label: "COMODIN-tiktok-hooke.mp4",
            coverUrl: "/motor-assets/portadas/COMODIN-tiktok-hooke.jpg",
          },
        },
        copies: [
          {
            key: "mar1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `Estos 3 errores arruinan una cuenta correcta con la Ley de Hooke (F = k·x) ⚠️🧲

1️⃣ Meter centímetros en lugar de metros.
2️⃣ Usar el largo total en vez de la extensión Δx = 0,25 − 0,20 = 0,05 m.
3️⃣ Ignorar el límite elástico (deformación permanente).

👉 Dentro del límite: ¿qué fuerza corresponde a 8 cm de extensión con k = 200 N/m?
📲 Mándaselo por DM a tu compañero de Física y guárdalo.
💬 Comenta «FORMULARIO» por el PDF gratuito al DM o «TUTORÍA» si quieres preparar tus pruebas.

#ejerciciosresuelto #tuprofeindustrial #fisica #leydehooke #ingenieria #chile`,
          },
          {
            key: "mar1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `Si sueltas el resorte, ¿siempre vuelve igual? ⚠️🧲 Con límite elástico de 10 cm, pasar a 15 cm deja deformación permanente (F = 0 N no siempre significa x = 0 cm). 🔥 Reto al final: si llegamos a 12 cm y descargamos, ¿cuánto queda? Comenta tu respuesta 👇 #ejerciciosresuelto #tuprofeindustrial #fisica #leydehooke #paes #ingenieria`,
          },
          {
            key: "mar1300-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "mar-1330-wa",
        time: "13:30",
        minutesFromMidnight: 13 * 60 + 30,
        category: "whatsapp",
        role: "matias",
        title: "Difusión WhatsApp: Ley de Hooke F = k·x (3 Errores Clásicos)",
        detail: "Enviar resumen práctico a contactos y recordar disponibilidad de diciembre.",
        copies: [
          {
            key: "mar1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Buen martes! 🧲 Hoy a las 13:00 vimos los 3 errores que arruinan un ejercicio de Ley de Hooke (unidades en metros, usar Δx y revisar el límite elástico). Si tienes examen final esta o la próxima semana, escríbeme para agendar tu Tutoría personalizada 💬`,
          },
        ],
      },
      {
        id: "mar-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Pitágoras · Reto de 5 segundos: El cateto que falta (aquí se resta)",
        detail:
          "Dual · IG: consola_reto Verde (37.9s) | TikTok: pizarra_acrilica (62.9s ritmo pausado).",
        videoDownloadUrl: "/motor-assets/videos/PAREJA4-INSTAGRAM-CATETO.mp4?v=2",
        videoLabel: "PAREJA4-INSTAGRAM-CATETO.mp4 + PAREJA4-TIKTOK-CATETO.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/PAREJA4-INSTAGRAM-CATETO.jpg",
          downloadUrl: "/motor-assets/portadas/PAREJA4-INSTAGRAM-CATETO.jpg",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_reto · Verde",
            durationTarget: "37.9 s · ¿El 80% falla?",
            visualFocus: "Triángulo 13 cm y 5 cm → 12 cm + reto 6 y 8 cm",
            mp4Url: "/motor-assets/videos/PAREJA4-INSTAGRAM-CATETO.mp4?v=2",
            mp4Label: "PAREJA4-INSTAGRAM-CATETO.mp4",
            coverUrl: "/motor-assets/portadas/PAREJA4-INSTAGRAM-CATETO.jpg",
          },
          tiktok: {
            theme: "pizarra_acrilica · Verde",
            durationTarget: "62.9 s · Ejemplo 3-4-5 + Reto 5 s",
            visualFocus: "Ejemplo paso a paso + cuenta regresiva 5 s (5-12-13)",
            mp4Url: "/motor-assets/videos/PAREJA4-TIKTOK-CATETO.mp4?v=2",
            mp4Label: "PAREJA4-TIKTOK-CATETO.mp4",
            coverUrl: "/motor-assets/portadas/PAREJA4-TIKTOK-CATETO.jpg",
          },
        },
        copies: [
          {
            key: "mar2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `¿Puedes resolverlo mentalmente en 5 segundos?
El 80 % suma los dos lados cuando ya tiene la hipotenusa (13 cm y 5 cm) y cae en la trampa.

🔥 Tu reto al final: si los catetos miden 6 cm y 8 cm, ¿cuánto mide la hipotenusa? Comenta tu resultado sin mirar.

👉 Guárdalo para tu próxima prueba.

#ejerciciosresuelto #tuprofeindustrial #matematicas #paes #pitagoras`,
          },
          {
            key: "mar2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `¿El 80 % falla aquí: sumas o restas cuando ya tienes la hipotenusa?
Primero un ejemplo paso a paso (5 cm y 3 cm) y luego tu reto de 5 segundos (13 cm y 5 cm).

🔥 Comenta si sacaste el cateto antes que terminara la cuenta regresiva.

👉 Guárdalo para practicar.

#ejerciciosresuelto #tuprofeindustrial #matematicas #paes #pitagoras`,
          },
          {
            key: "mar2100-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_NOCHE,
          },
        ],
      },
    ],
    videos: [
      {
        id: "vid-mar-1300-ig",
        time: "13:00",
        title: "IG Consola Error: 3 Errores con Ley de Hooke",
        duration: "83.6s",
        mp4Url: "/motor-assets/videos/COMODIN-ig-hooke.mp4?v=2",
        mp4Name: "COMODIN-ig-hooke.mp4",
        coverUrl: "/motor-assets/portadas/COMODIN-ig-hooke.jpg",
        coverName: "COMODIN-ig-hooke.jpg",
      },
      {
        id: "vid-mar-1300-tt",
        time: "13:00",
        title: "TikTok Pizarra: El Resorte de la Ley de Hooke",
        duration: "78.0s",
        mp4Url: "/motor-assets/videos/COMODIN-tiktok-hooke.mp4?v=3",
        mp4Name: "COMODIN-tiktok-hooke.mp4",
        coverUrl: "/motor-assets/portadas/COMODIN-tiktok-hooke.jpg",
        coverName: "COMODIN-tiktok-hooke.jpg",
      },
      {
        id: "vid-mar-2100-ig",
        time: "21:00",
        title: "IG Consola Reto: El cateto que falta (aquí se resta)",
        duration: "37.9s",
        mp4Url: "/motor-assets/videos/PAREJA4-INSTAGRAM-CATETO.mp4?v=2",
        mp4Name: "PAREJA4-INSTAGRAM-CATETO.mp4",
        coverUrl: "/motor-assets/portadas/PAREJA4-INSTAGRAM-CATETO.jpg",
        coverName: "PAREJA4-INSTAGRAM-CATETO.jpg",
      },
      {
        id: "vid-mar-2100-tt",
        time: "21:00",
        title: "TikTok Pizarra: Reto 5s el cateto que falta",
        duration: "62.9s",
        mp4Url: "/motor-assets/videos/PAREJA4-TIKTOK-CATETO.mp4?v=2",
        mp4Name: "PAREJA4-TIKTOK-CATETO.mp4",
        coverUrl: "/motor-assets/portadas/PAREJA4-TIKTOK-CATETO.jpg",
        coverName: "PAREJA4-TIKTOK-CATETO.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },

  mie02: {
    key: "mie02",
    shortLabel: "Mié",
    fullLabel: "Miércoles 09 Dic",
    isoDate: "2026-12-09",
    actions: [
      {
        id: "mie-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Funciones · Signo de una función: ¿positiva o negativa?",
        detail:
          "Dual · IG: consola_noche Ámbar (42.7s) | TikTok: consola_noche (25.9s).",
        videoDownloadUrl: "/motor-assets/videos/PAREJA8-IG-SIGNO.mp4?v=7",
        videoLabel: "PAREJA8-IG-SIGNO.mp4 + PAREJA8-TIKTOK-SIGNO.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/PAREJA8-IG-SIGNO.jpg",
          downloadUrl: "/motor-assets/portadas/PAREJA8-IG-SIGNO.jpg",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Ámbar",
            durationTarget: "42.7 s · Mapa de signos",
            visualFocus: "Ceros en -2 y 2 + punto de prueba f(0) = -4 < 0",
            mp4Url: "/motor-assets/videos/PAREJA8-IG-SIGNO.mp4?v=7",
            mp4Label: "PAREJA8-IG-SIGNO.mp4",
            coverUrl: "/motor-assets/portadas/PAREJA8-IG-SIGNO.jpg",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Naranja",
            durationTarget: "25.0 s · Áreas en vivo",
            visualFocus: "Recta de signos + parábola f(x) = x² - 4",
            mp4Url: "/motor-assets/videos/PAREJA8-TIKTOK-SIGNO.mp4?v=202612091151",
            mp4Label: "PAREJA8-TIKTOK-SIGNO.mp4",
            coverUrl: "/motor-assets/portadas/PAREJA8-TIKTOK-SIGNO.jpg?v=202612091151",
},
        },
        copies: [
          {
            key: "mie1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `Signo de una función: positiva o negativa sin adivinar 🧠📈

Para f(x) = x² - 4:
1️⃣ Encuentra los ceros: x = -2 y x = 2.
2️⃣ Evalúa un punto de prueba en el centro: f(0) = -4 < 0.
3️⃣ Concluye los intervalos sin probar mil valores.

🔥 Ahora tú: ¿Dónde es negativa g(x) = x² - 9? Comenta el intervalo.
📲 Guárdalo para tu certamen y compártelo por DM con tu grupo de Cálculo.
💬 Comenta «FORMULARIO» por el PDF al DM o «TUTORÍA» para entrenar ejercicios paso a paso.

#ejerciciosresuelto #tuprofeindustrial #funciones #calculo #ingenieria #universidad`,
          },
          {
            key: "mie1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `Signo de una función: positiva o negativa sin adivinar ¿Dónde es negativa g(x) = x² − 9? Te leo en comentarios 👇

#ejerciciosresuelto

#tuprofeindustrial #signodeunafuncion #funciones #calculo`,
          },
          {
            key: "mie1300-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "mie-1330-wa",
        time: "13:30",
        minutesFromMidnight: 13 * 60 + 30,
        category: "whatsapp",
        role: "matias",
        title: "Difusión WhatsApp: Signo de una Función (Positiva vs Negativa)",
        detail: "Compartir método visual con raíces sobre el eje X.",
        copies: [
          {
            key: "mie1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Mitad de semana! 🚀 Hoy a las 13:00 vimos cómo leer el *Signo de una función* sin adivinar: las raíces cortan el eje X y definen las zonas donde f(x) > 0 o f(x) < 0. Si quieres asegurar tu nota final con Tutorías personalizadas, escríbeme y reservamos bloque 📐`,
          },
        ],
      },
      {
        id: "mie-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Funciones · Mito de Paridad: ¿toda función es par o impar?",
        detail:
          "Dual · IG: consola_mito Morado (45.0s) | TikTok: consola_mito (26.6s).",
        videoDownloadUrl: "/motor-assets/videos/PAREJA7-IG-MITO-PARIDAD.mp4",
        videoLabel: "PAREJA7-IG-MITO-PARIDAD.mp4 + PAREJA7-TIKTOK-PARIDAD.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/PAREJA7-IG-MITO-PARIDAD.jpg",
          downloadUrl: "/motor-assets/portadas/PAREJA7-IG-MITO-PARIDAD.jpg",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_mito · Morado",
            durationTarget: "45.0 s · Test f(-x)",
            visualFocus: "f(x) = x² + x → ni par ni impar + reto x³ + 1",
            mp4Url: "/motor-assets/videos/PAREJA7-IG-MITO-PARIDAD.mp4",
            mp4Label: "PAREJA7-IG-MITO-PARIDAD.mp4",
            coverUrl: "/motor-assets/portadas/PAREJA7-IG-MITO-PARIDAD.jpg",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Morado",
            durationTarget: "29.2 s · Mito vs realidad",
            visualFocus: "Evaluación f(-x) = x² - x ≠ ±f(x) sobre gráfica",
            mp4Url: "/motor-assets/videos/PAREJA7-TIKTOK-PARIDAD.mp4?v=202612091250",
            mp4Label: "PAREJA7-TIKTOK-PARIDAD.mp4",
            coverUrl: "/motor-assets/portadas/PAREJA7-TIKTOK-PARIDAD.jpg?v=202612091250",
},
        },
        copies: [
          {
            key: "mie2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `¿Toda función es par o impar? ¡FALSO! ⚠️📉

Con f(x) = x² + x basta evaluar f(-x) = x² - x: no coincide ni con f(x) ni con -f(x). La paridad es una propiedad especial, no obligatoria.

🔥 Ahora tú: ¿g(x) = x³ + 1 es par, impar o ninguna? Te leo abajo.
📲 Envíale este test de 10 segundos a tu compañero de Cálculo y guárdalo.
💬 Comenta «FORMULARIO» por el PDF gratuito al DM o «TUTORÍA» si quieres preparar tus certámenes.

#ejerciciosresuelto #tuprofeindustrial #funciones #paridad #calculo #ingenieria`,
          },
          {
            key: "mie2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `Mito: ¿toda función es par o impar? ¿Y g(x) = x³ + 1? ¿Par, impar o ninguna? Te leo en comentarios 👇

#ejerciciosresuelto

#tuprofeindustrial #paridad #funciones #calculo`,
          },
          {
            key: "mie2100-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_NOCHE,
          },
        ],
      },
    ],
    videos: [
      {
        id: "vid-mie-1300-ig",
        time: "13:00",
        title: "IG Consola Pasos: Signo de una función",
        duration: "38.0s",
        mp4Url: "/motor-assets/videos/PAREJA8-IG-SIGNO.mp4?v=7",
        mp4Name: "PAREJA8-IG-SIGNO.mp4",
        coverUrl: "/motor-assets/portadas/PAREJA8-IG-SIGNO.jpg",
        coverName: "PAREJA8-IG-SIGNO.jpg",
      },
      {
        id: "vid-mie-1300-tt",
        time: "13:00",
        title: "TikTok Consola: Signo positiva o negativa",
        duration: "27.0s",
        mp4Url: "/motor-assets/videos/PAREJA8-TIKTOK-SIGNO.mp4?v=202612091151",
        mp4Name: "PAREJA8-TIKTOK-SIGNO.mp4",
        coverUrl: "/motor-assets/portadas/PAREJA8-TIKTOK-SIGNO.jpg?v=202612091151",
        coverName: "PAREJA8-TIKTOK-SIGNO.jpg",
      },
      {
        id: "vid-mie-2100-ig",
        time: "21:00",
        title: "IG Consola Mito: ¿Toda función es par o impar?",
        duration: "45.0s",
        mp4Url: "/motor-assets/videos/PAREJA7-IG-MITO-PARIDAD.mp4",
        mp4Name: "PAREJA7-IG-MITO-PARIDAD.mp4",
        coverUrl: "/motor-assets/portadas/PAREJA7-IG-MITO-PARIDAD.jpg",
        coverName: "PAREJA7-IG-MITO-PARIDAD.jpg",
      },
      {
        id: "vid-mie-2100-tt",
        time: "21:00",
        title: "TikTok Mito: ¿Toda función es par o impar?",
        duration: "26.6s",
        mp4Url: "/motor-assets/videos/PAREJA7-TIKTOK-PARIDAD.mp4?v=202612091250",
        mp4Name: "PAREJA7-TIKTOK-PARIDAD.mp4",
        coverUrl: "/motor-assets/portadas/PAREJA7-TIKTOK-PARIDAD.jpg?v=202612091250",
        coverName: "PAREJA7-TIKTOK-PARIDAD.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },

  jue03: {
    key: "jue03",
    shortLabel: "Jue",
    fullLabel: "Jueves 10 Dic",
    isoDate: "2026-12-10",
    actions: [
      {
        id: "jue-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Cálculo · Continuidad: ¿cuándo se rompe una función? (El hueco)",
        detail:
          "Dual · IG: consola_pasos Cian (44.3s) | TikTok: consola_pasos (26s).",
        videoDownloadUrl: "/motor-assets/videos/PAREJA5R-IG-CONTINUIDAD.mp4",
        videoLabel: "PAREJA5R-IG-CONTINUIDAD.mp4 + PAREJA5R-TIKTOK-CONTINUIDAD.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/PAREJA5R-IG-CONTINUIDAD.jpg",
          downloadUrl: "/motor-assets/portadas/PAREJA5R-IG-CONTINUIDAD.jpg",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_pasos · Cian",
            durationTarget: "44.3 s · 3 condiciones",
            visualFocus: "Discontinuidad evitable en f(x) = (x² - 4)/(x - 2)",
            mp4Url: "/motor-assets/videos/PAREJA5R-IG-CONTINUIDAD.mp4",
            mp4Label: "PAREJA5R-IG-CONTINUIDAD.mp4",
            coverUrl: "/motor-assets/portadas/PAREJA5R-IG-CONTINUIDAD.jpg",
          },
          tiktok: {
            theme: "consola_pasos · Cian",
            durationTarget: "26.0 s · El hueco en x = 2",
            visualFocus: "Límites laterales = 4 con hueco en x = 2",
            mp4Url: "/motor-assets/videos/PAREJA5R-TIKTOK-CONTINUIDAD.mp4?v=202612091918",
            mp4Label: "PAREJA5R-TIKTOK-CONTINUIDAD.mp4",
            coverUrl: "/motor-assets/portadas/PAREJA5R-TIKTOK-CONTINUIDAD.jpg?v=202612091918",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "jue1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `Cómo saber si una función es continua en un punto: valor, límite y límites laterales que coinciden. Con f(x) = (x² − 4)/(x − 2), el límite en x = 2 vale 4 pero f(2) no existe: es una discontinuidad evitable. #ejerciciosresuelto

✍️ Ahora tú: ¿Y en f(x) = 1/(x − 1), qué pasa en x = 1?

¿Lo resolviste igual? 👇

#tuprofeindustrial #continuidad #limites #calculo #ingenieria`,
          },
          {
            key: "jue1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `El hueco que rompe la gráfica: continuidad en un punto ¿Y si definimos f(2) = 4? Cuéntame en comentarios 👇

#ejerciciosresuelto

#tuprofeindustrial #continuidad #limites #calculo`,
          },
          {
            key: "jue1300-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "jue-1330-wa",
        time: "13:30",
        minutesFromMidnight: 13 * 60 + 30,
        category: "whatsapp",
        role: "matias",
        title: "Difusión WhatsApp: Continuidad y el Hueco en x = 2",
        detail: "Compartir diferencia entre f(2) y límite en cálculo.",
        copies: [
          {
            key: "jue1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Hola! 👋 En el video de las 13:00 vimos *Continuidad*: cuándo una función tiene un hueco en x = 2 aunque la curva parezca normal. Si estás preparando finales de diciembre o nivelación de Cálculo, escríbeme para coordinar tus Tutorías personalizadas 📐`,
          },
        ],
      },
      {
        id: "jue-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Dato Nocturno · Potencias: ¿Por qué a⁰ = 1? y 2⁻³ = 1/8",
        detail:
          "Dual · IG: consola_noche (55.5s a⁰ = 1) | TikTok: consola_noche (59.0s 2⁻³ = 1/8).",
        videoDownloadUrl: "/motor-assets/videos/NOCTURNO-01-elevado-a-cero.mp4",
        videoLabel: "NOCTURNO-01-elevado-a-cero.mp4 + NOCTURNO-02-exponente-negativo.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/NOCTURNO-01-elevado-a-cero.jpg",
          downloadUrl: "/motor-assets/portadas/NOCTURNO-01-elevado-a-cero.jpg",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Ámbar",
            durationTarget: "55.5 s · Escalera de potencias",
            visualFocus: "Curva 2ˣ pasando por (0, 1)",
            mp4Url: "/motor-assets/videos/NOCTURNO-01-elevado-a-cero.mp4",
            mp4Label: "NOCTURNO-01-elevado-a-cero.mp4",
            coverUrl: "/motor-assets/portadas/NOCTURNO-01-elevado-a-cero.jpg",
          },
          tiktok: {
            theme: "consola_noche · Ámbar",
            durationTarget: "59.0 s · Exponente negativo",
            visualFocus: "Área positiva x < 0 para 2⁻³ = 1/8",
            mp4Url: "/motor-assets/videos/NOCTURNO-02-exponente-negativo.mp4?v=202612090847",
            mp4Label: "NOCTURNO-02-exponente-negativo.mp4",
            coverUrl: "/motor-assets/portadas/NOCTURNO-02-exponente-negativo.jpg?v=202612090847",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "jue2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `¿Por qué cualquier número elevado a cero da 1 y no cero? 🌙⚡

En el Dato Nocturno de hoy: demostración paso a paso con la escalera descendente de potencias y la curva exponencial y = 2ˣ.

👉 Ahora tú: ¿Cuánto da (-3)⁰ y cuánto da -3⁰? Te leo en comentarios.
📲 Envíale esta demostración por DM a un compañero y guárdala.
💬 Comenta «TUTORÍA» para preparar certámenes o nivelación (o «FORMULARIO» por el PDF al DM).

#ejerciciosresuelto #tuprofeindustrial #datosnocturnos #ingenieria #calculo #chile`,
          },
          {
            key: "jue2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `¿Por qué un exponente negativo NO da un número negativo? 🌙⚡

2⁻³ no es -8: dividir entre la base invierte la operación y da 1/8.

👉 ¿Cuánto es (-2)⁻³ y cuánto es -(2)⁻³? Te leo en comentarios.
📲 Mándaselo por DM a ese compañero que aún duda con los exponentes negativos.
💬 Comenta «TUTORÍA» y te escribo al DM para reforzar tus ramos (o «FORMULARIO» por el PDF gratis).

#ejerciciosresuelto #tuprofeindustrial #datosnocturnos #matematica #calculo #ingenieria`,
          },
          {
            key: "jue2100-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_NOCHE,
          },
        ],
      },
    ],
    videos: [
      {
        id: "vid-jue-1300-ig",
        time: "13:00",
        title: "IG Consola Mito: Continuidad (El hueco)",
        duration: "38.0s",
        mp4Url: "/motor-assets/videos/PAREJA5R-IG-CONTINUIDAD.mp4",
        mp4Name: "PAREJA5R-IG-CONTINUIDAD.mp4",
        coverUrl: "/motor-assets/portadas/PAREJA5R-IG-CONTINUIDAD.jpg",
        coverName: "PAREJA5R-IG-CONTINUIDAD.jpg",
      },
      {
        id: "vid-jue-1300-tt",
        time: "13:00",
        title: "TikTok Consola: El hueco que rompe la gráfica",
        duration: "29.0s",
        mp4Url: "/motor-assets/videos/PAREJA5R-TIKTOK-CONTINUIDAD.mp4?v=202612091918",
        mp4Name: "PAREJA5R-TIKTOK-CONTINUIDAD.mp4",
        coverUrl: "/motor-assets/portadas/PAREJA5R-TIKTOK-CONTINUIDAD.jpg?v=202612091918",
        coverName: "PAREJA5R-TIKTOK-CONTINUIDAD.jpg",
      },
      {
        id: "vid-jue-2100-ig",
        time: "21:00",
        title: "IG Dato Nocturno: ¿Por qué a⁰ = 1 y no da cero?",
        duration: "55.5s",
        mp4Url: "/motor-assets/videos/NOCTURNO-01-elevado-a-cero.mp4",
        mp4Name: "NOCTURNO-01-elevado-a-cero.mp4",
        coverUrl: "/motor-assets/portadas/NOCTURNO-01-elevado-a-cero.jpg",
        coverName: "NOCTURNO-01-elevado-a-cero.jpg",
      },
      {
        id: "vid-jue-2100-tt",
        time: "21:00",
        title: "TikTok Dato Nocturno: ¿Por qué 2⁻³ = 1/8?",
        duration: "59.0s",
        mp4Url: "/motor-assets/videos/NOCTURNO-02-exponente-negativo.mp4?v=202612090847",
        mp4Name: "NOCTURNO-02-exponente-negativo.mp4",
        coverUrl: "/motor-assets/portadas/NOCTURNO-02-exponente-negativo.jpg?v=202612090847",
        coverName: "NOCTURNO-02-exponente-negativo.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },

  vie04: {
    key: "vie04",
    shortLabel: "Vie",
    fullLabel: "Viernes 11 Dic",
    isoDate: "2026-12-11",
    actions: [
      {
        id: "vie-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Video Funciones #5: Reto de Monotonía (Crecimiento, Decrecimiento y Extremos)",
        detail:
          "Dual · IG: consola_reto Verde (50s + Carrusel 8 láminas) | TikTok: cuaderno_del_profe (25s Reto).",
        videoDownloadUrl: "/motor-assets/videos/VIE11-1300-IG-MONOTONIA.mp4?v=202612091917",
        videoLabel: "VIE11-1300-IG-MONOTONIA.mp4 (3.0 MB) + TikTok (4.2 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/VIE11-1300-IG-MONOTONIA.jpg?v=202612091917",
          downloadUrl: "/motor-assets/portadas/VIE11-1300-IG-MONOTONIA.jpg?v=202612091917",
          name: "Portada Monotonía IG",
        },
        dual: {
          ig: {
            theme: "consola_reto · Verde Esmeralda",
            durationTarget: "45–55 s · Tangente viva + Reto",
            visualFocus: "Recta tangente deslizándose en −x³ + 3x leyendo pendiente en vivo",
            mp4Url: "/motor-assets/videos/VIE11-1300-IG-MONOTONIA.mp4?v=202612091917",
            mp4Label: "VIE11-1300-IG-MONOTONIA.mp4 (3.0 MB)",
            coverUrl: "/motor-assets/portadas/VIE11-1300-IG-MONOTONIA.jpg?v=202612091917",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "cuaderno_del_profe · Blanco Cuadriculado",
            durationTarget: "22–28 s · Reto rápido",
            visualFocus: "Hoja cuadriculada · Curva grande con signo de interrogación en extremos",
            mp4Url: "/motor-assets/videos/VIE11-1300-TIKTOK-MONOTONIA.mp4?v=202612090907",
            mp4Label: "VIE11-1300-TIKTOK-MONOTONIA.mp4 (4.2 MB)",
            coverUrl: "/motor-assets/portadas/VIE11-1300-TIKTOK-MONOTONIA.jpg?v=202612090907",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "vie1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `RETO DE ANÁLISIS: ¿Dónde crece y dónde decrece f(x) = -x³ + 3x? 📈📉

Muchos confunden «dónde la función es positiva» con «dónde la función CRECE».
En el análisis preliminar siempre se lee de IZQUIERDA A DERECHA siguiendo la pendiente:

1️⃣ De ]-∞, -1[: la curva baja (pendiente negativa) ➔ DECRECE.
2️⃣ En x = -1: valle local ➔ Mínimo relativo (-1, -2).
3️⃣ De ]-1, 1[: la curva sube (pendiente positiva) ➔ CRECE.
4️⃣ En x = 1: cumbre local ➔ Máximo relativo (1, 2).
5️⃣ De ]1, +∞[: vuelve a bajar ➔ DECRECE.

⚠️ Ojo: los intervalos de monotonía SIEMPRE se escriben mirando el eje X, nunca el eje Y.

✍️ RETO: En f(x) = x² - 6x + 8, ¿a partir de qué valor de x empieza a crecer? 👇
📲 Mándaselo por DM a un compañero de carrera para ver si acierta el reto (y guárdalo para repasar).
💬 Comenta «FORMULARIO» por el PDF gratuito al DM o «TUTORÍA» para asegurar tu nota final.

#ejerciciosresuelto #tuprofeindustrial #calculo #funciones #derivadas #universidad`,
          },
          {
            key: "vie1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `No confundas f(x) > 0 con «f(x) crece» ⚠️📈 Mira cómo la tangente revela dónde crece, decrece y alcanza su máximo -x³ + 3x. ¿Desde qué x crece x² - 6x + 8? 📲 Mándaselo a un compañero y comenta «FORMULARIO» o «TUTORÍA» 👇 #ejerciciosresuelto #tuprofeindustrial #calculo #funciones #ingenieria #universidad`,
          },
          {
            key: "vie1300-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "vie-1330-wa",
        time: "13:30",
        minutesFromMidnight: 13 * 60 + 30,
        category: "whatsapp",
        role: "matias",
        title: "Difusión WhatsApp: Capítulo 5 (Crecimiento y Extremos + Cupos Fin de Semana)",
        detail: "Compartir reto de monotonía y abrir bloques de estudio del fin de semana.",
        copies: [
          {
            key: "vie1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Buen viernes! 📐 Hoy subimos el Capítulo 5 de Funciones: cómo leer intervalos de crecimiento, decrecimiento y extremos sin confundir el eje X con el eje Y. Quedan los últimos bloques de Tutorías personalizadas para este fin de semana previo a exámenes finales; escríbeme si necesitas reservar 🚀`,
          },
        ],
      },
      {
        id: "vie-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Dato Nocturno: La Curva en S (Por qué nada crece al infinito)",
        detail:
          "Dual · IG: consola_noche Blackprint (45s) | TikTok: pizarra_acrilica (25s Curva en S).",
        videoDownloadUrl: "/motor-assets/videos/VIE11-2100-IG-CURVA-S.mp4",
        videoLabel: "VIE11-2100-IG-CURVA-S.mp4 (3.7 MB) + TikTok (2.6 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/VIE11-2100-IG-CURVA-S.jpg",
          downloadUrl: "/motor-assets/portadas/VIE11-2100-IG-CURVA-S.jpg",
          name: "Portada Curva en S IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Blackprint Ámbar",
            durationTarget: "42–50 s · Sistemas Reales",
            visualFocus: "Función logística con punto de inflexión y techo asíntota horizontal",
            mp4Url: "/motor-assets/videos/VIE11-2100-IG-CURVA-S.mp4",
            mp4Label: "VIE11-2100-IG-CURVA-S.mp4 (3.7 MB)",
            coverUrl: "/motor-assets/portadas/VIE11-2100-IG-CURVA-S.jpg",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "20–26 s · ¿Sabías que...?",
            visualFocus: "Exponencial vs Curva en S sobre pizarra blanca en 3 etapas rápidas",
            mp4Url: "/motor-assets/videos/VIE11-2100-TIKTOK-CURVA-S.mp4?v=202612090907",
            mp4Label: "VIE11-2100-TIKTOK-CURVA-S.mp4 (2.6 MB)",
            coverUrl: "/motor-assets/portadas/VIE11-2100-TIKTOK-CURVA-S.jpg?v=202612090907",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "vie2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `¿Por qué ningún negocio, batería ni población crece de forma exponencial para siempre? ⚡📈

Al inicio todo parece una exponencial pura. Pero en el mundo físico los recursos tienen techo y aparece la FUNCIÓN LOGÍSTICA (la famosa Curva en S):
1️⃣ Arranque acelerado (concavidad hacia arriba).
2️⃣ Punto de inflexión: máxima velocidad de crecimiento.
3️⃣ Desaceleración suave hasta rozar su ASÍNTOTA HORIZONTAL (capacidad máxima del sistema).

Saber detectar ese punto de inflexión separa a quien proyecta en papel de quien modela sistemas reales en ingeniería.

💬 ¿En qué industria has visto esta Curva en S en acción?
📲 Envíale esta Curva en S por DM a un compañero de carrera.
💬 Comenta «TUTORÍA» y te envío info al DM sobre tutorías personalizadas (o «FORMULARIO» por el PDF gratuito).

#ejerciciosresuelto #tuprofeindustrial #ingenieria #calculo #funciones #modelosmatematicos`,
          },
          {
            key: "vie2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `Nada crece al infinito en el mundo real ⚡📈 Así funciona la Curva en S (función logística), su punto de inflexión y su techo horizontal en ingeniería. 📲 Envíalo por DM a un compañero y comenta «TUTORÍA» o «FORMULARIO» 👇 #ejerciciosresuelto #tuprofeindustrial #ingenieria #calculo #funciones #ciencia`,
          },
          {
            key: "vie2100-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_NOCHE,
          },
        ],
      },
    ],
    videos: [],
    carousels: [],
    stories: [],
  },

  sab05: {
    key: "sab05",
    shortLabel: "Sáb",
    fullLabel: "Sábado 12 Dic",
    isoDate: "2026-12-12",
    actions: [
      {
        id: "sab-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Video Funciones #6: La Trampa del Logaritmo ln(x - 2) y sus Asíntotas",
        detail:
          "Dual · IG: consola_error Rojo (48s + Carrusel 8 láminas) | TikTok: cuaderno_del_profe (24s Trampa).",
        videoDownloadUrl: "/motor-assets/videos/SAB12-1300-IG-LOGARITMO.mp4?v=4",
        videoLabel: "SAB12-1300-IG-LOGARITMO.mp4 (2.6 MB) + TikTok (4.4 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/SAB12-1300-IG-LOGARITMO.jpg",
          downloadUrl: "/motor-assets/portadas/SAB12-1300-IG-LOGARITMO.jpg",
          name: "Portada Logaritmo IG",
        },
        dual: {
          ig: {
            theme: "consola_error · Rojo Alerta",
            durationTarget: "45–55 s · Contraste + Resumen",
            visualFocus: "Recta con punto abierto ]2, +∞[ + curva ln(x−2) con asíntota en x = 2",
            mp4Url: "/motor-assets/videos/SAB12-1300-IG-LOGARITMO.mp4?v=4",
            mp4Label: "SAB12-1300-IG-LOGARITMO.mp4 (2.6 MB)",
            coverUrl: "/motor-assets/portadas/SAB12-1300-IG-LOGARITMO.jpg",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "cuaderno_del_profe · Blanco Cuadriculado",
            durationTarget: "20–26 s · Cazabobos ≥ vs >",
            visualFocus: "Foco gigante ln(x−2) tachando el ≥ 0 en rojo a los 0,5 segundos",
            mp4Url: "/motor-assets/videos/SAB12-1300-TIKTOK-LOGARITMO.mp4?v=202612090907",
            mp4Label: "SAB12-1300-TIKTOK-LOGARITMO.mp4 (4.4 MB)",
            coverUrl: "/motor-assets/portadas/SAB12-1300-TIKTOK-LOGARITMO.jpg?v=202612090907",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "sab1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `La trampa silenciosa de ln(x - 2) que cuesta puntos de oro en exámenes finales 🚨📕

Muchos aplican la misma regla de la raíz cuadrada y escriben x - 2 ≥ 0. ¡ERROR!
El logaritmo de CERO no existe: cuando x → 2⁺, ln(x - 2) cae en picada hacia -∞.

Regla exacta en análisis preliminar:
• En √(x - 2) ➔ x - 2 ≥ 0 ➔ intervalo CERRADO [2, +∞[
• En ln(x - 2) ➔ x - 2 > 0 ➔ intervalo ABIERTO ]2, +∞[ + Asíntota Vertical en x = 2.

Un solo corchete mal puesto cambia toda la geometría de la función.

✍️ RETO: ¿Cuál es el dominio exacto de h(x) = ln(6 - 2x)? ¡Ojo al despejar! 👇
📲 Envíale esta trampa por DM a tu compañero antes del examen final y guárdalo como recordatorio.
💬 Comenta «FORMULARIO» para recibir el PDF de funciones al DM o «TUTORÍA» si necesitas apoyo personalizado.

#ejerciciosresuelto #tuprofeindustrial #logaritmos #funciones #calculo #universidad`,
          },
          {
            key: "sab1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `¡No pongas ≥ 0 dentro de un logaritmo! 🚨 En ln(x - 2) el argumento es estrictamente > 0 ➔ ]2, +∞[ con asíntota en x = 2. ¿Cuál es el dominio de ln(6 - 2x)? 📲 Mándaselo a un compañero y comenta «FORMULARIO» o «TUTORÍA» 👇 #ejerciciosresuelto #tuprofeindustrial #funciones #logaritmos #calculo #universidad`,
          },
          {
            key: "sab1300-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "sab-1330-wa",
        time: "13:30",
        minutesFromMidnight: 13 * 60 + 30,
        category: "whatsapp",
        role: "matias",
        title: "Difusión WhatsApp: Capítulo 6 (Trampa de Logaritmos vs Raíces)",
        detail: "Recordatorio sabatino de estudio para exámenes de diciembre.",
        copies: [
          {
            key: "sab1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Buen sábado! 📐 Hoy revisamos una trampa clásica de examen en Funciones: la diferencia entre el dominio cerrado de una raíz √(x-2) y el dominio abierto con asíntota de ln(x-2). Si estás estudiando este fin de semana y quieres destrabar tus guías en una Tutoría personalizada, escríbeme por acá 💬`,
          },
        ],
      },
      {
        id: "sab-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Dato Nocturno: Escala de Richter y Decibeles (El poder logarítmico)",
        detail:
          "Dual · IG: consola_noche Blackprint (45s) | TikTok: pizarra_acrilica (25s Sismos y Sonido).",
        videoDownloadUrl: "/motor-assets/videos/SAB12-2100-IG-RICHTER.mp4",
        videoLabel: "SAB12-2100-IG-RICHTER.mp4 (3.9 MB) + TikTok (3.3 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/SAB12-2100-IG-RICHTER.jpg",
          downloadUrl: "/motor-assets/portadas/SAB12-2100-IG-RICHTER.jpg",
          name: "Portada Richter IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Blackprint Ámbar",
            durationTarget: "42–50 s · Ingeniería Sísmica",
            visualFocus: "Salto ×31,6 de energía entre grado 7 y grado 8 en consola oscura",
            mp4Url: "/motor-assets/videos/SAB12-2100-IG-RICHTER.mp4",
            mp4Label: "SAB12-2100-IG-RICHTER.mp4 (3.9 MB)",
            coverUrl: "/motor-assets/portadas/SAB12-2100-IG-RICHTER.jpg",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "20–26 s · ¿Sabías que...?",
            visualFocus: "Comparación visual de barras y curva logarítmica sobre fondo blanco",
            mp4Url: "/motor-assets/videos/SAB12-2100-TIKTOK-RICHTER.mp4?v=202612090908",
            mp4Label: "SAB12-2100-TIKTOK-RICHTER.mp4 (3.3 MB)",
            coverUrl: "/motor-assets/portadas/SAB12-2100-TIKTOK-RICHTER.jpg?v=202612090908",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "sab2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `En Chile todos hablamos de grados sísmicos, pero pocos miran la función que hay detrás 🌍📊

La escala de magnitud sísmica y los decibeles del sonido son FUNCIONES LOGARÍTMICAS: comprimen números gigantescos en una recta manejable del 1 al 10.

Por eso:
• Subir de magnitud 6,0 a 7,0 ➔ 10 veces más amplitud de onda y ~31,6 veces más energía.
• Subir de 6,0 a 8,0 ➔ ¡casi 1.000 veces más energía liberada!

Cuando la realidad se multiplica por 10, el logaritmo avanza apenas +1 paso.

💬 ¿Dónde más te has topado con escalas logarítmicas (pH, sonido, finanzas)?
📲 Mándaselo por DM a alguien en Chile que siempre pregunta cómo funciona la escala sísmica.
💬 Comenta «TUTORÍA» para dominar Cálculo, Física e Ingeniería (o «FORMULARIO» para recibir el PDF al DM).

#ejerciciosresuelto #tuprofeindustrial #ingenieria #logaritmos #fisica #chile`,
          },
          {
            key: "sab2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `Por qué pasar de un sismo 7 a un 8 libera casi 32 veces más energía 🌍⚡ Así comprime la realidad una función logarítmica en ingeniería. 📲 Envíalo por DM a un compañero y comenta «TUTORÍA» o «FORMULARIO» 👇 #ejerciciosresuelto #tuprofeindustrial #ingenieria #logaritmos #fisica #chile`,
          },
          {
            key: "sab2100-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_NOCHE,
          },
        ],
      },
    ],
    videos: [],
    carousels: [],
    stories: [],
  },

  dom06: {
    key: "dom06",
    shortLabel: "Dom",
    fullLabel: "Domingo 13 Dic",
    isoDate: "2026-12-13",
    actions: [
      {
        id: "dom-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Video Funciones #7: El Checklist Maestro de 5 Pasos antes de Derivar",
        detail:
          "Dual · IG: consola_pasos Cian (52s + Carrusel Maestro 8 láminas) | TikTok: pizarra_acrilica (26s).",
        videoDownloadUrl: "/motor-assets/videos/DOM13-1300-IG-CHECKLIST.mp4?v=4",
        videoLabel: "DOM13-1300-IG-CHECKLIST.mp4 (3.1 MB) + TikTok (2.6 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/DOM13-1300-IG-CHECKLIST.jpg",
          downloadUrl: "/motor-assets/portadas/DOM13-1300-IG-CHECKLIST.jpg",
          name: "Portada Checklist IG",
        },
        dual: {
          ig: {
            theme: "consola_pasos · Cian Ingeniería",
            durationTarget: "48–55 s · Protocolo 5 Pasos",
            visualFocus: "Cascada completa Dominio → Cortes → Paridad → Asíntotas → Monotonía",
            mp4Url: "/motor-assets/videos/DOM13-1300-IG-CHECKLIST.mp4?v=4",
            mp4Label: "DOM13-1300-IG-CHECKLIST.mp4 (3.1 MB)",
            coverUrl: "/motor-assets/portadas/DOM13-1300-IG-CHECKLIST.jpg",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "24–28 s · Checklist exprés",
            visualFocus: "Pizarra blanca numerada 1 al 5 sobre gráfica viva lista para guardar",
            mp4Url: "/motor-assets/videos/DOM13-1300-TIKTOK-CHECKLIST.mp4?v=202612090908",
            mp4Label: "DOM13-1300-TIKTOK-CHECKLIST.mp4 (2.6 MB)",
            coverUrl: "/motor-assets/portadas/DOM13-1300-TIKTOK-CHECKLIST.jpg?v=202612090908",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "dom1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `El Checklist de 5 pasos del Ingeniero para analizar CUALQUIER función sin perder puntos 🏆📐

Antes de calcular una sola derivada en tu examen final, pasa tu función por este protocolo preliminar:
1️⃣ DOMINIO: despeja raíces pares (≥ 0), denominadores (≠ 0) y logaritmos (> 0).
2️⃣ INTERSECCIONES Y SIGNO: corte Y con f(0), raíces con f(x) = 0 y zonas +/-.
3️⃣ PARIDAD: evalúa f(-x) para detectar espejo par o giro impar.
4️⃣ ASÍNTOTAS: revisa bordes del dominio (verticales) y tendencia a ±∞ (horizontales).
5️⃣ MONOTONÍA Y RECORRIDO: traza dónde sube, dónde baja y proyecta la imagen al eje Y.

📲 Envíale este checklist de 5 pasos por DM a tu compañero de Ingeniería y guárdalo para tus finales y primer día en la U.
💬 Comenta «FORMULARIO» para mandarte el PDF completo al DM o «TUTORÍA» si quieres entrar blindado a tus exámenes.

#ejerciciosresuelto #tuprofeindustrial #funciones #calculo #ingenieria #examenesfinales`,
          },
          {
            key: "dom1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `El Checklist de 5 pasos para analizar CUALQUIER función antes de derivar 🏆📐 1) Dominio 2) Cortes 3) Paridad 4) Asíntotas 5) Monotonía y Recorrido. ¡Guárdalo! 📲 Mándaselo a un compañero y comenta «FORMULARIO» o «TUTORÍA» 👇 #ejerciciosresuelto #tuprofeindustrial #funciones #calculo #ingenieria #universidad`,
          },
          {
            key: "dom1300-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "dom-1330-wa",
        time: "13:30",
        minutesFromMidnight: 13 * 60 + 30,
        category: "whatsapp",
        role: "matias",
        title: "Difusión WhatsApp: Cierre Semana Funciones + Agenda Próxima Semana",
        detail: "Entregar checklist resumen de 5 pasos y abrir cupos de la semana del 7 de diciembre.",
        copies: [
          {
            key: "dom1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Feliz domingo! 🏆 Cerramos nuestra semana de *Funciones y Análisis Preliminar* con el Checklist Maestro de 5 pasos antes de derivar (ideal para guardar antes de tus exámenes finales). Ya dejé abierta la agenda de esta semana para Tutorías personalizadas y el Programa Intensivo de Ingeniería. ¡Escríbeme si necesitas asegurar tu ramo! 📐🚀`,
          },
        ],
      },
      {
        id: "dom-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Dato Nocturno: Ley de Rendimientos Decrecientes la noche antes del examen",
        detail:
          "Dual · IG: consola_noche Blackprint (45s) | TikTok: pizarra_acrilica (24s Estudio Real).",
        videoDownloadUrl: "/motor-assets/videos/DOM13-2100-IG-RENDIMIENTOS.mp4",
        videoLabel: "DOM13-2100-IG-RENDIMIENTOS.mp4 (4.0 MB) + TikTok (2.5 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/DOM13-2100-IG-RENDIMIENTOS.jpg",
          downloadUrl: "/motor-assets/portadas/DOM13-2100-IG-RENDIMIENTOS.jpg",
          name: "Portada Rendimientos IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Blackprint Ámbar",
            durationTarget: "42–50 s · Curva + Tangente viva",
            visualFocus: "Curva cóncava con tangente aplanándose y cayendo tras 8h sin dormir",
            mp4Url: "/motor-assets/videos/DOM13-2100-IG-RENDIMIENTOS.mp4",
            mp4Label: "DOM13-2100-IG-RENDIMIENTOS.mp4 (4.0 MB)",
            coverUrl: "/motor-assets/portadas/DOM13-2100-IG-RENDIMIENTOS.jpg",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "20–26 s · ¿Sabías que...?",
            visualFocus: "Curva rápida 2h con método vs 8h trasnochando sobre fondo blanco",
            mp4Url: "/motor-assets/videos/DOM13-2100-TIKTOK-RENDIMIENTOS.mp4?v=202612090908",
            mp4Label: "DOM13-2100-TIKTOK-RENDIMIENTOS.mp4 (2.5 MB)",
            coverUrl: "/motor-assets/portadas/DOM13-2100-TIKTOK-RENDIMIENTOS.jpg?v=202612090908",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "dom2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `La función matemática que explica por qué trasnochar antes del certamen te juega en contra 🧠📉

En economía e ingeniería existe la LEY DE RENDIMIENTOS MARGINALES DECRECIENTES:
• Horas 1 a 3: pendiente alta ➔ cada hora suma entendimiento real.
• Hora 5: la tangente se aplana ➔ relees tres veces el mismo párrafo.
• Hora 8 sin dormir: pendiente NEGATIVA ➔ fatiga cognitiva que te hace fallar signos básicos al día siguiente.

Estudiar como ingeniero no es meter horas brutas: es optimizar la pendiente con método, ejercicios clave y descanso.

💬 ¿Eres de estudiar con bloques enfocados o todavía peleas contra el trasnoche?
📲 Envíale esto por DM a ese compañero que planea pasar de largo antes del certamen.
💬 Comenta «TUTORÍA» y armamos tu plan de estudio por DM (o «FORMULARIO» para enviarte el PDF gratuito).

#ejerciciosresuelto #tuprofeindustrial #ingenieria #estudio #universidad #calculo`,
          },
          {
            key: "dom2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `Por qué trasnochar antes de un examen hunde tu rendimiento según el Cálculo 🧠📉 Mira cómo cae la pendiente en la curva de rendimientos decrecientes. 📲 Envíalo por DM a un compañero y comenta «TUTORÍA» o «FORMULARIO» 👇 #ejerciciosresuelto #tuprofeindustrial #ingenieria #universidad #calculo #estudio`,
          },
          {
            key: "dom2100-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_NOCHE,
          },
        ],
      },
    ],
    videos: [],
    carousels: [],
    stories: [],
  },
};

export const BACKUP_VIDEOS: BackupVideoItem[] = [];

export const QUOTES_WA = [
  {
    key: "wa1",
    name: "Tutoría personalizada (1 hora)",
    price: "$20.000 CLP",
    sub: "Online todo Chile o a domicilio en Santiago",
    featured: false,
    purple: false,
    message: `¡Hola! Con mucho gusto te puedo apoyar. La tutoría personalizada de 1 hora tiene un valor de $20.000 CLP (online en todo Chile o a domicilio en Santiago). Trabajamos directo sobre tus dudas, guías o preparación de evaluaciones paso a paso. ¿Qué día y horario te acomoda más coordinar?`,
  },
  {
    key: "wa2",
    name: "Programa de Nivelación de Contenidos (6h)",
    price: "$100.000 CLP",
    sub: "Ahorro $20k · Funciones, Álgebra, Cálculo Cero o exámenes",
    featured: true,
    purple: false,
    message: `¡Hola! Para cerrar vacíos de base, nivelar contenidos antes de entrar a la U o preparar exámenes te recomiendo el Programa de Nivelación de Contenidos: incluye 6 horas de tutorías personalizadas por $100.000 CLP (ahorras $20.000 frente a la hora individual) más resolución de dudas por WhatsApp entre sesiones. ¿Coordinamos la primera sesión esta semana?`,
  },
  {
    key: "wa3",
    name: "Programa PAES M1/M2 (6h)",
    price: "$100.000 CLP",
    sub: "Ahorro $20k · PAES Invierno y Admisión 2027",
    featured: false,
    purple: false,
    message: `¡Hola! Para preparar la PAES de Matemáticas (M1 y M2) cuento con el Programa PAES M1/M2: son 6 horas de tutorías personalizadas por $100.000 CLP (ahorras $20.000 frente a la hora individual), trabajando contenidos clave, ensayos reales y resolución de dudas por WhatsApp. ¿Te gustaría agendar tu primera sesión?`,
  },
  {
    key: "wa4",
    name: "Programa Intensivo de Ingeniería (36h)",
    price: "$600.000 CLP",
    sub: "Mensual · Cálculo, Álgebra, Física y acompañamiento",
    featured: false,
    purple: true,
    message: `¡Hola! El Programa Intensivo de Ingeniería incluye 36 horas mensuales de tutorías personalizadas (9 horas por semana en Cálculo, Álgebra Lineal y Física) por $600.000 CLP al mes, resolviendo certámenes reales y con seguimiento continuo por WhatsApp. Cuéntame qué ramos estás cursando para diseñar tu plan.`,
  },
];

export const CONVOCATORIAS_BASE = [
  {
    nombre: "Ciclo Nivelación de Contenidos & Ingeniería",
    entidad: "Tutorías personalizadas · Todo Chile",
    fechaIso: "2026-12-18",
    fechaLabel: "Dic-2026",
    monto: "$20k/h · Nivelación $100k · Intensivo $600k",
    estado: "alerta" as const,
    accion: "Semana temática Funciones y Análisis Preliminar (2 turnos diarios: 13:00 y 21:00).",
  },
  {
    nombre: "CORFO: Semilla Inicia",
    entidad: "CORFO (Llamado Nacional)",
    fechaIso: "2027-03-20",
    fechaLabel: "20-Mar-2027",
    monto: "$15.000.000 CLP",
    estado: "proceso" as const,
    accion: "Validar tracción de descargas del Formulario Maestro y métricas de carruseles 8 láminas.",
  },
  {
    nombre: "Start-Up Chile: Build (Cohorte 1)",
    entidad: "Start-Up Chile / CORFO",
    fechaIso: "2027-04-15",
    fechaLabel: "15-Abr-2027",
    monto: "$15.000.000 CLP",
    estado: "proceso" as const,
    accion: "Video pitch de 90s mostrando el motor automatizado EdTech (videos vivos + carrusel 8 slides + historias).",
  },
  {
    nombre: "Sercotec: Capital Semilla Emprende",
    entidad: "Sercotec Santiago",
    fechaIso: "2027-04-25",
    fechaLabel: "25-Abr-2027",
    monto: "$3.500.000 CLP",
    estado: "listo" as const,
    accion: "Cotizaciones de equipamiento y formalización de empresa.",
  },
  {
    nombre: "Santander X Award Chile",
    entidad: "Banco Santander",
    fechaIso: "2027-05-01",
    fechaLabel: "01-May-2027",
    monto: "Capital + Aceleración",
    estado: "listo" as const,
    accion: "Registrar perfil del proyecto en la plataforma Santander X.",
  },
];

export function getSantiagoNow(): { isoDate: string; minutes: number; timeStr: string } {
  const now = new Date();
  const dateFmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Santiago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/Santiago",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const hh = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const mm = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return {
    isoDate: dateFmt,
    minutes: hh * 60 + mm,
    timeStr: `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`,
  };
}

export function diffDaysFromIso(fromIso: string, targetIso: string): number {
  const fromMs = Date.parse(`${fromIso}T00:00:00Z`);
  const targetMs = Date.parse(`${targetIso}T00:00:00Z`);
  return Math.max(0, Math.round((targetMs - fromMs) / 86400000));
}
