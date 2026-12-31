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
    fullLabel: "Lunes 28 Dic",
    isoDate: "2026-12-28",
    actions: [
      {
        id: "lun21-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Cálculo 1 · Error clásico en integral de 1/x²",
        detail:
          "Corto (32.4 s · 4 redes) · cuaderno_del_profe Rojo · Arranque golpe_tachado + contraste 1/x vs 1/x².",
        videoDownloadUrl: "/motor-assets/videos/LUN21-1300-CORTO-INTEGRAL-X2.mp4?v=202612211140",
        videoLabel: "LUN21-1300-CORTO-INTEGRAL-X2.mp4",
        finderPath:
          "/Users/documentos/Documents/tuprofeindustrial/Publicar/Lunes 21-12/1300_Corto_Integral_X2/LUN21-1300-CORTO-INTEGRAL-X2.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/LUN21-1300-CORTO-INTEGRAL-X2.jpg?v=202612211140",
          downloadUrl: "/motor-assets/portadas/LUN21-1300-CORTO-INTEGRAL-X2.jpg?v=202612211140",
          name: "Portada Integral 1/x²",
        },
        copies: [
          {
            key: "lun21-1300-ig",
            label: "📸 Copy IG / FB / TikTok",
            tone: "primary",
            text: `No confundas la integral de 1/x con 1/x² en tu examen de repetición de Cálculo 1. Aprende por qué no da logaritmo y cómo resolverla.

Escribe «EXAMEN» por interno 👇

#ejerciciosresuelto #calculo1 #integrales #examenderepeticion #tuprofeindustrial`,
          },
          {
            key: "lun21-1300-yt",
            label: "▶️ Título YouTube Shorts",
            text: "Error clásico al integrar 1 partido en x cuadrado en Cálculo 1",
          },
        ],
      },
      {
        id: "lun21-1800-video",
        time: "18:00",
        minutesFromMidnight: 18 * 60,
        category: "video",
        role: "matias",
        title: "Álgebra universitaria · Trampa de dominio (x² - 4)/(x - 2) = 0",
        detail:
          "Corto (35.8 s · 4 redes) · cuaderno_del_profe Verde · Arranque golpe_tachado + Manim (hueco en (2, 4) con zoom).",
        videoDownloadUrl: "/motor-assets/videos/LUN21-1800-CORTO-TRAMPA-DOMINIO.mp4?v=202612211140",
        videoLabel: "LUN21-1800-CORTO-TRAMPA-DOMINIO.mp4",
        finderPath:
          "/Users/documentos/Documents/tuprofeindustrial/Publicar/Lunes 21-12/1800_Corto_Trampa_Dominio/LUN21-1800-CORTO-TRAMPA-DOMINIO.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/LUN21-1800-CORTO-TRAMPA-DOMINIO.jpg?v=202612211140",
          downloadUrl: "/motor-assets/portadas/LUN21-1800-CORTO-TRAMPA-DOMINIO.jpg?v=202612211140",
          name: "Portada Trampa Dominio",
        },
        copies: [
          {
            key: "lun21-1800-ig",
            label: "📸 Copy IG / FB / TikTok",
            tone: "primary",
            text: `Por qué x = 2 no es solución de (x² - 4)/(x - 2) = 0 en Álgebra universitaria. Evita dividir por cero y reconoce el hueco en (2, 4).

#ejerciciosresueltos #algebra #dominio #calculo1 #tuprofeindustrial`,
          },
          {
            key: "lun21-1800-yt",
            label: "▶️ Título YouTube Shorts",
            text: "Trampa de dominio al resolver (x² - 4) sobre (x - 2) = 0",
          },
        ],
      },
    ],
    videos: [
      {
        id: "vid-lun21-1300",
        time: "13:00",
        title: "Cálculo 1 · Error clásico en integral de 1/x²",
        duration: "32.4 s",
        mp4Url: "/motor-assets/videos/LUN21-1300-CORTO-INTEGRAL-X2.mp4?v=202612211140",
        mp4Name: "LUN21-1300-CORTO-INTEGRAL-X2.mp4",
        coverUrl: "/motor-assets/portadas/LUN21-1300-CORTO-INTEGRAL-X2.jpg?v=202612211140",
        coverName: "LUN21-1300-CORTO-INTEGRAL-X2.jpg",
      },
      {
        id: "vid-lun21-1800",
        time: "18:00",
        title: "Álgebra · Trampa de dominio (x² - 4)/(x - 2) = 0",
        duration: "35.8 s",
        mp4Url: "/motor-assets/videos/LUN21-1800-CORTO-TRAMPA-DOMINIO.mp4?v=202612211140",
        mp4Name: "LUN21-1800-CORTO-TRAMPA-DOMINIO.mp4",
        coverUrl: "/motor-assets/portadas/LUN21-1800-CORTO-TRAMPA-DOMINIO.jpg?v=202612211140",
        coverName: "LUN21-1800-CORTO-TRAMPA-DOMINIO.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },
  mar01: {
    key: "mar01",
    shortLabel: "Mar",
    fullLabel: "Martes 29 Dic",
    isoDate: "2026-12-29",
    actions: [
      {
        id: "mar22-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Física (datos) — Caída libre vs. disparo horizontal (mismo tiempo)",
        detail: "Corto (20.0 s · 4 redes) · cuaderno_del_profe Ámbar · simulacion_fisica (pymunk).",
        videoDownloadUrl: "/motor-assets/videos/MAR22-1300-CORTO-CAIDA-HORIZONTAL.mp4?v=202612211320",
        videoLabel: "MAR22-1300-CORTO-CAIDA-HORIZONTAL.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Martes 22-12/1300_Corto_Caida_Horizontal/MAR22-1300-CORTO-CAIDA-HORIZONTAL.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MAR22-1300-CORTO-CAIDA-HORIZONTAL.jpg?v=202612211320",
          downloadUrl: "/motor-assets/portadas/MAR22-1300-CORTO-CAIDA-HORIZONTAL.jpg?v=202612211320",
          name: "Portada Caída Horizontal",
        },
      },
      {
        id: "mar22-1800-video",
        time: "18:00",
        minutesFromMidnight: 18 * 60,
        category: "video",
        role: "matias",
        title: "Cálculo 1 (mito_realidad) — Continua no implica derivable (|x|)",
        detail: "Corto (31.8 s · 4 redes) · cuaderno_del_profe Morado · golpe_tachado + |x|.",
        videoDownloadUrl: "/motor-assets/videos/MAR22-1800-CORTO-CONTINUA-DERIVABLE.mp4?v=202612211320",
        videoLabel: "MAR22-1800-CORTO-CONTINUA-DERIVABLE.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Martes 22-12/1800_Corto_Continua_Derivable/MAR22-1800-CORTO-CONTINUA-DERIVABLE.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MAR22-1800-CORTO-CONTINUA-DERIVABLE.jpg?v=202612211320",
          downloadUrl: "/motor-assets/portadas/MAR22-1800-CORTO-CONTINUA-DERIVABLE.jpg?v=202612211320",
          name: "Portada Continua Derivable",
        },
      },
      {
        id: "mar29-1300-errores-factorizar",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Martes 29 Dic · Cálculo 1 — 3 errores al factorizar",
        detail: "Corto (31.4 s · 1080×1920 · 4 redes) · cuaderno_del_profe Rojo · golpe_tachado + academic_focus.mp3.",
        videoDownloadUrl: "/motor-assets/videos/MAR29-1300-ERRORES-FACTORIZAR.mp4?v=202612292055",
        videoLabel: "MAR29-1300-ERRORES-FACTORIZAR.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Martes 29-12/1300_Corto/MAR29-1300-ERRORES-FACTORIZAR.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MAR29-1300-ERRORES-FACTORIZAR.jpg?v=202612292055",
          downloadUrl: "/motor-assets/portadas/MAR29-1300-ERRORES-FACTORIZAR.jpg?v=202612292055",
          name: "Portada 3 errores al factorizar",
        },
        copies: [
          {
            key: "mar29-fact-ig",
            label: "📸 Copy IG / FB / TikTok",
            tone: "primary",
            text: `Si tachas así en un examen de Cálculo 1, te quitan todo el puntaje.

No canceles términos que restan ni olvides la restricción x ≠ 3 antes de simplificar (x² - 9)/(x - 3). Factoriza primero y recién después simplifica.

En x = 3, ¿hay una asíntota o un hueco? Te leo en comentarios 👇

#calculo1 #factorizacion #algebra #ejerciciosresueltos #tuprofeindustrial`,
          },
          {
            key: "mar29-fact-yt",
            label: "▶️ Título YouTube Shorts",
            text: "3 errores al factorizar en Cálculo 1 (no taches sumandos así)",
          },
        ],
      },
      {
        id: "mar29-banach-tarski-3d",
        time: "21:15",
        minutesFromMidnight: 21 * 60 + 15,
        category: "video",
        role: "matias",
        title: "Martes 29 Dic · Dato 3D — Paradoja de Banach-Tarski",
        detail: "Corto (30.6 s · 1080×1920 · 4 redes) · consola_noche + Blender 5.3.1 Fresnel (#00E5FF / #FFD600) + curious_circuitry.mp3 + SFX.",
        videoDownloadUrl: "/motor-assets/videos/MAR29-BANACH-TARSKI-3D.mp4?v=202612291900",
        videoLabel: "MAR29-BANACH-TARSKI-3D.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Martes 29-12/1300_Corto/MAR29-BANACH-TARSKI-3D.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MAR29-BANACH-TARSKI-3D.jpg?v=202612291900",
          downloadUrl: "/motor-assets/portadas/MAR29-BANACH-TARSKI-3D.jpg?v=202612291900",
          name: "Portada Banach-Tarski 3D",
        },
        copies: [
          {
            key: "mar29-bt-ig",
            label: "📸 Copy IG / FB / TikTok",
            tone: "primary",
            text: `¿Duplicar una esfera sólida sin agregar ni un punto?

En matemáticas es real: la paradoja de Banach-Tarski. Cortas la esfera en solo 5 piezas tan complejas que pierden el concepto de volumen, y con el Axioma de Elección las rearmas en dos esferas iguales a la original.

Comenta «PARADOJA» si quieres más datos así 👇

#banachtarski #matematicas #paradoja #infinito #tuprofeindustrial`,
          },
          {
            key: "mar29-bt-yt",
            label: "▶️ Título YouTube Shorts",
            text: "La paradoja de Banach-Tarski en 30 segundos (5 piezas no medibles)",
          },
        ],
      },
    ],
    videos: [
      {
        id: "vid-mar22-1300",
        time: "13:00",
        title: "Física · Caída libre vs. disparo horizontal",
        duration: "20.0 s",
        mp4Url: "/motor-assets/videos/MAR22-1300-CORTO-CAIDA-HORIZONTAL.mp4?v=202612211320",
        mp4Name: "MAR22-1300-CORTO-CAIDA-HORIZONTAL.mp4",
        coverUrl: "/motor-assets/portadas/MAR22-1300-CORTO-CAIDA-HORIZONTAL.jpg?v=202612211320",
        coverName: "MAR22-1300-CORTO-CAIDA-HORIZONTAL.jpg",
      },
      {
        id: "vid-mar22-1800",
        time: "18:00",
        title: "Cálculo 1 · Continua no implica derivable (|x|)",
        duration: "31.8 s",
        mp4Url: "/motor-assets/videos/MAR22-1800-CORTO-CONTINUA-DERIVABLE.mp4?v=202612211320",
        mp4Name: "MAR22-1800-CORTO-CONTINUA-DERIVABLE.mp4",
        coverUrl: "/motor-assets/portadas/MAR22-1800-CORTO-CONTINUA-DERIVABLE.jpg?v=202612211320",
        coverName: "MAR22-1800-CORTO-CONTINUA-DERIVABLE.jpg",
      },
      {
        id: "vid-mar29-fact",
        time: "13:00",
        title: "Cálculo 1 · 3 errores al factorizar (Martes 29 Dic)",
        duration: "31.4 s",
        mp4Url: "/motor-assets/videos/MAR29-1300-ERRORES-FACTORIZAR.mp4?v=202612292055",
        mp4Name: "MAR29-1300-ERRORES-FACTORIZAR.mp4",
        coverUrl: "/motor-assets/portadas/MAR29-1300-ERRORES-FACTORIZAR.jpg?v=202612292055",
        coverName: "MAR29-1300-ERRORES-FACTORIZAR.jpg",
      },
      {
        id: "vid-mar29-bt",
        time: "21:15",
        title: "Dato 3D · Paradoja de Banach-Tarski (Martes 29 Dic)",
        duration: "30.6 s",
        mp4Url: "/motor-assets/videos/MAR29-BANACH-TARSKI-3D.mp4?v=202612291900",
        mp4Name: "MAR29-BANACH-TARSKI-3D.mp4",
        coverUrl: "/motor-assets/portadas/MAR29-BANACH-TARSKI-3D.jpg?v=202612291900",
        coverName: "MAR29-BANACH-TARSKI-3D.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },
  mie02: {
    key: "mie02",
    shortLabel: "Mié",
    fullLabel: "Miércoles 30 Dic",
    isoDate: "2026-12-30",
    actions: [
      {
        id: "mie23-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Álgebra lineal (nadie_te_enseno) — Determinante cero y colapso del plano",
        detail: "Corto (25.7 s · 4 redes) · cuaderno_del_profe Azul · determinante_cuadricula en vivo.",
        videoDownloadUrl: "/motor-assets/videos/MIE23-1300-CORTO-DETERMINANTE-CERO.mp4?v=202612211320",
        videoLabel: "MIE23-1300-CORTO-DETERMINANTE-CERO.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Miercoles 23-12/1300_Corto_Determinante_Cero/MIE23-1300-CORTO-DETERMINANTE-CERO.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MIE23-1300-CORTO-DETERMINANTE-CERO.jpg?v=202612211320",
          downloadUrl: "/motor-assets/portadas/MIE23-1300-CORTO-DETERMINANTE-CERO.jpg?v=202612211320",
          name: "Portada Determinante Cero",
        },
      },
      {
        id: "mie23-1800-video",
        time: "18:00",
        minutesFromMidnight: 18 * 60,
        category: "video",
        role: "matias",
        title: "Error clásico (tres_errores) — √(a² + b²) ≠ a + b",
        detail: "Corto (35.3 s · 4 redes) · cuaderno_del_profe Rojo · golpe_tachado + triángulo 3-4-5.",
        videoDownloadUrl: "/motor-assets/videos/MIE23-1800-CORTO-RAIZ-SUMA.mp4?v=202612211320",
        videoLabel: "MIE23-1800-CORTO-RAIZ-SUMA.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Miercoles 23-12/1800_Corto_Raiz_Suma/MIE23-1800-CORTO-RAIZ-SUMA.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MIE23-1800-CORTO-RAIZ-SUMA.jpg?v=202612211320",
          downloadUrl: "/motor-assets/portadas/MIE23-1800-CORTO-RAIZ-SUMA.jpg?v=202612211320",
          name: "Portada Raíz Suma",
        },
      },
      {
        id: "mie30-trompeta-gabriel-3d",
        time: "21:15",
        minutesFromMidnight: 21 * 60 + 15,
        category: "video",
        role: "matias",
        title: "Miércoles 30 Dic · Dato 3D — La Trompeta de Gabriel",
        detail: "Corto (28.4 s · 1080×1920 · 4 redes · 0 hallazgos auditoría) · consola_noche (chip DATO + fuente) + Blender vidrio/wireframe + líquido cian + cierre CTA logo TP.",
        videoDownloadUrl: "/motor-assets/videos/MIE30-TROMPETA-GABRIEL-3D.mp4?v=202612292324",
        videoLabel: "MIE30-TROMPETA-GABRIEL-3D.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Miercoles 30-12/1300_Corto/MIE30-TROMPETA-GABRIEL-3D.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MIE30-TROMPETA-GABRIEL-3D.jpg?v=202612292324",
          downloadUrl: "/motor-assets/portadas/MIE30-TROMPETA-GABRIEL-3D.jpg?v=202612292324",
          name: "Portada Trompeta de Gabriel 3D",
        },
        copies: [
          {
            key: "mie30-tg-ig",
            label: "📸 Copy IG / FB / TikTok",
            tone: "primary",
            text: `¿Se puede llenar de pintura algo que jamás podrías pintar por fuera?

Gira y = 1/x desde x = 1 hasta el infinito: nace la Trompeta de Gabriel. Su volumen es finito (V = π ≈ 3,14), pero su área superficial es infinita (A = ∞).

Guarda este dato si te voló la cabeza 👇

#calculo #trompetadegabriel #matematicas #paradoja #tuprofeindustrial`,
          },
          {
            key: "mie30-tg-yt",
            label: "▶️ Título YouTube Shorts",
            text: "La paradoja de la Trompeta de Gabriel (volumen finito y área infinita)",
          },
        ],
      },
      {
        id: "mie30-los-bronces-opcion-a",
        time: "21:45",
        minutesFromMidnight: 21 * 60 + 45,
        category: "video",
        role: "matias",
        title: "Miércoles 30 Dic · Dato — Los Bronces: 3 escenas (Opción A · Motor TPI)",
        detail: "Corto (85.4 s · 1080×1920 · 4 redes) · consola_noche + ilustraciones isométricas + capas_animadas + Whisper y=0.74.",
        videoDownloadUrl: "/motor-assets/videos/MIE30-LOS-BRONCES-OPCION-A.mp4?v=202612302259",
        videoLabel: "MIE30-LOS-BRONCES-OPCION-A.mp4",
        finderPath: "/Users/documentos/Downloads/tuprofeindustrial-videos/salida/los-bronces-3-escenas/los-bronces-3-escenas.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MIE30-LOS-BRONCES-OPCION-A.jpg?v=202612302259",
          downloadUrl: "/motor-assets/portadas/MIE30-LOS-BRONCES-OPCION-A.jpg?v=202612302259",
          name: "Portada Los Bronces Opción A",
        },
        copies: [
          {
            key: "mie30-lb-a-ig",
            label: "📸 Copy IG / FB / TikTok",
            tone: "primary",
            text: `Así colapsó el sistema hidráulico de Minera Los Bronces, en 3 escenas y con cifras oficiales:

1. Sobrecarga: diseñada para 1.500 m³/h, recibió 2.800 m³/h (+86,7% · déficit de 361 L/s).
2. Química: pH bajó de 5,2 a 3,6 (39,8× más acidez; Fe 215×, Cu 32×, As 16×).
3. Clausura: Causa S-87-2026 (2° Tribunal Ambiental) mantiene paralización hasta el 15 de enero de 2027.

Fuente: MinMinería · 2.º Tribunal Ambiental · SMA · U. de Chile.

#losbronces #ingenieria #medioambiente #mineria #tuprofeindustrial`,
          },
          {
            key: "mie30-lb-a-yt",
            label: "▶️ Título YouTube Shorts",
            text: "Los Bronces: 3 escenas de la falla hidráulica (cifras oficiales S-87-2026)",
          },
        ],
      },
      {
        id: "mie30-los-bronces-opcion-b",
        time: "22:15",
        minutesFromMidnight: 22 * 60 + 15,
        category: "video",
        role: "matias",
        title: "Miércoles 30 Dic · Dato 3D — Los Bronces: 3 escenas (Opción B · Blender 2.5D)",
        detail: "Corto (88.8 s · 1080×1920 · 4 redes) · Blender 5.3.1 EEVEE 4 planos en Z + cámara ease-out + Charon + Whisper y=0.74.",
        videoDownloadUrl: "/motor-assets/videos/MIE30-LOS-BRONCES-OPCION-B-BLENDER.mp4?v=202612302259",
        videoLabel: "MIE30-LOS-BRONCES-OPCION-B-BLENDER.mp4",
        finderPath: "/Users/documentos/Downloads/tuprofeindustrial-videos/salida/los-bronces-3-escenas-blender/los-bronces-3-escenas-blender.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MIE30-LOS-BRONCES-OPCION-B-BLENDER.jpg?v=202612302259",
          downloadUrl: "/motor-assets/portadas/MIE30-LOS-BRONCES-OPCION-B-BLENDER.jpg?v=202612302259",
          name: "Portada Los Bronces Opción B (Blender)",
        },
        copies: [
          {
            key: "mie30-lb-b-ig",
            label: "📸 Copy IG / FB / TikTok",
            tone: "primary",
            text: `Así colapsó el sistema hidráulico de Minera Los Bronces, en 3 escenas y con cifras oficiales:

1. Sobrecarga: diseñada para 1.500 m³/h, recibió 2.800 m³/h (+86,7% · déficit de 361 L/s).
2. Química: pH bajó de 5,2 a 3,6 (39,8× más acidez; Fe 215×, Cu 32×, As 16×).
3. Clausura: Causa S-87-2026 (2° Tribunal Ambiental) mantiene paralización hasta el 15 de enero de 2027.

Fuente: MinMinería · 2.º Tribunal Ambiental · SMA · U. de Chile.

#losbronces #ingenieria #medioambiente #mineria #tuprofeindustrial`,
          },
          {
            key: "mie30-lb-b-yt",
            label: "▶️ Título YouTube Shorts",
            text: "Los Bronces: 3 escenas de la falla hidráulica (Blender 2.5D)",
          },
        ],
      },
      {
        id: "mie30-los-bronces-fusion-ab",
        time: "22:45",
        minutesFromMidnight: 22 * 60 + 45,
        category: "video",
        role: "matias",
        title: "Miércoles 30 Dic · Dato 3D — Los Bronces: 3 escenas (Fusión A + B)",
        detail: "Corto (88.8 s · 1080×1920 · 4 redes) · Estructura Opción A + cámara 2.5D Blender + caudal/derrame líquido UV + medidores animados + Whisper y=0.74.",
        videoDownloadUrl: "/motor-assets/videos/MIE30-LOS-BRONCES-FUSION-AB.mp4?v=202612310011",
        videoLabel: "MIE30-LOS-BRONCES-FUSION-AB.mp4",
        finderPath: "/Users/documentos/Downloads/tuprofeindustrial-videos/salida/los-bronces-fusion-ab/los-bronces-fusion-ab.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MIE30-LOS-BRONCES-FUSION-AB.jpg?v=202612310011",
          downloadUrl: "/motor-assets/portadas/MIE30-LOS-BRONCES-FUSION-AB.jpg?v=202612310011",
          name: "Portada Los Bronces Fusión A + B",
        },
        copies: [
          {
            key: "mie30-lb-ab-ig",
            label: "📸 Copy IG / FB / TikTok",
            tone: "primary",
            text: `Así colapsó el sistema hidráulico de Minera Los Bronces, en 3 escenas y con cifras oficiales:

1. Sobrecarga: diseñada para 1.500 m³/h, recibió 2.800 m³/h (+86,7% · déficit de 361 L/s).
2. Química: pH bajó de 5,2 a 3,6 (39,8× más acidez; Fe 215×, Cu 32×, As 16×).
3. Clausura: Causa S-87-2026 (2° Tribunal Ambiental) mantiene paralización hasta el 15 de enero de 2027.

Fuente: MinMinería · 2.º Tribunal Ambiental · SMA · U. de Chile.

#losbronces #ingenieria #medioambiente #mineria #tuprofeindustrial`,
          },
          {
            key: "mie30-lb-ab-yt",
            label: "▶️ Título YouTube Shorts",
            text: "Los Bronces: 3 escenas de la falla hidráulica (Fusión A + B)",
          },
        ],
      },
      {
        id: "mie30-los-bronces-impacto-ambiental",
        time: "23:15",
        minutesFromMidnight: 23 * 60 + 15,
        category: "video",
        role: "matias",
        title: "Miércoles 30 Dic · Dato 3D — Los Bronces: Impacto Ambiental (Versión Final)",
        detail: "Corto (89.0 s · 1080×1920 · 4 redes · 0 hallazgos auditoría) · Fondo negro puro + LaTeX real + olas 3D + medidor semáforo + cierre CTA + Whisper y=0.74.",
        videoDownloadUrl: "/motor-assets/videos/MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.mp4?v=202612310935",
        videoLabel: "MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.mp4",
        finderPath: "/Users/documentos/Downloads/tuprofeindustrial-videos/salida/los-bronces-impacto-ambiental/los-bronces-impacto-ambiental.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.jpg?v=202612310935",
          downloadUrl: "/motor-assets/portadas/MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.jpg?v=202612310935",
          name: "Portada Los Bronces Impacto Ambiental (Final)",
        },
        copies: [
          {
            key: "mie30-lb-fin-ig",
            label: "📸 Copy IG / FB / TikTok",
            tone: "primary",
            text: `Así colapsó el sistema hidráulico de Minera Los Bronces y este fue su impacto ambiental, con cifras oficiales:

1. Caudal: diseñada para 1.500 m³/h, recibió 2.800 m³/h (+86,7% · déficit de 361 L/s sin neutralizar).
2. Química: pH bajó de 5,2 a 3,6 (39,8× más acidez; Fe 215×, Cu 32×, As 16×).
3. Clausura: Causa S-87-2026 (2.º Tribunal Ambiental) mantiene paralización hasta el 15 de enero de 2027.

Fuente: MinMinería · 2.º Tribunal Ambiental · SMA · U. de Chile.

#losbronces #impactoambiental #ingenieria #mineria #tuprofeindustrial`,
          },
          {
            key: "mie30-lb-fin-yt",
            label: "▶️ Título YouTube Shorts",
            text: "Los Bronces: impacto ambiental y colapso hidráulico (cifras oficiales S-87-2026)",
          },
        ],
      },
    ],
    videos: [
      {
        id: "vid-mie23-1300",
        time: "13:00",
        title: "Álgebra lineal · Determinante cero",
        duration: "25.7 s",
        mp4Url: "/motor-assets/videos/MIE23-1300-CORTO-DETERMINANTE-CERO.mp4?v=202612211320",
        mp4Name: "MIE23-1300-CORTO-DETERMINANTE-CERO.mp4",
        coverUrl: "/motor-assets/portadas/MIE23-1300-CORTO-DETERMINANTE-CERO.jpg?v=202612211320",
        coverName: "MIE23-1300-CORTO-DETERMINANTE-CERO.jpg",
      },
      {
        id: "vid-mie23-1800",
        time: "18:00",
        title: "Error clásico · √(a² + b²) ≠ a + b",
        duration: "35.3 s",
        mp4Url: "/motor-assets/videos/MIE23-1800-CORTO-RAIZ-SUMA.mp4?v=202612211320",
        mp4Name: "MIE23-1800-CORTO-RAIZ-SUMA.mp4",
        coverUrl: "/motor-assets/portadas/MIE23-1800-CORTO-RAIZ-SUMA.jpg?v=202612211320",
        coverName: "MIE23-1800-CORTO-RAIZ-SUMA.jpg",
      },
      {
        id: "vid-mie30-tg",
        time: "21:15",
        title: "Dato 3D · La Trompeta de Gabriel (Miércoles 30 Dic)",
        duration: "28.4 s",
        mp4Url: "/motor-assets/videos/MIE30-TROMPETA-GABRIEL-3D.mp4?v=202612292324",
        mp4Name: "MIE30-TROMPETA-GABRIEL-3D.mp4",
        coverUrl: "/motor-assets/portadas/MIE30-TROMPETA-GABRIEL-3D.jpg?v=202612292324",
        coverName: "MIE30-TROMPETA-GABRIEL-3D.jpg",
      },
      {
        id: "vid-mie30-lb-a",
        time: "21:45",
        title: "Dato · Los Bronces 3 escenas (Opción A · Motor TPI)",
        duration: "85.4 s",
        mp4Url: "/motor-assets/videos/MIE30-LOS-BRONCES-OPCION-A.mp4?v=202612302259",
        mp4Name: "MIE30-LOS-BRONCES-OPCION-A.mp4",
        coverUrl: "/motor-assets/portadas/MIE30-LOS-BRONCES-OPCION-A.jpg?v=202612302259",
        coverName: "MIE30-LOS-BRONCES-OPCION-A.jpg",
      },
      {
        id: "vid-mie30-lb-b",
        time: "22:15",
        title: "Dato 3D · Los Bronces 3 escenas (Opción B · Blender 2.5D)",
        duration: "88.8 s",
        mp4Url: "/motor-assets/videos/MIE30-LOS-BRONCES-OPCION-B-BLENDER.mp4?v=202612302259",
        mp4Name: "MIE30-LOS-BRONCES-OPCION-B-BLENDER.mp4",
        coverUrl: "/motor-assets/portadas/MIE30-LOS-BRONCES-OPCION-B-BLENDER.jpg?v=202612302259",
        coverName: "MIE30-LOS-BRONCES-OPCION-B-BLENDER.jpg",
      },
      {
        id: "vid-mie30-lb-ab",
        time: "22:45",
        title: "Dato 3D · Los Bronces 3 escenas (Fusión A + B)",
        duration: "88.8 s",
        mp4Url: "/motor-assets/videos/MIE30-LOS-BRONCES-FUSION-AB.mp4?v=202612310011",
        mp4Name: "MIE30-LOS-BRONCES-FUSION-AB.mp4",
        coverUrl: "/motor-assets/portadas/MIE30-LOS-BRONCES-FUSION-AB.jpg?v=202612310011",
        coverName: "MIE30-LOS-BRONCES-FUSION-AB.jpg",
      },
      {
        id: "vid-mie30-lb-final",
        time: "23:15",
        title: "Dato 3D · Los Bronces: Impacto Ambiental (Versión Final)",
        duration: "89.0 s",
        mp4Url: "/motor-assets/videos/MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.mp4?v=202612310935",
        mp4Name: "MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.mp4",
        coverUrl: "/motor-assets/portadas/MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.jpg?v=202612310935",
        coverName: "MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },
  jue03: {
    key: "jue03",
    shortLabel: "Jue",
    fullLabel: "Jueves 31 Dic (Fin de Año)",
    isoDate: "2026-12-31",
    actions: [
      {
        id: "jue31-los-bronces-impacto-ambiental",
        time: "12:00",
        minutesFromMidnight: 12 * 60,
        category: "video",
        role: "matias",
        title: "Jueves 31 Dic · Dato 3D — Los Bronces: Impacto Ambiental (Versión Final)",
        detail: "Corto (89.1 s · 1080×1920 · 4 redes · 0 hallazgos auditoría) · Fondo negro puro + LaTeX real + espuma 3D translúcida + medidor semáforo + cierre CTA logo TP + Whisper y=0.74.",
        videoDownloadUrl: "/motor-assets/videos/MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.mp4?v=202612311156",
        videoLabel: "MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.mp4",
        finderPath: "/Users/documentos/Downloads/tuprofeindustrial-videos/salida/los-bronces-impacto-ambiental/los-bronces-impacto-ambiental.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.jpg?v=202612311156",
          downloadUrl: "/motor-assets/portadas/MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.jpg?v=202612311156",
          name: "Portada Los Bronces Impacto Ambiental (Final)",
        },
        copies: [
          {
            key: "jue31-lb-fin-ig",
            label: "📸 Copy Instagram / Facebook",
            tone: "primary",
            text: `Así colapsó el sistema hidráulico de Minera Los Bronces y este fue su impacto ambiental, con cifras oficiales:

1. Caudal: diseñada para 1.500 m³/h, recibió 2.800 m³/h (+86,7% · déficit de 361 L/s sin neutralizar).
2. Química: pH bajó de 5,2 a 3,6 (39,8× más acidez; Fe 215×, Cu 32×, As 16×).
3. Clausura: Causa S-87-2026 (2.º Tribunal Ambiental) mantiene paralización hasta el 15 de enero de 2027.

Fuente: MinMinería · 2.º Tribunal Ambiental · SMA · U. de Chile.
Línea base: diseño 1.500 m³/h vs operada 2.200 m³/h · agua neutralizada pH 5,2.

#losbronces #impactoambiental #ingenieria #mineria #tuprofeindustrial`,
          },
          {
            key: "jue31-lb-fin-tt",
            label: "🎵 Descripción TikTok",
            tone: "primary",
            text: `Así colapsó Minera Los Bronces y este fue su impacto ambiental (con cifras oficiales):

• Sobrecarga: 2.800 m³/h frente a 1.500 m³/h de diseño (+86,7% · 361 L/s sin neutralizar).
• Química: pH cayó de 5,2 a 3,6 (39,8× más acidez; Fe 215×, Cu 32×, As 16×).
• Causa S-87-2026 (2.º Tribunal Ambiental): paralizada hasta el 15 de enero de 2027.

Comparte este análisis para que se entienda con datos reales y síguenos para más ingeniería aplicada.

#losbronces #impactoambiental #ingenieria #mineria #chile #tuprofeindustrial`,
          },
          {
            key: "jue31-lb-fin-yt-titulo",
            label: "▶️ Título YouTube Shorts",
            text: "Los Bronces: impacto ambiental y colapso hidráulico (cifras oficiales S-87-2026)",
          },
          {
            key: "jue31-lb-fin-yt-desc",
            label: "▶️ Descripción YouTube Shorts",
            text: `Análisis técnico del colapso hidráulico en Minera Los Bronces y su impacto ambiental con datos oficiales:

1. Sobrecarga hidráulica: planta diseñada para 1.500 m³/h recibió 2.800 m³/h (+86,7% sobre diseño; déficit operacional de +1.300 m³/h ≈ 361 L/s sin neutralizar).
2. Colapso del pH: descarga sin tratar bajó de pH 5,2 a 3,6 (10^1,6 ≈ 39,8× más acidez [H⁺]). Excesos respecto a la solución tratada de la propia mina: Fe 215×, Cu 32× y As 16×.
3. Impacto y clausura legal: cierre preventivo de captaciones en el río Mapocho mientras el río Maipo sostuvo el agua potable. Causa S-87-2026 del 2.º Tribunal Ambiental mantiene paralización hasta el 15 de enero de 2027.

Fuente: MinMinería · 2.º Tribunal Ambiental (S-87-2026) · SMA · U. de Chile.
Línea base: diseño 1.500 m³/h vs operada 2.200 m³/h · agua neutralizada pH 5,2.

Comparte este análisis y suscríbete a @tuprofeindustrial para más ingeniería aplicada.

#losbronces #impactoambiental #ingenieriaindustrial #mineria #tuprofeindustrial #shorts`,
          },
        ],
      },
      {
        id: "jue24-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Cálculo mental / PAES (retos y acertijos) — Porcentajes reversibles",
        detail: "Corto (35.8 s · 4 redes) · cuaderno_del_profe Verde · cuenta_atras 5s.",
        videoDownloadUrl: "/motor-assets/videos/JUE24-1300-CORTO-PORCENTAJE-REVERSIBLE.mp4?v=202612211320",
        videoLabel: "JUE24-1300-CORTO-PORCENTAJE-REVERSIBLE.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Jueves 24-12/1300_Corto_Porcentaje_Reversible/JUE24-1300-CORTO-PORCENTAJE-REVERSIBLE.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/JUE24-1300-CORTO-PORCENTAJE-REVERSIBLE.jpg?v=202612211320",
          downloadUrl: "/motor-assets/portadas/JUE24-1300-CORTO-PORCENTAJE-REVERSIBLE.jpg?v=202612211320",
          name: "Portada Porcentajes Reversibles",
        },
      },
      {
        id: "jue24-1800-video",
        time: "18:00",
        minutesFromMidnight: 18 * 60,
        category: "video",
        role: "matias",
        title: "Curiosidad (datos) — Hoja doblada 42 veces hasta la Luna",
        detail: "Corto (24.9 s · 4 redes) · cuaderno_del_profe Ámbar · exponencial 2^42.",
        videoDownloadUrl: "/motor-assets/videos/JUE24-1800-CORTO-HOJA-LUNA.mp4?v=202612211320",
        videoLabel: "JUE24-1800-CORTO-HOJA-LUNA.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Jueves 24-12/1800_Corto_Hoja_Luna/JUE24-1800-CORTO-HOJA-LUNA.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/JUE24-1800-CORTO-HOJA-LUNA.jpg?v=202612211320",
          downloadUrl: "/motor-assets/portadas/JUE24-1800-CORTO-HOJA-LUNA.jpg?v=202612211320",
          name: "Portada Hoja Luna",
        },
      },
    ],
    videos: [
      {
        id: "vid-jue31-lb-final",
        time: "12:00",
        title: "Dato 3D · Los Bronces: Impacto Ambiental (Versión Final)",
        duration: "89.1 s",
        mp4Url: "/motor-assets/videos/MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.mp4?v=202612311156",
        mp4Name: "MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.mp4",
        coverUrl: "/motor-assets/portadas/MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.jpg?v=202612311156",
        coverName: "MIE30-LOS-BRONCES-IMPACTO-AMBIENTAL.jpg",
      },
      {
        id: "vid-jue24-1300",
        time: "13:00",
        title: "PAES · Porcentajes reversibles",
        duration: "35.8 s",
        mp4Url: "/motor-assets/videos/JUE24-1300-CORTO-PORCENTAJE-REVERSIBLE.mp4?v=202612211320",
        mp4Name: "JUE24-1300-CORTO-PORCENTAJE-REVERSIBLE.mp4",
        coverUrl: "/motor-assets/portadas/JUE24-1300-CORTO-PORCENTAJE-REVERSIBLE.jpg?v=202612211320",
        coverName: "JUE24-1300-CORTO-PORCENTAJE-REVERSIBLE.jpg",
      },
      {
        id: "vid-jue24-1800",
        time: "18:00",
        title: "Datos · Hoja doblada 42 veces a la Luna",
        duration: "24.9 s",
        mp4Url: "/motor-assets/videos/JUE24-1800-CORTO-HOJA-LUNA.mp4?v=202612211320",
        mp4Name: "JUE24-1800-CORTO-HOJA-LUNA.mp4",
        coverUrl: "/motor-assets/portadas/JUE24-1800-CORTO-HOJA-LUNA.jpg?v=202612211320",
        coverName: "JUE24-1800-CORTO-HOJA-LUNA.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },
  vie04: {
    key: "vie04",
    shortLabel: "Vie",
    fullLabel: "Viernes 01 Ene (Año Nuevo)",
    isoDate: "2027-01-01",
    actions: [
      {
        id: "vie25-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Nivelación (mito_realidad) — Multiplicar por <1 achica / dividir por <1 agranda",
        detail: "Corto (33.2 s · 4 redes) · cuaderno_del_profe Morado · golpe_tachado.",
        videoDownloadUrl: "/motor-assets/videos/VIE25-1300-CORTO-MULTIPLICAR-MENOR-1.mp4?v=202612211320",
        videoLabel: "VIE25-1300-CORTO-MULTIPLICAR-MENOR-1.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Viernes 25-12/1300_Corto_Multiplicar_Menor_1/VIE25-1300-CORTO-MULTIPLICAR-MENOR-1.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/VIE25-1300-CORTO-MULTIPLICAR-MENOR-1.jpg?v=202612211320",
          downloadUrl: "/motor-assets/portadas/VIE25-1300-CORTO-MULTIPLICAR-MENOR-1.jpg?v=202612211320",
          name: "Portada Factor < 1",
        },
      },
      {
        id: "vie25-1800-video",
        time: "18:00",
        minutesFromMidnight: 18 * 60,
        category: "video",
        role: "matias",
        title: "Ingeniería (pov) — Tapas de alcantarilla redondas",
        detail: "Corto (29.2 s · 4 redes) · cuaderno_del_profe Cian · tapa_alcantarilla en vivo.",
        videoDownloadUrl: "/motor-assets/videos/VIE25-1800-CORTO-TAPA-ALCANTARILLA.mp4?v=202612211320",
        videoLabel: "VIE25-1800-CORTO-TAPA-ALCANTARILLA.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Viernes 25-12/1800_Corto_Tapa_Alcantarilla/VIE25-1800-CORTO-TAPA-ALCANTARILLA.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/VIE25-1800-CORTO-TAPA-ALCANTARILLA.jpg?v=202612211320",
          downloadUrl: "/motor-assets/portadas/VIE25-1800-CORTO-TAPA-ALCANTARILLA.jpg?v=202612211320",
          name: "Portada Tapa Alcantarilla",
        },
      },
      {
        id: "vie25-2100-navidad",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Navidad 🎄 3 deseos de ingeniería para tu Admisión 2027",
        detail: "Especial Navidad (48.0 s · 4 redes) · consola_noche Ámbar · Pareto 80/20 + Curva S + 1.01^365.",
        videoDownloadUrl: "/motor-assets/videos/NAVIDAD-2026-3-DESEOS.mp4?v=202612251700",
        videoLabel: "NAVIDAD-2026-3-DESEOS.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Navidad_2026/3 Deseos de Ingenieria para tu 2027.mp4",
        qcDefaultPending: false,
        assetPreview: {
          url: "/motor-assets/portadas/NAVIDAD-2026-3-DESEOS.jpg?v=202612251700",
          downloadUrl: "/motor-assets/portadas/NAVIDAD-2026-3-DESEOS.jpg?v=202612251700",
          name: "Portada Navidad 3 Deseos 2027",
        },
      },
    ],
    videos: [
      {
        id: "vid-vie25-1300",
        time: "13:00",
        title: "Nivelación · Multiplicar/dividir por <1",
        duration: "33.2 s",
        mp4Url: "/motor-assets/videos/VIE25-1300-CORTO-MULTIPLICAR-MENOR-1.mp4?v=202612211320",
        mp4Name: "VIE25-1300-CORTO-MULTIPLICAR-MENOR-1.mp4",
        coverUrl: "/motor-assets/portadas/VIE25-1300-CORTO-MULTIPLICAR-MENOR-1.jpg?v=202612211320",
        coverName: "VIE25-1300-CORTO-MULTIPLICAR-MENOR-1.jpg",
      },
      {
        id: "vid-vie25-1800",
        time: "18:00",
        title: "Ingeniería · Tapas de alcantarilla redondas",
        duration: "29.2 s",
        mp4Url: "/motor-assets/videos/VIE25-1800-CORTO-TAPA-ALCANTARILLA.mp4?v=202612211320",
        mp4Name: "VIE25-1800-CORTO-TAPA-ALCANTARILLA.mp4",
        coverUrl: "/motor-assets/portadas/VIE25-1800-CORTO-TAPA-ALCANTARILLA.jpg?v=202612211320",
        coverName: "VIE25-1800-CORTO-TAPA-ALCANTARILLA.jpg",
      },
      {
        id: "vid-vie25-2100",
        time: "21:00",
        title: "Navidad · 3 deseos de ingeniería para tu 2027",
        duration: "48.0 s",
        mp4Url: "/motor-assets/videos/NAVIDAD-2026-3-DESEOS.mp4?v=202612251700",
        mp4Name: "NAVIDAD-2026-3-DESEOS.mp4",
        coverUrl: "/motor-assets/portadas/NAVIDAD-2026-3-DESEOS.jpg?v=202612251700",
        coverName: "NAVIDAD-2026-3-DESEOS.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },
  sab05: {
    key: "sab05",
    shortLabel: "Sáb",
    fullLabel: "Sábado 02 Ene",
    isoDate: "2027-01-02",
    actions: [
      {
        id: "sab26-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Nivelación mechones (nadie_te_enseno) — Derivada como tasa instantánea",
        detail: "Corto (33.0 s · 4 redes) · cuaderno_del_profe Azul · velocimetro_derivada en vivo.",
        videoDownloadUrl: "/motor-assets/videos/SAB26-1300-CORTO-DERIVADA-INSTANTANEA.mp4?v=202612211320",
        videoLabel: "SAB26-1300-CORTO-DERIVADA-INSTANTANEA.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Sabado 26-12/1300_Corto_Derivada_Instantanea/SAB26-1300-CORTO-DERIVADA-INSTANTANEA.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/SAB26-1300-CORTO-DERIVADA-INSTANTANEA.jpg?v=202612211320",
          downloadUrl: "/motor-assets/portadas/SAB26-1300-CORTO-DERIVADA-INSTANTANEA.jpg?v=202612211320",
          name: "Portada Velocímetro Derivada",
        },
      },
      {
        id: "sab26-1800-video",
        time: "18:00",
        minutesFromMidnight: 18 * 60,
        category: "video",
        role: "matias",
        title: "PAES invierno (tres_errores) — −3² vs. (−3)²",
        detail: "Corto (38.7 s · 4 redes) · cuaderno_del_profe Rojo · golpe_tachado + -x².",
        videoDownloadUrl: "/motor-assets/videos/SAB26-1800-CORTO-SIGNO-POTENCIA.mp4?v=202612211320",
        videoLabel: "SAB26-1800-CORTO-SIGNO-POTENCIA.mp4",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Sabado 26-12/1800_Corto_Signo_Potencia/SAB26-1800-CORTO-SIGNO-POTENCIA.mp4",
        qcDefaultPending: true,
        assetPreview: {
          url: "/motor-assets/portadas/SAB26-1800-CORTO-SIGNO-POTENCIA.jpg?v=202612211320",
          downloadUrl: "/motor-assets/portadas/SAB26-1800-CORTO-SIGNO-POTENCIA.jpg?v=202612211320",
          name: "Portada -3² vs (-3)²",
        },
      },
    ],
    videos: [
      {
        id: "vid-sab26-1300",
        time: "13:00",
        title: "Cálculo 1 · Derivada como tasa instantánea",
        duration: "33.0 s",
        mp4Url: "/motor-assets/videos/SAB26-1300-CORTO-DERIVADA-INSTANTANEA.mp4?v=202612211320",
        mp4Name: "SAB26-1300-CORTO-DERIVADA-INSTANTANEA.mp4",
        coverUrl: "/motor-assets/portadas/SAB26-1300-CORTO-DERIVADA-INSTANTANEA.jpg?v=202612211320",
        coverName: "SAB26-1300-CORTO-DERIVADA-INSTANTANEA.jpg",
      },
      {
        id: "vid-sab26-1800",
        time: "18:00",
        title: "PAES · −3² vs. (−3)²",
        duration: "38.7 s",
        mp4Url: "/motor-assets/videos/SAB26-1800-CORTO-SIGNO-POTENCIA.mp4?v=202612211320",
        mp4Name: "SAB26-1800-CORTO-SIGNO-POTENCIA.mp4",
        coverUrl: "/motor-assets/portadas/SAB26-1800-CORTO-SIGNO-POTENCIA.jpg?v=202612211320",
        coverName: "SAB26-1800-CORTO-SIGNO-POTENCIA.jpg",
      },
    ],
    carousels: [],
    stories: [],
  },
  dom06: {
    key: "dom06",
    shortLabel: "Dom",
    fullLabel: "Domingo 03 Ene",
    isoDate: "2027-01-03",
    actions: [
      {
        id: "dom27-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Nivelación verano (pov) — Base algebraica vs. primer certamen de Cálculo 1",
        detail: "Apertura verano / PAES · Pilar pov (Cian).",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Domingo 27-12",
      },
      {
        id: "dom27-1800-video",
        time: "18:00",
        minutesFromMidnight: 18 * 60,
        category: "video",
        role: "matias",
        title: "Porcentajes (retos y acertijos) — Subir 20 % y bajar 20 % no vuelve al origen",
        detail: "Apertura verano / PAES · Pilar reto (Verde).",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Domingo 27-12",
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
