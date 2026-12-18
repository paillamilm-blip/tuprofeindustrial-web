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
            durationTarget: "46.1 s · 3 errores en Cálculo 1",
            visualFocus: "Producto (x·e^x)', cadena en √(x² + 1) e integral con +C",
            mp4Url: "/motor-assets/videos/LUN14-1230-IG-ERRORES-EXAMEN.mp4?v=202612131305",
            mp4Label: "LUN14-1230-IG-ERRORES-EXAMEN.mp4",
            coverUrl: "/motor-assets/portadas/LUN14-1230-IG-ERRORES-EXAMEN.jpg?v=202612131305",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Lunes 14-12/1230_IG_Errores_Derivadas/3 errores al derivar en examen de repetición.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Rojo",
            durationTarget: "36.0 s · Cadena en √(x² + 1)",
            visualFocus: "Cómo derivar √(x² + 1) paso a paso sin olvidar el 2x",
            mp4Url: "/motor-assets/videos/LUN14-1230-TIKTOK-ERRORES-EXAMEN.mp4?v=202612131305",
            mp4Label: "LUN14-1230-TIKTOK-ERRORES-EXAMEN.mp4",
            coverUrl: "/motor-assets/portadas/LUN14-1230-TIKTOK-ERRORES-EXAMEN.jpg?v=202612131305",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Lunes 14-12/1230_TikTok_Errores_Derivadas/El error al derivar una raíz en tu examen.mp4",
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
        videoDownloadUrl: "/motor-assets/videos/LUN14-2100-IG-CUADRADO-5.mp4?v=202612142112",
        videoLabel: "LUN14-2100-IG-CUADRADO-5.mp4 + LUN14-1830-TIKTOK-CUADRADO-5.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/LUN14-2100-IG-CUADRADO-5.jpg?v=202612142112",
          downloadUrl: "/motor-assets/portadas/LUN14-2100-IG-CUADRADO-5.jpg?v=202612142112",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_reto · Verde",
            durationTarget: "47 s · Demostración (10n + 5)²",
            visualFocus: "Factorización 100n(n + 1) + 25 aplicada a 35² y 65²",
            mp4Url: "/motor-assets/videos/LUN14-2100-IG-CUADRADO-5.mp4?v=202612142112",
            mp4Label: "LUN14-2100-IG-CUADRADO-5.mp4",
            coverUrl: "/motor-assets/portadas/LUN14-2100-IG-CUADRADO-5.jpg?v=202612142112",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Lunes 14-12/2100_IG_Cuadrado_5/Truco mental - por qué 35² = 1225.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Verde",
            durationTarget: "36.3 s · Cuenta atrás 5 s (18:30)",
            visualFocus: "Truco 3 × 4 = 12 + cierre 25 → 1225 y reto 75²",
            mp4Url: "/motor-assets/videos/LUN14-1830-TIKTOK-CUADRADO-5.mp4?v=202612142112",
            mp4Label: "LUN14-1830-TIKTOK-CUADRADO-5.mp4",
            coverUrl: "/motor-assets/portadas/LUN14-1830-TIKTOK-CUADRADO-5.jpg?v=202612142112",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Lunes 14-12/1830_TikTok_Cuadrado_5/Cuánto es 35² sin calculadora.mp4",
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
        mp4Url: "/motor-assets/videos/LUN14-2100-IG-CUADRADO-5.mp4?v=202612142112",
        mp4Name: "LUN14-2100-IG-CUADRADO-5.mp4",
        coverUrl: "/motor-assets/portadas/LUN14-2100-IG-CUADRADO-5.jpg?v=202612142112",
        coverName: "LUN14-2100-IG-CUADRADO-5.jpg",
      },
      {
        id: "vid-lun-1830-tt",
        time: "18:30",
        title: "TikTok Cuaderno: ¿35² sin calculadora?",
        duration: "25s",
        mp4Url: "/motor-assets/videos/LUN14-1830-TIKTOK-CUADRADO-5.mp4?v=202612142112",
        mp4Name: "LUN14-1830-TIKTOK-CUADRADO-5.mp4",
        coverUrl: "/motor-assets/portadas/LUN14-1830-TIKTOK-CUADRADO-5.jpg?v=202612142112",
        coverName: "LUN14-1830-TIKTOK-CUADRADO-5.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },

  mar01: {
    key: "mar01",
    shortLabel: "Mar",
    fullLabel: "Martes 15 Dic",
    isoDate: "2026-12-15",
    actions: [
      {
        id: "mar-1230-video",
        time: "12:30",
        minutesFromMidnight: 750,
        category: "video",
        role: "matias",
        title: "Cálculo 1 · Mito de raíces: ¿√(x²) siempre es igual a x?",
        detail: "Dual · IG: consola_mito Morado (51.4 s) | TikTok: cuaderno_del_profe Morado (26.6 s, √(x²) = |x|).",
        videoDownloadUrl: "/motor-assets/videos/MAR15-1230-IG-RAIZ-VALOR-ABSOLUTO.mp4?v=202612131340",
        videoLabel: "MAR15-1230-IG-RAIZ-VALOR-ABSOLUTO.mp4 + MAR15-1230-TIKTOK-RAIZ-VALOR-ABSOLUTO.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/MAR15-1230-IG-RAIZ-VALOR-ABSOLUTO.jpg?v=202612131340",
          downloadUrl: "/motor-assets/portadas/MAR15-1230-IG-RAIZ-VALOR-ABSOLUTO.jpg?v=202612131340",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_mito · Morado",
            durationTarget: "51.4 s · Mito vs Realidad √(x²)",
            visualFocus: "Evalúa √(x²) cuando x = -3.",
            mp4Url: "/motor-assets/videos/MAR15-1230-IG-RAIZ-VALOR-ABSOLUTO.mp4?v=202612131340",
            mp4Label: "MAR15-1230-IG-RAIZ-VALOR-ABSOLUTO.mp4",
            coverUrl: "/motor-assets/portadas/MAR15-1230-IG-RAIZ-VALOR-ABSOLUTO.jpg?v=202612131340",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Martes 15-12/1230_IG_Raiz_Valor_Absoluto/Mito de raíces - √(x²) es siempre x.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Morado",
            durationTarget: "26.6 s · √((-3)²) = 3 ≠ -3",
            visualFocus: "Evalúa √(x²) en x = -3.",
            mp4Url: "/motor-assets/videos/MAR15-1230-TIKTOK-RAIZ-VALOR-ABSOLUTO.mp4?v=202612131340",
            mp4Label: "MAR15-1230-TIKTOK-RAIZ-VALOR-ABSOLUTO.mp4",
            coverUrl: "/motor-assets/portadas/MAR15-1230-TIKTOK-RAIZ-VALOR-ABSOLUTO.jpg?v=202612131340",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Martes 15-12/1230_TikTok_Raiz_Valor_Absoluto/√(x²) = x La trampa clásica.mp4",
          },
        },
        copies: [
          {
            key: "mar-1230-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Aprende por qué la raíz cuadrada de x al cuadrado es valor absoluto de x y evita perder puntos en exámenes de cálculo 1 y nivelación matemática.\n\n👉 Envíaselo a un compañero que rinde examen 👇\n\n#ejerciciosresuelto #calculo1 #funciones #tuprofeindustrial",
          },
          {
            key: "mar-1230-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Evita la trampa más común de cálculo 1 y álgebra universitaria con raíz cuadrada y valor absoluto. Envíalo a quien rinde examen 👇\n\n#ejerciciosresuelto #calculo1 #nivelacionmatematica #tuprofeindustrial",
          },
          {
            key: "mar-1230-video-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "mar-2100-video",
        time: "21:00",
        minutesFromMidnight: 1260,
        category: "video",
        role: "matias",
        title: "Física Universitaria · ¿Por qué 45° logra el alcance máximo?",
        detail: "Dual · IG: consola_noche Ámbar (58.4 s) | TikTok (18:30): cuaderno_del_profe Ámbar (32.1 s, tiro parabólico).",
        videoDownloadUrl: "/motor-assets/videos/MAR15-2100-IG-ANGULO-45.mp4?v=202612131340",
        videoLabel: "MAR15-2100-IG-ANGULO-45.mp4 + MAR15-1830-TIKTOK-ANGULO-45.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/MAR15-2100-IG-ANGULO-45.jpg?v=202612131340",
          downloadUrl: "/motor-assets/portadas/MAR15-2100-IG-ANGULO-45.jpg?v=202612131340",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Ámbar",
            durationTarget: "58.4 s · Demostración R(θ) y simetría 30°/60°",
            visualFocus: "Analiza R(θ) = (v₀² · sen(2θ)) / g sin roce.",
            mp4Url: "/motor-assets/videos/MAR15-2100-IG-ANGULO-45.mp4?v=202612131340",
            mp4Label: "MAR15-2100-IG-ANGULO-45.mp4",
            coverUrl: "/motor-assets/portadas/MAR15-2100-IG-ANGULO-45.jpg?v=202612131340",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Martes 15-12/2100_IG_Angulo_45/El ángulo que maximiza el alcance parabólico.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Ámbar",
            durationTarget: "32.1 s · 30° vs 45° vs 60° (18:30)",
            visualFocus: "Compara 30°, 45° y 60° con v₀ = 20 m/s.",
            mp4Url: "/motor-assets/videos/MAR15-1830-TIKTOK-ANGULO-45.mp4?v=202612131340",
            mp4Label: "MAR15-1830-TIKTOK-ANGULO-45.mp4",
            coverUrl: "/motor-assets/portadas/MAR15-1830-TIKTOK-ANGULO-45.jpg?v=202612131340",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Martes 15-12/1830_TikTok_Angulo_45/Qué ángulo llega más lejos.mp4",
          },
        },
        copies: [
          {
            key: "mar-2100-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Demostración visual de cinemática en física universitaria: alcance horizontal, seno del ángulo doble y simetría entre 30 y 60 grados.\n\n👉 Escribe «INFO» por interno 👇\n\n#ejerciciosresuelto #fisicauniversitaria #ingenieria #tuprofeindustrial",
          },
          {
            key: "mar-2100-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Experimento visual de física universitaria sobre movimiento parabólico y ángulo óptimo de lanzamiento. Escribe «INFO» por interno 👇\n\n#ejerciciosresuelto #fisicauniversitaria #ingenieria #tuprofeindustrial",
          },
          {
            key: "mar-2100-video-pin",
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

  mie02: {
    key: "mie02",
    shortLabel: "Mié",
    fullLabel: "Miércoles 16 Dic",
    isoDate: "2026-12-16",
    actions: [
    ],
    videos: [],
    carousels: [],
    stories: [],
  },

  jue03: {
    key: "jue03",
    shortLabel: "Jue",
    fullLabel: "Jueves 17 Dic",
    isoDate: "2026-12-17",
    actions: [
    ],
    videos: [],
    carousels: [],
    stories: [],
  },

  vie04: {
    key: "vie04",
    shortLabel: "Vie",
    fullLabel: "Viernes 18 Dic",
    isoDate: "2026-12-18",
    actions: [
      {
        id: "mie-1230-video",
        time: "12:30",
        minutesFromMidnight: 750,
        category: "video",
        role: "matias",
        title: "Cálculo 1 · Límites al infinito en 10 segundos (término dominante)",
        detail: "Dual · IG: pizarra_acrilica Azul (48.1 s) | TikTok: cuaderno_del_profe Azul (24.8 s, zoom_continuo).",
        videoDownloadUrl: "/motor-assets/videos/MIE16-1230-IG-LIMITES-INFINITO.mp4?v=202612151307",
        videoLabel: "MIE16-1230-IG-LIMITES-INFINITO.mp4 + MIE16-1230-TIKTOK-LIMITES-INFINITO.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/MIE16-1230-IG-LIMITES-INFINITO.jpg?v=202612151307",
          downloadUrl: "/motor-assets/portadas/MIE16-1230-IG-LIMITES-INFINITO.jpg?v=202612151307",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "pizarra_acrilica · Azul",
            durationTarget: "48.1 s · Método término dominante y 3 casos",
            visualFocus: "Calcula lim (3x² + 5) / (2x² - 1) cuando x → ∞.",
            mp4Url: "/motor-assets/videos/MIE16-1230-IG-LIMITES-INFINITO.mp4?v=202612151307",
            mp4Label: "MIE16-1230-IG-LIMITES-INFINITO.mp4",
            coverUrl: "/motor-assets/portadas/MIE16-1230-IG-LIMITES-INFINITO.jpg?v=202612151307",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Miercoles 16-12/1230_IG_Limites_Infinito/Límites al infinito en 10 segundos.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Azul (zoom)",
            durationTarget: "24.8 s · Asíntota y = 3/2 en 10 s",
            visualFocus: "Calcula lim (3x² + 5) / (2x² - 1) cuando x → ∞.",
            mp4Url: "/motor-assets/videos/MIE16-1230-TIKTOK-LIMITES-INFINITO.mp4?v=202612151307",
            mp4Label: "MIE16-1230-TIKTOK-LIMITES-INFINITO.mp4",
            coverUrl: "/motor-assets/portadas/MIE16-1230-TIKTOK-LIMITES-INFINITO.jpg?v=202612151307",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Miercoles 16-12/1230_TikTok_Limites_Infinito/Límites al infinito en 10 segundos.mp4",
          },
        },
        copies: [
          {
            key: "mie-1230-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Método rápido del término dominante para resolver límites al infinito de fracciones racionales en cálculo 1.\n\n👉 Guárdalo y comenta qué ramo rindes 👇\n\n#ejerciciosresuelto #calculo1 #limites #tuprofeindustrial",
          },
          {
            key: "mie-1230-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Atajo de término dominante para calcular límites al infinito rápido y sin errores. Guárdalo y comenta qué ramo rindes 👇\n\n#ejerciciosresuelto #calculo1 #limites #tuprofeindustrial",
          },
          {
            key: "mie-1230-video-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "vie-1230-video",
        time: "18:30",
        minutesFromMidnight: 1110,
        category: "video",
        role: "matias",
        title: "Reto porcentajes · Si sube 20 % y baja 20 %, ¿vuelve a $100?",
        detail: "Dual · IG: consola_reto Verde (46.4 s) | TikTok: cuaderno_del_profe Verde (39.4 s, cuenta atrás 5 s).",
        videoDownloadUrl: "/motor-assets/videos/VIE18-1230-IG-SUBE-BAJA-20.mp4?v=202612151307",
        videoLabel: "VIE18-1230-IG-SUBE-BAJA-20.mp4 + VIE18-1230-TIKTOK-SUBE-BAJA-20.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/VIE18-1230-IG-SUBE-BAJA-20.jpg?v=202612151307",
          downloadUrl: "/motor-assets/portadas/VIE18-1230-IG-SUBE-BAJA-20.jpg?v=202612151307",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_reto · Verde",
            durationTarget: "46.4 s · Cambio de base 100 → 120 → 96",
            visualFocus: "Calcula el precio final de $100 tras +20 % y -20 %.",
            mp4Url: "/motor-assets/videos/VIE18-1230-IG-SUBE-BAJA-20.mp4?v=202612151307",
            mp4Label: "VIE18-1230-IG-SUBE-BAJA-20.mp4",
            coverUrl: "/motor-assets/portadas/VIE18-1230-IG-SUBE-BAJA-20.jpg?v=202612151307",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Viernes 18-12/1230_IG_Sube_Baja_20/Si sube 20 % y baja 20 %, vuelve a 100.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Verde (5 s)",
            durationTarget: "39.4 s · Cuenta atrás 5 s: ¿$100 o $96?",
            visualFocus: "Calcula 100 → +20 % → -20 %.",
            mp4Url: "/motor-assets/videos/VIE18-1230-TIKTOK-SUBE-BAJA-20.mp4?v=202612151307",
            mp4Label: "VIE18-1230-TIKTOK-SUBE-BAJA-20.mp4",
            coverUrl: "/motor-assets/portadas/VIE18-1230-TIKTOK-SUBE-BAJA-20.jpg?v=202612151307",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Viernes 18-12/1230_TikTok_Sube_Baja_20/Sube 20 % y baja 20 % - vuelve a 100.mp4",
          },
        },
        copies: [
          {
            key: "vie-1230-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Reto matemático de porcentajes sucesivos para PAES invierno y nivelación matemática: por qué +20% y -20% da 96%.\n\n👉 Comenta tu alternativa 👇\n\n#ejerciciosresuelto #nivelacionmatematica #paesinvierno #tuprofeindustrial",
          },
          {
            key: "vie-1230-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Aprende por qué subir 20% y bajar 20% siempre da 96% del valor original. Comenta qué alternativa elegiste 👇\n\n#ejerciciosresuelto #paesinvierno #nivelacionmatematica #tuprofeindustrial",
          },
          {
            key: "vie-1230-video-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "vie-2100-video",
        time: "21:00",
        minutesFromMidnight: 1260,
        category: "video",
        role: "matias",
        title: "Ingeniería · Cómo leer el Círculo de Mohr sin memorizar fórmulas",
        detail: "Dual · IG: consola_pasos Azul (53.5 s) | TikTok (18:30): cuaderno_del_profe Azul (22.5 s, zoom_continuo).",
        videoDownloadUrl: "/motor-assets/videos/VIE18-2100-IG-MOHR.mp4?v=202612141045",
        videoLabel: "VIE18-2100-IG-MOHR.mp4 + VIE18-1830-TIKTOK-MOHR.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/VIE18-2100-IG-MOHR.jpg?v=202612141045",
          downloadUrl: "/motor-assets/portadas/VIE18-2100-IG-MOHR.jpg?v=202612141045",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_pasos · Azul",
            durationTarget: "53.5 s · Centro, catetos 30-40 y σ₁ = 100 MPa",
            visualFocus: "Calcula los esfuerzos principales para σx = 80, σy = 20 y τxy = 40 MPa.",
            mp4Url: "/motor-assets/videos/VIE18-2100-IG-MOHR.mp4?v=202612141045",
            mp4Label: "VIE18-2100-IG-MOHR.mp4",
            coverUrl: "/motor-assets/portadas/VIE18-2100-IG-MOHR.jpg?v=202612141045",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Viernes 18-12/2100_IG_Mohr/Cómo leer el Círculo de Mohr sin memorizar fórmulas.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Azul (zoom)",
            durationTarget: "22.5 s · Geometría 3-4-5 (18:30)",
            visualFocus: "Halla σ₁ con σx = 80, σy = 20 y τxy = 40 MPa.",
            mp4Url: "/motor-assets/videos/VIE18-1830-TIKTOK-MOHR.mp4?v=202612141045",
            mp4Label: "VIE18-1830-TIKTOK-MOHR.mp4",
            coverUrl: "/motor-assets/portadas/VIE18-1830-TIKTOK-MOHR.jpg?v=202612141045",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Viernes 18-12/1830_TikTok_Mohr/Círculo de Mohr en 20 segundos.mp4",
          },
        },
        copies: [
          {
            key: "vie-2100-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Explicación visual del círculo de Mohr en ingeniería: centro, radio por Pitágoras y esfuerzos principales.\n\n👉 Escribe «INFO» por interno 👇\n\n#ejerciciosresuelto #ingenieria #fisicauniversitaria #tuprofeindustrial",
          },
          {
            key: "vie-2100-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Cómo calcular el esfuerzo principal máximo con el círculo de Mohr usando centro promedio y Pitágoras. Escribe «INFO» por interno 👇\n\n#ejerciciosresuelto #ingenieria #fisicauniversitaria #tuprofeindustrial",
          },
          {
            key: "vie-2100-video-pin",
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
    fullLabel: "Sábado 19 Dic",
    isoDate: "2026-12-19",
    actions: [
      {
        id: "jue-1230-video",
        time: "12:30",
        minutesFromMidnight: 750,
        category: "video",
        role: "matias",
        title: "Nivelación verano · 3 errores de álgebra al entrar a ingeniería",
        detail: "Dual · IG: consola_error Rojo (46.1 s) | TikTok: cuaderno_del_profe Rojo (33.4 s).",
        videoDownloadUrl: "/motor-assets/videos/JUE17-1230-IG-ERRORES-ALGEBRA.mp4?v=202612151307",
        videoLabel: "JUE17-1230-IG-ERRORES-ALGEBRA.mp4 + JUE17-1230-TIKTOK-ERRORES-ALGEBRA.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/JUE17-1230-IG-ERRORES-ALGEBRA.jpg?v=202612151307",
          downloadUrl: "/motor-assets/portadas/JUE17-1230-IG-ERRORES-ALGEBRA.jpg?v=202612151307",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_error · Rojo",
            durationTarget: "46.1 s · Bases de enseñanza media para Cálculo 1",
            visualFocus: "Corrige estas 3 simplificaciones prohibidas en álgebra.",
            mp4Url: "/motor-assets/videos/JUE17-1230-IG-ERRORES-ALGEBRA.mp4?v=202612151307",
            mp4Label: "JUE17-1230-IG-ERRORES-ALGEBRA.mp4",
            coverUrl: "/motor-assets/portadas/JUE17-1230-IG-ERRORES-ALGEBRA.jpg?v=202612151307",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Jueves 17-12/1230_IG_Errores_Algebra/3 errores de álgebra al entrar a ingeniería.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Rojo",
            durationTarget: "33.4 s · 3 simplificaciones prohibidas",
            visualFocus: "Corrige estas tres reglas antes de nivelación.",
            mp4Url: "/motor-assets/videos/JUE17-1230-TIKTOK-ERRORES-ALGEBRA.mp4?v=202612151307",
            mp4Label: "JUE17-1230-TIKTOK-ERRORES-ALGEBRA.mp4",
            coverUrl: "/motor-assets/portadas/JUE17-1230-TIKTOK-ERRORES-ALGEBRA.jpg?v=202612151307",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Jueves 17-12/1230_TikTok_Errores_Algebra/3 errores de álgebra al entrar a ingeniería.mp4",
          },
        },
        copies: [
          {
            key: "jue-1230-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Nivelación matemática de verano: corrige los 3 fallos clásicos en binomio al cuadrado, simplificación de fracciones y signos.\n\n👉 Escribe «VERANO» por interno 👇\n\n#ejerciciosresuelto #nivelacionmatematica #calculo1 #tuprofeindustrial",
          },
          {
            key: "jue-1230-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Nivelación matemática de verano para evitar errores de álgebra básica al entrar a ingeniería. Escribe «VERANO» por interno 👇\n\n#ejerciciosresuelto #nivelacionmatematica #ingenieria #tuprofeindustrial",
          },
          {
            key: "jue-1230-video-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "sab-1230-video",
        time: "18:30",
        minutesFromMidnight: 1110,
        category: "video",
        role: "matias",
        title: "Física Universitaria · Mito de vectores: ¿3 N + 4 N siempre dan 7 N?",
        detail: "Dual · IG: consola_mito Morado (47.7 s) | TikTok: cuaderno_del_profe Morado (33.0 s, fuerzas a 90°).",
        videoDownloadUrl: "/motor-assets/videos/SAB19-1230-IG-VECTORES-3-4.mp4?v=202612141130",
        videoLabel: "SAB19-1230-IG-VECTORES-3-4.mp4 + SAB19-1230-TIKTOK-VECTORES-3-4.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/SAB19-1230-IG-VECTORES-3-4.jpg?v=202612141130",
          downloadUrl: "/motor-assets/portadas/SAB19-1230-IG-VECTORES-3-4.jpg?v=202612141130",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_mito · Morado",
            durationTarget: "47.7 s · Suma escalar vs vectorial y rango [1, 7] N",
            visualFocus: "Suma dos fuerzas perpendiculares de 3 N y 4 N.",
            mp4Url: "/motor-assets/videos/SAB19-1230-IG-VECTORES-3-4.mp4?v=202612141130",
            mp4Label: "SAB19-1230-IG-VECTORES-3-4.mp4",
            coverUrl: "/motor-assets/portadas/SAB19-1230-IG-VECTORES-3-4.jpg?v=202612141130",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Sabado 19-12/1230_IG_Vectores_3_4/Mito en Física - 3 N + 4 N siempre dan 7 N.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Morado",
            durationTarget: "33.0 s · Pitágoras 3-4-5 → 5 N",
            visualFocus: "Suma dos fuerzas perpendiculares de 3 N y 4 N.",
            mp4Url: "/motor-assets/videos/SAB19-1230-TIKTOK-VECTORES-3-4.mp4?v=202612141130",
            mp4Label: "SAB19-1230-TIKTOK-VECTORES-3-4.mp4",
            coverUrl: "/motor-assets/portadas/SAB19-1230-TIKTOK-VECTORES-3-4.jpg?v=202612141130",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Sabado 19-12/1230_TikTok_Vectores_3_4/Mito - 3 N + 4 N siempre dan 7 N.mp4",
          },
        },
        copies: [
          {
            key: "sab-1230-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Diferencia entre suma escalar y suma vectorial en física universitaria: fuerzas perpendiculares y teorema de Pitágoras.\n\n👉 Guárdalo para repasar Física 👇\n\n#ejerciciosresuelto #fisicauniversitaria #vectores #tuprofeindustrial",
          },
          {
            key: "sab-1230-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Suma de vectores perpendiculares en física universitaria usando el teorema de Pitágoras. Guárdalo para repasar 👇\n\n#ejerciciosresuelto #fisicauniversitaria #vectores #tuprofeindustrial",
          },
          {
            key: "sab-1230-video-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "sab-2100-video",
        time: "21:00",
        minutesFromMidnight: 1260,
        category: "video",
        role: "matias",
        title: "PAES invierno · La curva exponencial de estudiar con tiempo (1.05^t)",
        detail: "Dual · IG: consola_pasos Cian (56.6 s) | TikTok (18:30): cuaderno_del_profe Cian (25.5 s, constancia vs última hora).",
        videoDownloadUrl: "/motor-assets/videos/SAB19-2100-IG-INTERES-ESTUDIO.mp4?v=202612151307",
        videoLabel: "SAB19-2100-IG-INTERES-ESTUDIO.mp4 + SAB19-1830-TIKTOK-INTERES-ESTUDIO.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/SAB19-2100-IG-INTERES-ESTUDIO.jpg?v=202612151307",
          downloadUrl: "/motor-assets/portadas/SAB19-2100-IG-INTERES-ESTUDIO.jpg?v=202612151307",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_pasos · Cian",
            durationTarget: "56.6 s · Día 10, Día 20 y Día 30 (+332 %)",
            visualFocus: "Analiza N(t) = 1.05^t durante 30 días de estudio.",
            mp4Url: "/motor-assets/videos/SAB19-2100-IG-INTERES-ESTUDIO.mp4?v=202612151307",
            mp4Label: "SAB19-2100-IG-INTERES-ESTUDIO.mp4",
            coverUrl: "/motor-assets/portadas/SAB19-2100-IG-INTERES-ESTUDIO.jpg?v=202612151307",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Sabado 19-12/2100_IG_Interes_Estudio/La curva exponencial de preparar PAES con tiempo.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Cian",
            durationTarget: "25.5 s · 1.05³⁰ = 4.32× tu base (18:30)",
            visualFocus: "Compara 1.05³⁰ frente a estudiar solo al final.",
            mp4Url: "/motor-assets/videos/SAB19-1830-TIKTOK-INTERES-ESTUDIO.mp4?v=202612151307",
            mp4Label: "SAB19-1830-TIKTOK-INTERES-ESTUDIO.mp4",
            coverUrl: "/motor-assets/portadas/SAB19-1830-TIKTOK-INTERES-ESTUDIO.jpg?v=202612151307",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Sabado 19-12/1830_TikTok_Interes_Estudio/PAES invierno - estudiar con tiempo vs última hora.mp4",
          },
        },
        copies: [
          {
            key: "sab-2100-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Explicación con función exponencial 1.05^t de por qué estudiar con anticipación para PAES invierno y nivelación de verano.\n\n👉 Escribe «VERANO» por interno 👇\n\n#ejerciciosresuelto #paesinvierno #nivelacionmatematica #tuprofeindustrial",
          },
          {
            key: "sab-2100-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Modelo exponencial aplicado a la preparación de PAES invierno y nivelación matemática de verano. Escribe «VERANO» por interno 👇\n\n#ejerciciosresuelto #paesinvierno #nivelacionmatematica #tuprofeindustrial",
          },
          {
            key: "sab-2100-video-pin",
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
    fullLabel: "Domingo 20 Dic",
    isoDate: "2026-12-20",
    actions: [
      {
        id: "mie-2100-video",
        time: "11:30",
        minutesFromMidnight: 690,
        category: "video",
        role: "matias",
        title: "Física Universitaria · Plano inclinado en examen sin confundir sen/cos",
        detail: "Dual · IG: consola_pasos Cian (53.0 s) | TikTok (18:30): cuaderno_del_profe Cian (31.3 s, regla θ → 0°).",
        videoDownloadUrl: "/motor-assets/videos/MIE16-2100-IG-PLANO-INCLINADO.mp4?v=202612131425",
        videoLabel: "MIE16-2100-IG-PLANO-INCLINADO.mp4 + MIE16-1830-TIKTOK-PLANO-INCLINADO.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/MIE16-2100-IG-PLANO-INCLINADO.jpg?v=202612131425",
          downloadUrl: "/motor-assets/portadas/MIE16-2100-IG-PLANO-INCLINADO.jpg?v=202612131425",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_pasos · Cian",
            durationTarget: "53.0 s · DCL y 2da ley de Newton en 4 pasos",
            visualFocus: "Calcula la aceleración en un plano de 30° sin roce.",
            mp4Url: "/motor-assets/videos/MIE16-2100-IG-PLANO-INCLINADO.mp4?v=202612131425",
            mp4Label: "MIE16-2100-IG-PLANO-INCLINADO.mp4",
            coverUrl: "/motor-assets/portadas/MIE16-2100-IG-PLANO-INCLINADO.jpg?v=202612131425",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Miercoles 16-12/2100_IG_Plano_Inclinado/Plano inclinado sin confundir seno y coseno.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Cian",
            durationTarget: "31.3 s · Regla límite θ → 0° (18:30)",
            visualFocus: "Halla la aceleración de un bloque sin roce en 30°.",
            mp4Url: "/motor-assets/videos/MIE16-1830-TIKTOK-PLANO-INCLINADO.mp4?v=202612131425",
            mp4Label: "MIE16-1830-TIKTOK-PLANO-INCLINADO.mp4",
            coverUrl: "/motor-assets/portadas/MIE16-1830-TIKTOK-PLANO-INCLINADO.jpg?v=202612131425",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Miercoles 16-12/1830_TikTok_Plano_Inclinado/POV - Plano inclinado en examen de repetición.mp4",
          },
        },
        copies: [
          {
            key: "mie-2100-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Guía de física universitaria para examen de repetición: diagrama de cuerpo libre, descomposición del peso y segunda ley de Newton.\n\n👉 Escribe «EXAMEN» por interno 👇\n\n#ejerciciosresuelto #fisicauniversitaria #examenderepeticion #tuprofeindustrial",
          },
          {
            key: "mie-2100-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Cómo descomponer el peso en un plano inclinado en examen de repetición de física universitaria. Escribe «EXAMEN» por interno 👇\n\n#ejerciciosresuelto #fisicauniversitaria #examenderepeticion #tuprofeindustrial",
          },
          {
            key: "mie-2100-video-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_NOCHE,
          },
        ],
      },
      {
        id: "jue-2100-video",
        time: "15:00",
        minutesFromMidnight: 900,
        category: "video",
        role: "matias",
        title: "Física Chile · ¿Cuánto gasta realmente tu hervidor en la cuenta de luz?",
        detail: "Dual · IG: consola_noche Ámbar (43.0 s) | TikTok (18:30): cuaderno_del_profe Ámbar (23.6 s, 2000 W en kWh).",
        videoDownloadUrl: "/motor-assets/videos/JUE17-2100-IG-HERVIDOR-CHILE.mp4?v=202612132210",
        videoLabel: "JUE17-2100-IG-HERVIDOR-CHILE.mp4 + JUE17-1830-TIKTOK-HERVIDOR-CHILE.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/JUE17-2100-IG-HERVIDOR-CHILE.jpg?v=202612132210",
          downloadUrl: "/motor-assets/portadas/JUE17-2100-IG-HERVIDOR-CHILE.jpg?v=202612132210",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Ámbar",
            durationTarget: "43.0 s · Corriente 220 V, kWh y tarifa CLP",
            visualFocus: "Calcula el costo de 3 minutos con P = 2000 W y $180/kWh.",
            mp4Url: "/motor-assets/videos/JUE17-2100-IG-HERVIDOR-CHILE.mp4?v=202612132210",
            mp4Label: "JUE17-2100-IG-HERVIDOR-CHILE.mp4",
            coverUrl: "/motor-assets/portadas/JUE17-2100-IG-HERVIDOR-CHILE.jpg?v=202612132210",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Jueves 17-12/2100_IG_Hervidor_Chile/La física detrás de la cuenta de luz en Chile.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Ámbar",
            durationTarget: "23.6 s · 0.1 kWh = ~$18 CLP por uso (18:30)",
            visualFocus: "Calcula E = P · t en kWh con 220 V y tarifa $180/kWh.",
            mp4Url: "/motor-assets/videos/JUE17-1830-TIKTOK-HERVIDOR-CHILE.mp4?v=202612132210",
            mp4Label: "JUE17-1830-TIKTOK-HERVIDOR-CHILE.mp4",
            coverUrl: "/motor-assets/portadas/JUE17-1830-TIKTOK-HERVIDOR-CHILE.jpg?v=202612132210",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Jueves 17-12/1830_TikTok_Hervidor_Chile/Cuánto gasta tu hervidor en Chile.mp4",
          },
        },
        copies: [
          {
            key: "jue-2100-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Ejemplo aplicado de física universitaria y electricidad en Chile: relación entre volts, watts, corriente y kilowatt hora.\n\n👉 Compártelo con alguien en Chile 👇\n\n#ejerciciosresuelto #fisicauniversitaria #chile #tuprofeindustrial",
          },
          {
            key: "jue-2100-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Cálculo práctico de potencia y energía eléctrica en Chile: cuántos pesos cuesta usar un hervidor de 2000 W. Compártelo con tu casa 👇\n\n#ejerciciosresuelto #fisicauniversitaria #chile #tuprofeindustrial",
          },
          {
            key: "jue-2100-video-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_NOCHE,
          },
        ],
      },
      {
        id: "dom-1230-video",
        time: "18:30",
        minutesFromMidnight: 1110,
        category: "video",
        role: "matias",
        title: "Cálculo 1 · Por qué casi todas las latas cumplen h = 2r",
        detail: "Dual · IG: consola_noche Ámbar (47.9 s) | TikTok: cuaderno_del_profe Ámbar (20.5 s, optimización de cilindro).",
        videoDownloadUrl: "/motor-assets/videos/DOM20-1230-IG-LATA-CILINDRO.mp4?v=202612141210",
        videoLabel: "DOM20-1230-IG-LATA-CILINDRO.mp4 + DOM20-1230-TIKTOK-LATA-CILINDRO.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/DOM20-1230-IG-LATA-CILINDRO.jpg?v=202612141210",
          downloadUrl: "/motor-assets/portadas/DOM20-1230-IG-LATA-CILINDRO.jpg?v=202612141210",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Ámbar",
            durationTarget: "47.9 s · Derivada A'(r) = 0 para mínimo aluminio",
            visualFocus: "Minimiza el área de un cilindro de volumen fijo V.",
            mp4Url: "/motor-assets/videos/DOM20-1230-IG-LATA-CILINDRO.mp4?v=202612141210",
            mp4Label: "DOM20-1230-IG-LATA-CILINDRO.mp4",
            coverUrl: "/motor-assets/portadas/DOM20-1230-IG-LATA-CILINDRO.jpg?v=202612141210",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Domingo 20-12/1230_IG_Lata_Cilindro/Por qué las latas tienen altura igual al diámetro.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Ámbar",
            durationTarget: "20.5 s · Altura = diámetro (h = 2r)",
            visualFocus: "Minimiza A(r) = 2πr² + 2V/r con V fijo.",
            mp4Url: "/motor-assets/videos/DOM20-1230-TIKTOK-LATA-CILINDRO.mp4?v=202612141210",
            mp4Label: "DOM20-1230-TIKTOK-LATA-CILINDRO.mp4",
            coverUrl: "/motor-assets/portadas/DOM20-1230-TIKTOK-LATA-CILINDRO.jpg?v=202612141210",
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Domingo 20-12/1230_TikTok_Lata_Cilindro/El secreto de Cálculo 1 detrás de las latas.mp4",
          },
        },
        copies: [
          {
            key: "dom-1230-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Problema clásico de optimización en cálculo 1: cómo minimizar el área superficial de un cilindro de volumen fijo.\n\n👉 Compártelo si te gusta la ingeniería 👇\n\n#ejerciciosresuelto #calculo1 #ingenieria #tuprofeindustrial",
          },
          {
            key: "dom-1230-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Dato curioso geométrico de cálculo 1 sobre cómo minimizar material en latas cilíndricas. Comparte este dato 👇\n\n#ejerciciosresuelto #calculo1 #ingenieria #tuprofeindustrial",
          },
          {
            key: "dom-1230-video-pin",
            label: "📌 1er Comentario Fijado",
            tone: "green",
            text: PINNED_COMMENT_TUTORIAS,
          },
        ],
      },
      {
        id: "dom-2100-video",
        time: "21:00",
        minutesFromMidnight: 1260,
        category: "video",
        role: "matias",
        title: "Álgebra Lineal · 3 errores con matrices en examen de repetición",
        detail: "Dual · IG: consola_error Rojo (48.9 s) | TikTok (18:30): cuaderno_del_profe Rojo (32.4 s, det, orden e inversa).",
        videoDownloadUrl: "/motor-assets/videos/DOM20-2100-IG-ERRORES-MATRICES.mp4?v=202612151307",
        videoLabel: "DOM20-2100-IG-ERRORES-MATRICES.mp4 + DOM20-1830-TIKTOK-ERRORES-MATRICES.mp4",
        assetPreview: {
          url: "/motor-assets/portadas/DOM20-2100-IG-ERRORES-MATRICES.jpg?v=202612151307",
          downloadUrl: "/motor-assets/portadas/DOM20-2100-IG-ERRORES-MATRICES.jpg?v=202612151307",
          name: "Portada IG",
        },
        dual: {
          ig: {
            theme: "consola_error · Rojo",
            durationTarget: "48.9 s · det(A+B), AB≠BA y despeje A⁻¹B",
            visualFocus: "Corrige estas tres reglas con matrices cuadradas A y B.",
            mp4Url: "/motor-assets/videos/DOM20-2100-IG-ERRORES-MATRICES.mp4?v=202612151307",
            mp4Label: "DOM20-2100-IG-ERRORES-MATRICES.mp4",
            coverUrl: "/motor-assets/portadas/DOM20-2100-IG-ERRORES-MATRICES.jpg?v=202612151307",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Domingo 20-12/2100_IG_Errores_Matrices/Los 3 errores de Álgebra Lineal en examen de repetición.mp4",
          },
          tiktok: {
            theme: "cuaderno_del_profe · Rojo",
            durationTarget: "32.4 s · No dividas matrices (18:30)",
            visualFocus: "Evita estos tres fallos clásicos en matrices.",
            mp4Url: "/motor-assets/videos/DOM20-1830-TIKTOK-ERRORES-MATRICES.mp4?v=202612151307",
            mp4Label: "DOM20-1830-TIKTOK-ERRORES-MATRICES.mp4",
            coverUrl: "/motor-assets/portadas/DOM20-1830-TIKTOK-ERRORES-MATRICES.jpg?v=202612151307",
            qcDefaultPending: true,
            finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Domingo 20-12/1830_TikTok_Errores_Matrices/3 errores en Álgebra Lineal que cuestan el examen.mp4",
          },
        },
        copies: [
          {
            key: "dom-2100-video-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: "Cómo evitar los 3 errores más frecuentes con matrices y determinantes en álgebra lineal y nivelación universitaria.\n\n👉 Agenda diagnóstico o escribe «EXAMEN» 👇\n\n#ejerciciosresuelto #algebralineal #examenderepeticion #tuprofeindustrial",
          },
          {
            key: "dom-2100-video-tk",
            label: "📱 Copy Corto TikTok",
            text: "Evita los 3 errores más frecuentes de álgebra lineal en examen de repetición: determinante de suma, orden del producto e inversa. Escribe «EXAMEN» por interno 👇\n\n#ejerciciosresuelto #algebralineal #examenderepeticion #tuprofeindustrial",
          },
          {
            key: "dom-2100-video-pin",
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
