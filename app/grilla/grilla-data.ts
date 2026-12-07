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
    fullLabel: "Lunes 30 Nov",
    isoDate: "2026-11-30",
    actions: [
      {
        id: "lun-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Video Funciones #1: Las 2 Prohibiciones del Dominio Real",
        detail:
          "Dual · IG: consola_error (47.2s Escena Fija + Carrusel 8 láminas) | TikTok: pizarra_acrilica (31.1s Portada 0,5s).",
        videoDownloadUrl: "/motor-assets/videos/LUNES-1300-ig-dominio-real.mp4",
        videoLabel: "LUNES-1300-ig-dominio-real.mp4 (3.7 MB) + TikTok (2.5 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/LUNES-1300-ig-dominio-real.jpg",
          downloadUrl: "/motor-assets/portadas/LUNES-1300-ig-dominio-real.jpg",
          name: "Portada Lunes 13:00 IG",
        },
        dual: {
          ig: {
            theme: "consola_error · Rojo Alerta",
            durationTarget: "47.2 s · Escena fija + Resumen",
            visualFocus: "Marco TPI 7.6 fijo · Micro-pulso suave en componentes + Asíntota x ≠ 5",
            mp4Url: "/motor-assets/videos/LUNES-1300-ig-dominio-real.mp4",
            mp4Label: "LUNES-1300-ig-dominio-real.mp4 (3.7 MB)",
            coverUrl: "/motor-assets/portadas/LUNES-1300-ig-dominio-real.jpg",
            coverName: "Portada IG Dominio Real",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/LUNES/1300_ig_dominio_real/lunes-1300-ig-dominio-real.mp4",
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "31.1 s · Portada 0,5 s limpia",
            visualFocus: "Portada blanca minimalista sin cajas · 1 foco gigante f(x) = √(x−3)/(x−5)",
            mp4Url: "/motor-assets/videos/LUNES-1300-tiktok-dominio-real.mp4",
            mp4Label: "LUNES-1300-tiktok-dominio-real.mp4 (2.5 MB)",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/LUNES/1300_tiktok_dominio_real/lunes-1300-tiktok-dominio-real.mp4",
            coverUrl: "/motor-assets/portadas/LUNES-1300-tiktok-dominio-real.jpg",
            coverName: "Portada TikTok Dominio Real",
          },
        },
        copies: [
          {
            key: "lun1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `El error en el Paso 1 que te anula todo el ejercicio de Funciones ⚠️📐

Antes de graficar o derivar f(x) = √(x - 3) / (x - 5), el análisis preliminar exige revisar las 2 prohibiciones reales:

1️⃣ Raíz de índice par: lo de adentro jamás puede ser negativo.
   x - 3 ≥ 0  ➔  x ≥ 3  ➔  Intervalo [3, +∞[

2️⃣ Denominador: jamás puede valer cero.
   x - 5 ≠ 0  ➔  x ≠ 5  (agujero / asíntota en 5)

✅ Dominio exacto: Dom(f) = [3, +∞[ - {5} (o [3, 5[ ∪ ]5, +∞[).
Si olvidas excluir el 5, pierdes puntaje completo en el examen final.

✍️ RETO DE ANÁLISIS: ¿Cuál es el dominio de g(x) = √(x + 2) / (x - 4)? Te leo abajo 👇
📲 Envíale este Reel por DM a ese compañero que siempre olvida revisar el dominio (y guárdalo para tu certamen).
💬 Comenta «FORMULARIO» para enviarte el PDF de resumen al DM o «TUTORÍA» si buscas apoyo personalizado.

Creado con IA. #tuprofeindustrial #funciones #calculo #ingenieria #universidad`,
          },
          {
            key: "lun1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `Las 2 prohibiciones sagradas del Dominio en Funciones ⚠️ En f(x) = √(x - 3)/(x - 5): raíz ≥ 0 (x ≥ 3) y denominador ≠ 0 (x ≠ 5). ¿Cuál es el dominio de √(x + 2)/(x - 4)? 📲 Mándaselo a un compañero y comenta «FORMULARIO» o «TUTORÍA» 👇 Creado con IA. #tuprofeindustrial #funciones #calculo #ingenieria #matematicas`,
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
        title: "Difusión WhatsApp: Arranque Semana de Funciones",
        detail: "Compartir inicio de serie «Radiografía de una Función» y abrir cupos de diciembre.",
        copies: [
          {
            key: "lun1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Hola! 👋 Esta semana arrancamos serie nueva en @tuprofeindustrial dedicada 100% a *Funciones y Análisis Preliminar* (clave para exámenes finales de Cálculo/Álgebra y nivelación de Ingeniería). Hoy a las 13:00 vimos las 2 prohibiciones del Dominio Real. Si necesitas preparar un examen o asegurar el semestre con Tutorías personalizadas, escríbeme por acá y coordinamos horario 📐🚀`,
          },
        ],
      },
      {
        id: "lun-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Dato Nocturno: ¿Por qué dividir por cero rompe cualquier sistema?",
        detail:
          "Dual · IG: consola_noche Ámbar (56.9s Escena Fija) | TikTok: pizarra_acrilica (29.1s Portada limpia).",
        videoDownloadUrl: "/motor-assets/videos/LUNES-2100-ig-dividir-por-cero.mp4",
        videoLabel: "LUNES-2100-ig-dividir-por-cero.mp4 (4.4 MB) + TikTok (2.4 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/LUNES-2100-ig-dividir-por-cero.jpg",
          downloadUrl: "/motor-assets/portadas/LUNES-2100-ig-dividir-por-cero.jpg",
          name: "Portada Lunes 21:00 IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Blackprint Ámbar",
            durationTarget: "56.9 s · Escena fija + gráfica 1/x",
            visualFocus: "Terminal oscura · Contradicción 0·c = 1 + curva 1/x",
            mp4Url: "/motor-assets/videos/LUNES-2100-ig-dividir-por-cero.mp4",
            mp4Label: "LUNES-2100-ig-dividir-por-cero.mp4 (4.4 MB)",
            coverUrl: "/motor-assets/portadas/LUNES-2100-ig-dividir-por-cero.jpg",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/LUNES/2100_dato_nocturno/LUNES-2100-dato-nocturno.mp4",
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "29.1 s · Portada limpia + 1/0",
            visualFocus: "Pizarra blanca · ¿Por qué 1/0 no es infinito? + curva 1/x",
            mp4Url: "/motor-assets/videos/LUNES-2100-tiktok-dividir-por-cero.mp4",
            mp4Label: "LUNES-2100-tiktok-dividir-por-cero.mp4 (2.4 MB)",
            coverUrl: "/motor-assets/portadas/LUNES-2100-tiktok-dividir-por-cero.jpg",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/LUNES/2100_dato_nocturno/LUNES-2100-tiktok-dividir-por-cero.mp4",
          },
        },
        copies: [
          {
            key: "lun2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `¿Por qué dividir por cero no da «infinito», sino que rompe el sistema? ⚡🌌

Si 1/0 fuera un número c, entonces 0 · c tendría que dar 1. Imposible: cero por cualquier cosa es cero. Y 0/0 es peor: cualquier número cumple, así que no hay respuesta única.

En la curva y = 1/x se ve el corte: por la derecha sube a +∞ y por la izquierda cae a −∞. En x = 0 no hay valor que leer, y un controlador que divide por el sensor se cae justo ahí.

👉 ¿Y (−1)/0? ¿Se va a −∞ o tampoco existe? Te leo en comentarios.
📲 Mándaselo por DM a ese amigo que jura que 1/0 es infinito (y guárdalo para Cálculo).
💬 Comenta «TUTORÍA» y te escribo por DM para preparar tus finales, o «FORMULARIO» por el PDF gratis.

Creado con IA. #tuprofeindustrial #calculo #funciones #ingenieria #matematicas`,
          },
          {
            key: "lun2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `¿Por qué 1/0 no da infinito? 🌙 Si 1/0 fuera un número, cero por ese número daría 1. Imposible. ¿Y (−1)/0? 📲 Envíalo por DM a un compañero y comenta «TUTORÍA» o «FORMULARIO» 👇 Creado con IA. #tuprofeindustrial #calculo #ingenieria #matematicas`,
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
        id: "vid-lun-1300-ig",
        time: "13:00",
        title: "IG Consola: 2 Prohibiciones del Dominio Real",
        duration: "47.2s",
        mp4Url: "/motor-assets/videos/LUNES-1300-ig-dominio-real.mp4",
        mp4Name: "LUNES-1300-ig-dominio-real.mp4",
        coverUrl: "/motor-assets/portadas/LUNES-1300-ig-dominio-real.jpg",
        coverName: "LUNES-1300-ig-dominio-real.jpg",
      },
      {
        id: "vid-lun-1300-tt",
        time: "13:00",
        title: "TikTok Blanco: Trampa del Dominio Real",
        duration: "31.1s",
        mp4Url: "/motor-assets/videos/LUNES-1300-tiktok-dominio-real.mp4",
        mp4Name: "LUNES-1300-tiktok-dominio-real.mp4",
        coverUrl: "/motor-assets/portadas/LUNES-1300-tiktok-dominio-real.jpg",
        coverName: "LUNES-1300-tiktok-dominio-real.jpg",
      },
      {
        id: "vid-lun-2100-ig",
        time: "21:00",
        title: "IG Dato Nocturno: ¿Por qué 1/0 rompe todo?",
        duration: "56.9s",
        mp4Url: "/motor-assets/videos/LUNES-2100-ig-dividir-por-cero.mp4",
        mp4Name: "LUNES-2100-ig-dividir-por-cero.mp4",
        coverUrl: "/motor-assets/portadas/LUNES-2100-ig-dividir-por-cero.jpg",
        coverName: "LUNES-2100-ig-dividir-por-cero.jpg",
      },
      {
        id: "vid-lun-2100-tt",
        time: "21:00",
        title: "TikTok Blanco: ¿Por qué 1/0 no es infinito?",
        duration: "29.1s",
        mp4Url: "/motor-assets/videos/LUNES-2100-tiktok-dividir-por-cero.mp4",
        mp4Name: "LUNES-2100-tiktok-dividir-por-cero.mp4",
        coverUrl: "/motor-assets/portadas/LUNES-2100-tiktok-dividir-por-cero.jpg",
        coverName: "LUNES-2100-tiktok-dividir-por-cero.jpg",
      },
    ],
    carousels: [
      {
        id: "car-lun-1300",
        title: "Carrusel 8 Láminas: Dominio Real √(x-3)/(x-5)",
        subtitle: "Incluye Slide 7 Formulario de Bolsillo",
        folderPath: "/motor-assets/carruseles/lunes-1300-dominio-real",
        slides: SLIDE_NAMES_8,
      },
    ],
    stories: [
      {
        id: "st-lun-1300-1",
        title: "13:00 Encuesta Dominio Real",
        tag: "Encuesta 9:16",
        url: "/motor-assets/historias/lunes-1300-historia-01-encuesta.png",
        downloadName: "lunes-1300-historia-01-encuesta.png",
      },
      {
        id: "st-lun-1300-2",
        title: "13:00 Tutorías Exámenes",
        tag: "DM «TUTORÍA» 9:16",
        url: "/motor-assets/historias/lunes-1300-historia-02-clases.png",
        downloadName: "lunes-1300-historia-02-clases.png",
      },
      {
        id: "st-lun-2100-1",
        title: "21:00 Encuesta ¿1/0 es infinito?",
        tag: "Encuesta 9:16",
        url: "/motor-assets/historias/lunes-2100-historia-01-encuesta.png",
        downloadName: "lunes-2100-historia-01-encuesta.png",
      },
      {
        id: "st-lun-2100-2",
        title: "21:00 Dato Nocturno · Tutorías",
        tag: "DM «TUTORÍA» 9:16",
        url: "/motor-assets/historias/lunes-2100-historia-02-clases.png",
        downloadName: "lunes-2100-historia-02-clases.png",
      },
    ],
  },

  mar01: {
    key: "mar01",
    shortLabel: "Mar",
    fullLabel: "Martes 01 Dic",
    isoDate: "2026-12-01",
    actions: [
      {
        id: "mar-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Video Funciones #2: Cortes con los Ejes, Ceros y Signo de f(x)",
        detail:
          "Dual · IG: consola_pasos Cian (50s + Carrusel 8 láminas) | TikTok: pizarra_acrilica (25s Blanco).",
        videoLabel: "Pendiente de renderizar · Martes 13:00 (Dual IG + TikTok)",
        dual: {
          ig: {
            theme: "consola_pasos · Cian Ingeniería",
            durationTarget: "45–55 s · Cascada + Resumen",
            visualFocus: "Diagrama superior fijo acumulando raíces (−1, 0), (5, 0) y corte (0, −5)",
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "22–28 s · Atajo visual",
            visualFocus: "Parábola limpia sobre fondo blanco pintando zonas + y − en 3 golpes",
          },
        },
        copies: [
          {
            key: "mar1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `Radiografía en 45 segundos: Cortes con los ejes y signo de f(x) sin adivinar 🎯📊

En el análisis preliminar de f(x) = x² - 4x - 5:
1️⃣ Corte con eje Y (evalúa x = 0):
   f(0) = -5  ➔  Punto (0, -5).

2️⃣ Ceros o raíces (iguala f(x) = 0):
   (x - 5)(x + 1) = 0  ➔  x = -1 y x = 5.

3️⃣ Análisis de signo:
   • Positiva f(x) > 0 afuera de las raíces: ]-∞, -1[ ∪ ]5, +∞[
   • Negativa f(x) < 0 entre las raíces: ]-1, 5[

Con esos 3 datos ya tienes el esqueleto completo de la curva antes de tocar una sola derivada.

✍️ RETO: En f(x) = x² - 9, ¿en qué intervalo la función es negativa f(x) < 0? 👇
📲 Mándaselo por DM a tu compañero de Cálculo antes del certamen y guárdalo en tu carpeta de estudio.
💬 Comenta «FORMULARIO» para recibir el PDF gratuito por DM o «TUTORÍA» para preparar tus exámenes.

Creado con IA. #tuprofeindustrial #funciones #algebra #calculo #universidad`,
          },
          {
            key: "mar1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `Cortes con los ejes y signo de f(x) en 45 segundos ⚡ Raíces (f(x)=0), corte Y (x=0) y dónde es positiva o negativa sin adivinar. ¿Dónde es negativa x² - 9? 📲 Mándaselo a un compañero y comenta «FORMULARIO» o «TUTORÍA» 👇 Creado con IA. #tuprofeindustrial #funciones #algebra #calculo #ingenieria`,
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
        title: "Difusión WhatsApp: Capítulo 2 (Ceros y Tabla de Signos)",
        detail: "Enviar resumen práctico a contactos y recordar disponibilidad de diciembre.",
        copies: [
          {
            key: "mar1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Buen martes! 📐 Ya está arriba la Parte 2 de Análisis Preliminar de Funciones: cómo sacar cortes con los ejes, ceros y zonas positivas/negativas en menos de un minuto. Si tienes examen final esta o la próxima semana, escríbeme para agendar tu Tutoría personalizada 💬`,
          },
        ],
      },
      {
        id: "mar-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Dato Nocturno: El Punto de Equilibrio (Ceros de Utilidad en Ingeniería)",
        detail:
          "Dual · IG: consola_noche Ámbar (43.6s + Pulse Groove) | TikTok: pizarra_acrilica (36.8s + Scientific Thought).",
        videoDownloadUrl: "/motor-assets/videos/MARTES-2100-ig-punto-equilibrio.mp4?v=2",
        videoLabel: "MARTES-2100-ig-punto-equilibrio.mp4 (3.6 MB) + TikTok (3.0 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/MARTES-2100-ig-punto-equilibrio.jpg",
          downloadUrl: "/motor-assets/portadas/MARTES-2100-ig-punto-equilibrio.jpg",
          name: "Portada Martes 21:00 IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Blackprint Ámbar",
            durationTarget: "43.6 s · Barrido vivo de áreas + Outro 2 s",
            visualFocus: "Plano vivo: pinta pérdida en rojo [0,5], equilibrio en 5 y ganancia [5,10]",
            mp4Url: "/motor-assets/videos/MARTES-2100-ig-punto-equilibrio.mp4?v=2",
            mp4Label: "MARTES-2100-ig-punto-equilibrio.mp4 (3.6 MB)",
            coverUrl: "/motor-assets/portadas/MARTES-2100-ig-punto-equilibrio.jpg",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/MARTES/2100_dato_nocturno/MARTES-2100-ig-punto-equilibrio.mp4",
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "36.8 s · Barrido vivo de áreas + Outro 1 s",
            visualFocus: "Plano vivo: pinta pérdida en rojo [0,5], equilibrio en 5 y ganancia en azul [5,10]",
            mp4Url: "/motor-assets/videos/MARTES-2100-tiktok-punto-equilibrio.mp4?v=2",
            mp4Label: "MARTES-2100-tiktok-punto-equilibrio.mp4 (3.0 MB)",
            coverUrl: "/motor-assets/portadas/MARTES-2100-tiktok-punto-equilibrio.jpg",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/MARTES/2100_dato_nocturno/MARTES-2100-tiktok-punto-equilibrio.mp4",
          },
        },
        copies: [
          {
            key: "mar2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `¿Para qué sirve encontrar los ceros de una función en la vida real? 🏭📈

Como Ingeniero Industrial, cada vez que evalúas un negocio analizas la función de Utilidad U(q) = Ingresos(q) - Costos(q):
• Si U(q) < 0 (bajo el eje X): zona de pérdida operativa.
• Si U(q) = 0 (raíz o cero de la función): PUNTO DE EQUILIBRIO (Break-Even).
• Si U(q) > 0 (sobre el eje X): zona de rentabilidad real.

Analizar el signo de una función no es rellenar una tabla en la pizarra: es decidir si un proyecto vive o quiebra.

💬 ¿Conocías esta conexión directa entre Cálculo y gestión industrial?
📲 Envíale este Dato Nocturno por DM a un compañero de Ingeniería o negocios.
💬 Comenta «TUTORÍA» para coordinar tus clases de Matemática e Ingeniería por DM (o «FORMULARIO» por el PDF).

Creado con IA. #tuprofeindustrial #ingenieriaindustrial #funciones #calculo #negocios`,
          },
          {
            key: "mar2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `Para esto sirven las raíces y el signo de una función en Ingeniería Industrial 🏭📈 Cuando U(q) = 0 cruzas el Punto de Equilibrio y pasas de perder a ganar. 📲 Envíalo por DM a un compañero y comenta «TUTORÍA» o «FORMULARIO» 👇 Creado con IA. #tuprofeindustrial #ingenieriaindustrial #funciones #calculo #matematicas`,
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
        id: "vid-mar-2100-ig",
        time: "21:00",
        title: "IG Dato Nocturno: El Punto de Equilibrio",
        duration: "43.9s",
        mp4Url: "/motor-assets/videos/MARTES-2100-ig-punto-equilibrio.mp4",
        mp4Name: "MARTES-2100-ig-punto-equilibrio.mp4",
        coverUrl: "/motor-assets/portadas/MARTES-2100-ig-punto-equilibrio.jpg",
        coverName: "MARTES-2100-ig-punto-equilibrio.jpg",
      },
      {
        id: "vid-mar-2100-tt",
        time: "21:00",
        title: "TikTok Blanco: Punto de Equilibrio U(q) = 0",
        duration: "29.1s",
        mp4Url: "/motor-assets/videos/MARTES-2100-tiktok-punto-equilibrio.mp4",
        mp4Name: "MARTES-2100-tiktok-punto-equilibrio.mp4",
        coverUrl: "/motor-assets/portadas/MARTES-2100-tiktok-punto-equilibrio.jpg",
        coverName: "MARTES-2100-tiktok-punto-equilibrio.jpg",
      },
    ],
    carousels: [],
    stories: [
      {
        id: "st-mar-2100-1",
        title: "21:00 Encuesta ¿Qué es U(q) = 0?",
        tag: "Encuesta 9:16",
        url: "/motor-assets/historias/martes-2100-historia-01-encuesta.png",
        downloadName: "martes-2100-historia-01-encuesta.png",
      },
      {
        id: "st-mar-2100-2",
        title: "21:00 Dato Nocturno · Tutorías",
        tag: "DM «TUTORÍA» 9:16",
        url: "/motor-assets/historias/martes-2100-historia-02-clases.png",
        downloadName: "martes-2100-historia-02-clases.png",
      },
    ],
  },

  mie02: {
    key: "mie02",
    shortLabel: "Mié",
    fullLabel: "Miércoles 02 Dic",
    isoDate: "2026-12-02",
    actions: [
      {
        id: "mie-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Video Funciones #3: Mito del Recorrido (Imagen) y Proyección al Eje Y",
        detail:
          "Dual · IG: consola_mito (49.8s + Carrusel 9 láminas con Acertijo) | TikTok: pizarra_acrilica morado (34.4s ¿Sabías que...?).",
        videoDownloadUrl: "/motor-assets/videos/MIERCOLES-1300-ig-mito-recorrido.mp4?v=9",
        videoLabel: "MIERCOLES-1300-ig-mito-recorrido.mp4 (4.3 MB) + TikTok (3.0 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/MIERCOLES-1300-ig-mito-recorrido.jpg?v=2",
          downloadUrl: "/motor-assets/portadas/MIERCOLES-1300-ig-mito-recorrido.jpg?v=2",
          name: "Portada Miércoles 13:00 IG",
        },
        dual: {
          ig: {
            theme: "consola_mito · Morado Contraste",
            durationTarget: "49.8 s · Barrido completo Dom/Rec + Outro 2 s",
            visualFocus: "f(x) = (x − 2)² + 3 barriendo todo el dominio y proyectando [3, +∞[ en Y",
            mp4Url: "/motor-assets/videos/MIERCOLES-1300-ig-mito-recorrido.mp4?v=9",
            mp4Label: "MIERCOLES-1300-ig-mito-recorrido.mp4 (4.3 MB)",
            coverUrl: "/motor-assets/portadas/MIERCOLES-1300-ig-mito-recorrido.jpg?v=2",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/MIERCOLES/1300_mito_recorrido/MIERCOLES-1300-ig-mito-recorrido.mp4",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "pizarra_acrilica · Morado Alto Impacto",
            durationTarget: "34.4 s · ¿Sabías que...? + Barrido Dom/Rec + Outro 1 s",
            visualFocus: "Portada ¿SABÍAS QUE...? morada + barrido completo Dom/Rec en V(2; 3)",
            mp4Url: "/motor-assets/videos/MIERCOLES-1300-tiktok-recorrido.mp4?v=9",
            mp4Label: "MIERCOLES-1300-tiktok-recorrido.mp4 (3.0 MB)",
            coverUrl: "/motor-assets/portadas/MIERCOLES-1300-tiktok-recorrido.jpg?v=2",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/MIERCOLES/1300_mito_recorrido/MIERCOLES-1300-tiktok-recorrido.mp4",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "mie1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `MITO: «Si el dominio es todo ℝ, entonces el recorrido también es todo ℝ» ❌🟣

Mira qué pasa con f(x) = (x − 2)² + 3 aunque no tenga raíz ni fracción:
1️⃣ Todo cuadrado real cumple (x − 2)² ≥ 0.
2️⃣ Sumamos 3: (x − 2)² + 3 ≥ 3  ➔  y ≥ 3.
3️⃣ El vértice V(2; 3) proyecta su altura mínima al eje Y: de 3 al infinito.

✅ Recorrido exacto: Rec(f) = [3, +∞[.

🧠 ACERTIJO (Lámina 8 del carrusel): ¿Cuál es el recorrido exacto de g(x) = −(x − 1)² + 4? 👇
📲 Envíale este video por DM a tu grupo de estudio para que nadie caiga en este mito (y guárdalo para tu certamen).
💬 Comenta «FORMULARIO» y te mando el resumen en PDF al DM, o «TUTORÍA» para reforzar funciones paso a paso.

Creado con IA. #tuprofeindustrial #funciones #calculo #algebra #universidad`,
          },
          {
            key: "mie1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `¿Sabías que f(x) = (x − 2)² + 3 prohíbe infinitos números aunque no tenga raíz ni fracción? ❌ Rebota en V(2; 3): su recorrido parte en [3, +∞[. ¿Cuál es el recorrido de g(x) = −(x − 1)² + 4? 📲 Mándaselo a un compañero y comenta «FORMULARIO» o «TUTORÍA» 👇 Creado con IA. #tuprofeindustrial #funciones #calculo #algebra #ingenieria`,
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
        title: "Difusión WhatsApp: Capítulo 3 (Recorrido sin tantear)",
        detail: "Compartir método algebraico + visual del Recorrido.",
        copies: [
          {
            key: "mie1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Mitad de semana! 🚀 Hoy en la serie de Funciones resolvimos uno de los puntos donde más descuentan en certámenes: cómo demostrar el *Recorrido (Imagen)* sin tantear números. Si quieres asegurar tu nota final con Tutorías personalizadas, escríbeme y reservamos bloque 📐`,
          },
        ],
      },
      {
        id: "mie-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Dato Nocturno: ¿Por qué no toda función tiene marcha atrás? (Inyectividad)",
        detail:
          "Dual · IG: consola_noche Blackprint (44.5s + Analytical Mind) | TikTok: pizarra_acrilica (34.2s + Clockwork Teaser).",
        videoDownloadUrl: "/motor-assets/videos/MIERCOLES-2100-ig-inyectividad.mp4",
        videoLabel: "MIERCOLES-2100-ig-inyectividad.mp4 (4.0 MB) + TikTok (3.0 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/MIERCOLES-2100-ig-inyectividad.jpg",
          downloadUrl: "/motor-assets/portadas/MIERCOLES-2100-ig-inyectividad.jpg",
          name: "Portada Miércoles 21:00 IG",
        },
        dual: {
          ig: {
            theme: "consola_noche · Blackprint Ámbar",
            durationTarget: "44.5 s · Recta horizontal viva + Outro 2 s",
            visualFocus: "Recta horizontal cortando 2 veces en rojo y 1 vez en verde (x ≥ 0 + √x)",
            mp4Url: "/motor-assets/videos/MIERCOLES-2100-ig-inyectividad.mp4",
            mp4Label: "MIERCOLES-2100-ig-inyectividad.mp4 (4.0 MB)",
            coverUrl: "/motor-assets/portadas/MIERCOLES-2100-ig-inyectividad.jpg",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/MIERCOLES/2100_dato_nocturno/MIERCOLES-2100-ig-inyectividad.mp4",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "34.2 s · Por qué √9 = 3 + Outro 1 s",
            visualFocus: "Foco limpio √9 = 3 y prueba viva de la recta horizontal sobre fondo blanco",
            mp4Url: "/motor-assets/videos/MIERCOLES-2100-tiktok-inyectividad.mp4",
            mp4Label: "MIERCOLES-2100-tiktok-inyectividad.mp4 (3.0 MB)",
            coverUrl: "/motor-assets/portadas/MIERCOLES-2100-tiktok-inyectividad.jpg",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/MIERCOLES/2100_dato_nocturno/MIERCOLES-2100-tiktok-inyectividad.mp4",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "mie2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `¿Por qué tu calculadora solo te devuelve UN valor al invertir x² o sen(x)? ⚡🔍

Si sabes que y = x² vale 9, ¿de dónde vino? ¿De x = 3 o de x = -3?
Como dos entradas distintas producen la misma salida, la recta horizontal corta la curva dos veces: NO es inyectiva (unívoca) en todos los reales.

En ingeniería de control y sensores, un sistema ambiguo no se puede invertir sin antes RESTRINGIR SU DOMINIO a una sola rama monótona (por ejemplo, x ≥ 0).

💬 ¿Te habían explicado así por qué se restringe el dominio antes de calcular f⁻¹(x)?
📲 Compártelo por DM con ese compañero que sufre sacando funciones inversas.
💬 Comenta «TUTORÍA» y te contacto por DM para preparar Cálculo o Álgebra (o «FORMULARIO» por el PDF gratis).

Creado con IA. #tuprofeindustrial #funciones #ingenieria #calculo #matematicas`,
          },
          {
            key: "mie2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `¿Por qué una función pierde su marcha atrás si falla la prueba de la recta horizontal? ⚡ Así funciona la inyectividad y la restricción de dominio en ingeniería. 📲 Envíalo por DM a un compañero y comenta «TUTORÍA» o «FORMULARIO» 👇 Creado con IA. #tuprofeindustrial #funciones #ingenieria #calculo #matematicas`,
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
        title: "IG Consola Mito: El Mito del Recorrido",
        duration: "49.8s",
        mp4Url: "/motor-assets/videos/MIERCOLES-1300-ig-mito-recorrido.mp4?v=9",
        mp4Name: "MIERCOLES-1300-ig-mito-recorrido.mp4",
        coverUrl: "/motor-assets/portadas/MIERCOLES-1300-ig-mito-recorrido.jpg",
        coverName: "MIERCOLES-1300-ig-mito-recorrido.jpg",
      },
      {
        id: "vid-mie-1300-tt",
        time: "13:00",
        title: "TikTok Blanco: ¿Sabías que x² + 3 prohíbe infinitos números?",
        duration: "33.6s",
        mp4Url: "/motor-assets/videos/MIERCOLES-1300-tiktok-recorrido.mp4?v=9",
        mp4Name: "MIERCOLES-1300-tiktok-recorrido.mp4",
        coverUrl: "/motor-assets/portadas/MIERCOLES-1300-tiktok-recorrido.jpg",
        coverName: "MIERCOLES-1300-tiktok-recorrido.jpg",
      },
      {
        id: "vid-mie-2100-ig",
        time: "21:00",
        title: "IG Dato Nocturno: ¿Tiene Marcha Atrás? (Inyectividad)",
        duration: "44.5s",
        mp4Url: "/motor-assets/videos/MIERCOLES-2100-ig-inyectividad.mp4",
        mp4Name: "MIERCOLES-2100-ig-inyectividad.mp4",
        coverUrl: "/motor-assets/portadas/MIERCOLES-2100-ig-inyectividad.jpg",
        coverName: "MIERCOLES-2100-ig-inyectividad.jpg",
      },
      {
        id: "vid-mie-2100-tt",
        time: "21:00",
        title: "TikTok Blanco: ¿Sabías por qué √9 vale 3?",
        duration: "34.2s",
        mp4Url: "/motor-assets/videos/MIERCOLES-2100-tiktok-inyectividad.mp4",
        mp4Name: "MIERCOLES-2100-tiktok-inyectividad.mp4",
        coverUrl: "/motor-assets/portadas/MIERCOLES-2100-tiktok-inyectividad.jpg",
        coverName: "MIERCOLES-2100-tiktok-inyectividad.jpg",
      },
    ],
    carousels: [
      {
        id: "car-mie-1300",
        title: "Carrusel 9 Láminas: Mito del Recorrido + Acertijo",
        subtitle: "Incluye Slide 7 Formulario + Slide 8 Acertijo",
        folderPath: "/motor-assets/carruseles/miercoles-1300-mito-recorrido",
        slides: SLIDE_NAMES_9,
        sheetUrl: "/motor-assets/carruseles/miercoles-1300-mito-recorrido/carrusel_hoja_completa.jpg",
      },
    ],
    stories: [
      {
        id: "st-mie-1300-1",
        title: "13:00 Encuesta Mito del Recorrido",
        tag: "Encuesta 9:16",
        url: "/motor-assets/historias/miercoles-1300-historia-01-encuesta.png",
        downloadName: "miercoles-1300-historia-01-encuesta.png",
      },
      {
        id: "st-mie-1300-2",
        title: "13:00 Tutorías Exámenes",
        tag: "DM «TUTORÍA» 9:16",
        url: "/motor-assets/historias/miercoles-1300-historia-02-clases.png",
        downloadName: "miercoles-1300-historia-02-clases.png",
      },
      {
        id: "st-mie-2100-1",
        title: "21:00 Encuesta ¿Cuánto vale √9?",
        tag: "Encuesta 9:16",
        url: "/motor-assets/historias/miercoles-2100-historia-01-encuesta.png",
        downloadName: "miercoles-2100-historia-01-encuesta.png",
      },
      {
        id: "st-mie-2100-2",
        title: "21:00 Dato Nocturno · Tutorías",
        tag: "DM «TUTORÍA» 9:16",
        url: "/motor-assets/historias/miercoles-2100-historia-02-clases.png",
        downloadName: "miercoles-2100-historia-02-clases.png",
      },
    ],
  },

  jue03: {
    key: "jue03",
    shortLabel: "Jue",
    fullLabel: "Jueves 03 Dic",
    isoDate: "2026-12-03",
    actions: [
      {
        id: "jue-1300-video",
        time: "13:00",
        minutesFromMidnight: 13 * 60,
        category: "video",
        role: "matias",
        title: "Video Funciones #4: Simetría y Paridad f(-x) para ahorrar medio examen",
        detail:
          "Dual · IG: consola_pasos Cian (45.1s + Carrusel 9 láminas con Acertijo) | TikTok: pizarra_acrilica Cian (33.1s).",
        videoDownloadUrl: "/motor-assets/videos/JUEVES-1300-ig-paridad.mp4",
        videoLabel: "JUEVES-1300-ig-paridad.mp4 (4.1 MB) + TikTok (2.7 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/JUEVES-1300-ig-paridad.jpg",
          downloadUrl: "/motor-assets/portadas/JUEVES-1300-ig-paridad.jpg",
          name: "Portada Jueves 13:00 IG",
        },
        dual: {
          ig: {
            theme: "consola_pasos · Cian Ingeniería",
            durationTarget: "45.1 s · Paso a paso + Resumen + Outro 2 s",
            visualFocus: "Espejo eje Y en x⁴−4x² vs áreas opuestas que se anulan en x³−3x",
            mp4Url: "/motor-assets/videos/JUEVES-1300-ig-paridad.mp4",
            mp4Label: "JUEVES-1300-ig-paridad.mp4 (4.1 MB)",
            coverUrl: "/motor-assets/portadas/JUEVES-1300-ig-paridad.jpg",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/JUEVES/1300_paridad/JUEVES-1300-ig-paridad.mp4",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "pizarra_acrilica · Cian Alto Impacto",
            durationTarget: "33.1 s · Test f(−x) + Outro 1 s",
            visualFocus: "Portada curva W cian + comparación viva Par vs Impar (integral = 0)",
            mp4Url: "/motor-assets/videos/JUEVES-1300-tiktok-paridad.mp4",
            mp4Label: "JUEVES-1300-tiktok-paridad.mp4 (2.7 MB)",
            coverUrl: "/motor-assets/portadas/JUEVES-1300-tiktok-paridad.jpg",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/JUEVES/1300_paridad/JUEVES-1300-tiktok-paridad.mp4",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "jue1300-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `El atajo de Ingeniería que te ahorra la mitad del análisis de una función ⚡🪞

Antes de tabular o integrar en [-a, a], haz el test preliminar evaluando f(-x):

🔹 FUNCIÓN PAR: f(-x) = f(x)
   El eje Y actúa como espejo exacto (ej. f(x) = x⁴ - 4x²). Analizas x ≥ 0 y reflejas.

🔸 FUNCIÓN IMPAR: f(-x) = -f(x)
   Simetría de rotación de 180° respecto al origen (ej. f(x) = x³ - 3x). ¡Incluso su integral en [-a, a] da 0 al instante!

⚠️ Si no cumple ninguna (ej. x² + x), no es ni par ni impar.

✍️ RETO: ¿La función f(x) = x³ / (x² + 1) es Par, Impar o ninguna? Coméntalo 👇
📲 Compártelo por DM con ese compañero que hace integrales largas de más y guárdalo para tu examen.
💬 Comenta «FORMULARIO» para enviarte el PDF maestro al DM o «TUTORÍA» si quieres entrenar tus ramos.

Creado con IA. #tuprofeindustrial #funciones #calculo #ingenieria #universidad`,
          },
          {
            key: "jue1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `El test de 10 segundos f(-x) que te ahorra medio examen de Cálculo ⚡ Par = espejo en Y; Impar = giro en el origen. ¿Qué es f(x) = x³/(x² + 1)? 📲 Mándaselo a un compañero y comenta «FORMULARIO» o «TUTORÍA» 👇 Creado con IA. #tuprofeindustrial #funciones #calculo #ingenieria #universidad`,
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
        title: "Difusión WhatsApp: Capítulo 4 (Paridad + Formulario PDF)",
        detail: "Compartir atajo de paridad y enlace al Formulario Maestro de Ingeniería.",
        copies: [
          {
            key: "jue1330-wa",
            label: "💬 Mensaje Difusión WhatsApp",
            tone: "green",
            waShare: true,
            text: `¡Hola! 👋 En el video de las 13:00 vimos el test de *Paridad f(-x)* (función par vs impar) para ahorrar la mitad del tiempo al analizar gráficas e integrales. Si estás preparando finales de diciembre o nivelación Cálculo Cero, escríbeme para coordinar tus Tutorías personalizadas 📐`,
          },
        ],
      },
      {
        id: "jue-2100-video",
        time: "21:00",
        minutesFromMidnight: 21 * 60,
        category: "video",
        role: "matias",
        title: "Tiro Parabólico: ¿Por qué 45° no siempre le achunta al blanco? (35°)",
        detail:
          "Dual · IG: consola_pasos Cian (63.0s + Paso a paso ángulo θ) | TikTok: pizarra_acrilica Cian (54.3s · 24 ángulos).",
        videoDownloadUrl: "/motor-assets/videos/JUEVES-2100-ig-angulo.mp4?v=4",
        videoLabel: "JUEVES-2100-ig-angulo.mp4 (5.1 MB) + TikTok (4.4 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/JUEVES-2100-ig-angulo.jpg",
          downloadUrl: "/motor-assets/portadas/JUEVES-2100-ig-angulo.jpg",
          name: "Portada Jueves 21:00 IG",
        },
        dual: {
          ig: {
            theme: "consola_pasos · Cian Ingeniería",
            durationTarget: "63.0 s · Despeje arcsin + Outro 2 s",
            visualFocus: "Trayectoria a 24 m/s hacia blanco a 55 m (34,68° ≈ 35°)",
            mp4Url: "/motor-assets/videos/JUEVES-2100-ig-angulo.mp4?v=4",
            mp4Label: "JUEVES-2100-ig-angulo.mp4 (5.1 MB)",
            coverUrl: "/motor-assets/portadas/JUEVES-2100-ig-angulo.jpg",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/JUEVES/2100_angulo/JUEVES-2100-ig-angulo.mp4",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "pizarra_acrilica · Cian Alto Impacto",
            durationTarget: "54.3 s · Prueba de 24 ángulos + 35°",
            visualFocus: "45° pasa de largo; barrido vivo hasta acertar en 35°",
            mp4Url: "/motor-assets/videos/JUEVES-2100-tiktok-angulo.mp4",
            mp4Label: "JUEVES-2100-tiktok-angulo.mp4 (4.4 MB)",
            coverUrl: "/motor-assets/portadas/JUEVES-2100-tiktok-angulo.jpg",
            finderPath: "~/Documents/tuprofeindustrial/Publicar/JUEVES/2100_angulo/JUEVES-2100-tiktok-angulo.mp4",
            qcDefaultPending: true,
          },
        },
        copies: [
          {
            key: "jue2100-ig",
            label: "📸 Copy Instagram Reels",
            tone: "primary",
            text: `¿Por qué 45° llega más lejos, pero NO le achunta al blanco? 🎯🚀

Si lanzas a 24 m/s hacia un blanco a 55 m, despejar sin(2θ) = d·g / v₀² te da el ángulo exacto al primer intento: 34,68° (≈ 35°), sin probar 24 tiros a ciegas.

👉 Hay otro ángulo que llega exactamente al mismo punto: ¿cuál es? Te leo abajo.
📲 Envíale este tiro parabólico por DM a un compañero de Física o PAES y guárdalo para tu prueba.
💬 Comenta «TUTORÍA» para entrenar Física y Cálculo por DM (o «FORMULARIO» por el PDF gratis).

Creado con IA. #tuprofeindustrial #fisica #tiroparabolico #paes #ingenieria`,
          },
          {
            key: "jue2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `A 45° llegas más lejos, pero no le achuntas al blanco 🎯 Con 24 m/s y el blanco a 55 m, la pantalla prueba 24 ángulos y se queda con 35°. ¿Cuál es el otro ángulo que llega al mismo punto? 📲 Envíalo por DM a un compañero y comenta «TUTORÍA» o «FORMULARIO» 👇 Creado con IA. #tuprofeindustrial #fisica #tiroparabolico #paes`,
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
        title: "IG Consola Pasos: Simetría y Paridad f(−x)",
        duration: "45.1s",
        mp4Url: "/motor-assets/videos/JUEVES-1300-ig-paridad.mp4",
        mp4Name: "JUEVES-1300-ig-paridad.mp4",
        coverUrl: "/motor-assets/portadas/JUEVES-1300-ig-paridad.jpg",
        coverName: "JUEVES-1300-ig-paridad.jpg",
      },
      {
        id: "vid-jue-1300-tt",
        time: "13:00",
        title: "TikTok Cian: El Test f(−x) que ahorra medio examen",
        duration: "33.1s",
        mp4Url: "/motor-assets/videos/JUEVES-1300-tiktok-paridad.mp4",
        mp4Name: "JUEVES-1300-tiktok-paridad.mp4",
        coverUrl: "/motor-assets/portadas/JUEVES-1300-tiktok-paridad.jpg",
        coverName: "JUEVES-1300-tiktok-paridad.jpg",
      },
      {
        id: "vid-jue-2100-ig",
        time: "21:00",
        title: "IG Consola Pasos: Calcula el ángulo sin probar 24 tiros (35°)",
        duration: "63.0s",
        mp4Url: "/motor-assets/videos/JUEVES-2100-ig-angulo.mp4?v=4",
        mp4Name: "JUEVES-2100-ig-angulo.mp4",
        coverUrl: "/motor-assets/portadas/JUEVES-2100-ig-angulo.jpg",
        coverName: "JUEVES-2100-ig-angulo.jpg",
      },
      {
        id: "vid-jue-2100-tt",
        time: "21:00",
        title: "TikTok Cian: 45° no siempre le achunta (24 ángulos → 35°)",
        duration: "54.3s",
        mp4Url: "/motor-assets/videos/JUEVES-2100-tiktok-angulo.mp4",
        mp4Name: "JUEVES-2100-tiktok-angulo.mp4",
        coverUrl: "/motor-assets/portadas/JUEVES-2100-tiktok-angulo.jpg",
        coverName: "JUEVES-2100-tiktok-angulo.jpg",
      },
    ],
    carousels: [
      {
        id: "car-jue-1300",
        title: "Carrusel 9 Láminas: Simetría y Paridad f(−x) + Acertijo",
        subtitle: "Incluye Slide 7 Formulario + Slide 8 Acertijo",
        folderPath: "/motor-assets/carruseles/jueves-1300-paridad",
        slides: SLIDE_NAMES_9,
        sheetUrl: "/motor-assets/carruseles/jueves-1300-paridad/carrusel_hoja_completa.jpg",
      },
    ],
    stories: [
      {
        id: "st-jue-1300-1",
        title: "13:00 Encuesta Paridad f(−x)",
        tag: "Encuesta 9:16",
        url: "/motor-assets/historias/jueves-1300-historia-01-encuesta.png",
        downloadName: "jueves-1300-historia-01-encuesta.png",
      },
      {
        id: "st-jue-1300-2",
        title: "13:00 Tutorías Exámenes",
        tag: "DM «TUTORÍA» 9:16",
        url: "/motor-assets/historias/jueves-1300-historia-02-clases.png",
        downloadName: "jueves-1300-historia-02-clases.png",
      },
      {
        id: "st-jue-2100-1",
        title: "21:00 Encuesta Tiro Parabólico (35° vs 45°)",
        tag: "Encuesta 9:16",
        url: "/motor-assets/historias/jueves-2100-historia-01-encuesta.png",
        downloadName: "jueves-2100-historia-01-encuesta.png",
      },
      {
        id: "st-jue-2100-2",
        title: "21:00 Tiro Parabólico · Tutorías",
        tag: "DM «TUTORÍA» 9:16",
        url: "/motor-assets/historias/jueves-2100-historia-02-clases.png",
        downloadName: "jueves-2100-historia-02-clases.png",
      },
    ],
  },

  vie04: {
    key: "vie04",
    shortLabel: "Vie",
    fullLabel: "Viernes 04 Dic",
    isoDate: "2026-12-04",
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
        videoDownloadUrl: "/motor-assets/videos/VIE11-1300-IG-MONOTONIA.mp4",
        videoLabel: "VIE11-1300-IG-MONOTONIA.mp4 (4.3 MB) + TikTok (4.2 MB)",
        assetPreview: {
          url: "/motor-assets/portadas/VIE11-1300-IG-MONOTONIA.jpg",
          downloadUrl: "/motor-assets/portadas/VIE11-1300-IG-MONOTONIA.jpg",
          name: "Portada Monotonía IG",
        },
        dual: {
          ig: {
            theme: "consola_reto · Verde Esmeralda",
            durationTarget: "45–55 s · Tangente viva + Reto",
            visualFocus: "Recta tangente deslizándose en −x³ + 3x leyendo pendiente en vivo",
            mp4Url: "/motor-assets/videos/VIE11-1300-IG-MONOTONIA.mp4",
            mp4Label: "VIE11-1300-IG-MONOTONIA.mp4 (4.3 MB)",
            coverUrl: "/motor-assets/portadas/VIE11-1300-IG-MONOTONIA.jpg",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "cuaderno_del_profe · Blanco Cuadriculado",
            durationTarget: "22–28 s · Reto rápido",
            visualFocus: "Hoja cuadriculada · Curva grande con signo de interrogación en extremos",
            mp4Url: "/motor-assets/videos/VIE11-1300-TIKTOK-MONOTONIA.mp4",
            mp4Label: "VIE11-1300-TIKTOK-MONOTONIA.mp4 (4.2 MB)",
            coverUrl: "/motor-assets/portadas/VIE11-1300-TIKTOK-MONOTONIA.jpg",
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

Creado con IA. #tuprofeindustrial #calculo #funciones #derivadas #universidad`,
          },
          {
            key: "vie1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `No confundas f(x) > 0 con «f(x) crece» ⚠️📈 Mira cómo la tangente revela dónde crece, decrece y alcanza su máximo -x³ + 3x. ¿Desde qué x crece x² - 6x + 8? 📲 Mándaselo a un compañero y comenta «FORMULARIO» o «TUTORÍA» 👇 Creado con IA. #tuprofeindustrial #calculo #funciones #ingenieria #universidad`,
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
            mp4Url: "/motor-assets/videos/VIE11-2100-TIKTOK-CURVA-S.mp4",
            mp4Label: "VIE11-2100-TIKTOK-CURVA-S.mp4 (2.6 MB)",
            coverUrl: "/motor-assets/portadas/VIE11-2100-TIKTOK-CURVA-S.jpg",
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

Creado con IA. #tuprofeindustrial #ingenieria #calculo #funciones #modelosmatematicos`,
          },
          {
            key: "vie2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `Nada crece al infinito en el mundo real ⚡📈 Así funciona la Curva en S (función logística), su punto de inflexión y su techo horizontal en ingeniería. 📲 Envíalo por DM a un compañero y comenta «TUTORÍA» o «FORMULARIO» 👇 Creado con IA. #tuprofeindustrial #ingenieria #calculo #funciones #ciencia`,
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
    fullLabel: "Sábado 05 Dic",
    isoDate: "2026-12-05",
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
        videoDownloadUrl: "/motor-assets/videos/SAB12-1300-IG-LOGARITMO.mp4",
        videoLabel: "SAB12-1300-IG-LOGARITMO.mp4 (3.6 MB) + TikTok (4.4 MB)",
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
            mp4Url: "/motor-assets/videos/SAB12-1300-IG-LOGARITMO.mp4",
            mp4Label: "SAB12-1300-IG-LOGARITMO.mp4 (3.6 MB)",
            coverUrl: "/motor-assets/portadas/SAB12-1300-IG-LOGARITMO.jpg",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "cuaderno_del_profe · Blanco Cuadriculado",
            durationTarget: "20–26 s · Cazabobos ≥ vs >",
            visualFocus: "Foco gigante ln(x−2) tachando el ≥ 0 en rojo a los 0,5 segundos",
            mp4Url: "/motor-assets/videos/SAB12-1300-TIKTOK-LOGARITMO.mp4",
            mp4Label: "SAB12-1300-TIKTOK-LOGARITMO.mp4 (4.4 MB)",
            coverUrl: "/motor-assets/portadas/SAB12-1300-TIKTOK-LOGARITMO.jpg",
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

Creado con IA. #tuprofeindustrial #logaritmos #funciones #calculo #universidad`,
          },
          {
            key: "sab1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `¡No pongas ≥ 0 dentro de un logaritmo! 🚨 En ln(x - 2) el argumento es estrictamente > 0 ➔ ]2, +∞[ con asíntota en x = 2. ¿Cuál es el dominio de ln(6 - 2x)? 📲 Mándaselo a un compañero y comenta «FORMULARIO» o «TUTORÍA» 👇 Creado con IA. #tuprofeindustrial #funciones #logaritmos #calculo #universidad`,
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
            mp4Url: "/motor-assets/videos/SAB12-2100-TIKTOK-RICHTER.mp4",
            mp4Label: "SAB12-2100-TIKTOK-RICHTER.mp4 (3.3 MB)",
            coverUrl: "/motor-assets/portadas/SAB12-2100-TIKTOK-RICHTER.jpg",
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

Creado con IA. #tuprofeindustrial #ingenieria #logaritmos #fisica #chile`,
          },
          {
            key: "sab2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `Por qué pasar de un sismo 7 a un 8 libera casi 32 veces más energía 🌍⚡ Así comprime la realidad una función logarítmica en ingeniería. 📲 Envíalo por DM a un compañero y comenta «TUTORÍA» o «FORMULARIO» 👇 Creado con IA. #tuprofeindustrial #ingenieria #logaritmos #fisica #chile`,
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
    fullLabel: "Domingo 06 Dic",
    isoDate: "2026-12-06",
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
        videoDownloadUrl: "/motor-assets/videos/DOM13-1300-IG-CHECKLIST.mp4",
        videoLabel: "DOM13-1300-IG-CHECKLIST.mp4 (4.6 MB) + TikTok (2.6 MB)",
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
            mp4Url: "/motor-assets/videos/DOM13-1300-IG-CHECKLIST.mp4",
            mp4Label: "DOM13-1300-IG-CHECKLIST.mp4 (4.6 MB)",
            coverUrl: "/motor-assets/portadas/DOM13-1300-IG-CHECKLIST.jpg",
            qcDefaultPending: true,
          },
          tiktok: {
            theme: "pizarra_acrilica · Blanco Limpio",
            durationTarget: "24–28 s · Checklist exprés",
            visualFocus: "Pizarra blanca numerada 1 al 5 sobre gráfica viva lista para guardar",
            mp4Url: "/motor-assets/videos/DOM13-1300-TIKTOK-CHECKLIST.mp4",
            mp4Label: "DOM13-1300-TIKTOK-CHECKLIST.mp4 (2.6 MB)",
            coverUrl: "/motor-assets/portadas/DOM13-1300-TIKTOK-CHECKLIST.jpg",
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

Creado con IA. #tuprofeindustrial #funciones #calculo #ingenieria #examenesfinales`,
          },
          {
            key: "dom1300-tk",
            label: "📱 Copy Corto TikTok",
            text: `El Checklist de 5 pasos para analizar CUALQUIER función antes de derivar 🏆📐 1) Dominio 2) Cortes 3) Paridad 4) Asíntotas 5) Monotonía y Recorrido. ¡Guárdalo! 📲 Mándaselo a un compañero y comenta «FORMULARIO» o «TUTORÍA» 👇 Creado con IA. #tuprofeindustrial #funciones #calculo #ingenieria #universidad`,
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
            mp4Url: "/motor-assets/videos/DOM13-2100-TIKTOK-RENDIMIENTOS.mp4",
            mp4Label: "DOM13-2100-TIKTOK-RENDIMIENTOS.mp4 (2.5 MB)",
            coverUrl: "/motor-assets/portadas/DOM13-2100-TIKTOK-RENDIMIENTOS.jpg",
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

Creado con IA. #tuprofeindustrial #ingenieria #estudio #universidad #calculo`,
          },
          {
            key: "dom2100-tk",
            label: "📱 Copy Corto TikTok",
            text: `Por qué trasnochar antes de un examen hunde tu rendimiento según el Cálculo 🧠📉 Mira cómo cae la pendiente en la curva de rendimientos decrecientes. 📲 Envíalo por DM a un compañero y comenta «TUTORÍA» o «FORMULARIO» 👇 Creado con IA. #tuprofeindustrial #ingenieria #universidad #calculo #estudio`,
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

export const BACKUP_VIDEOS: BackupVideoItem[] = [
  {
    id: "backup-hooke-ig",
    title: "Física · 3 Errores con la Ley de Hooke (IG)",
    duration: "83.6 s",
    theme: "consola_error",
    status: "Inédito · Listo para publicar (IG)",
    statusTone: "inedito",
    note: "Unidades en metros, extensión vs largo total y límite elástico (modelo elastoplástico).",
    mp4Url: "/motor-assets/videos/COMODIN-ig-hooke.mp4?v=2",
    mp4Name: "COMODIN-ig-hooke.mp4",
    coverUrl: "/motor-assets/portadas/COMODIN-ig-hooke.jpg",
    coverName: "COMODIN-ig-hooke.jpg",
    finderPath: "~/Documents/tuprofeindustrial/Publicar/COMODINES/resorte-ig-ley-hooke.mp4",
    sizeMb: 6.2,
    qcDefaultPending: true,
    copyText: `Estos 3 errores arruinan una cuenta correcta con la Ley de Hooke (F = k·x) ⚠️🧲

1️⃣ Meter centímetros en lugar de metros.
2️⃣ Usar el largo total en vez de la extensión Δx = 0,25 − 0,20 = 0,05 m.
3️⃣ Ignorar el límite elástico (deformación permanente).

👉 Dentro del límite: ¿qué fuerza corresponde a 8 cm de extensión con k = 200 N/m?
📲 Mándaselo por DM a tu compañero de Física y guárdalo.
💬 Comenta «FORMULARIO» por el PDF gratuito al DM o «TUTORÍA» si quieres preparar tus pruebas.

Creado con IA. #tuprofeindustrial #fisica #leydehooke #ingenieria #chile`,
  },
  {
    id: "backup-hooke-tt",
    title: "Física · El Resorte de la Ley de Hooke (TikTok)",
    duration: "78.0 s",
    theme: "pizarra_acrilica",
    status: "Inédito · Listo para publicar (TikTok)",
    statusTone: "inedito",
    note: "Pizarra acrílica blanca con resorte vivo y comparación antes/después del límite elástico.",
    mp4Url: "/motor-assets/videos/COMODIN-tiktok-hooke.mp4?v=3",
    mp4Name: "COMODIN-tiktok-hooke.mp4",
    coverUrl: "/motor-assets/portadas/COMODIN-tiktok-hooke.jpg",
    coverName: "COMODIN-tiktok-hooke.jpg",
    finderPath: "~/Documents/tuprofeindustrial/Publicar/COMODINES/resorte-tiktok-ley-hooke.mp4",
    sizeMb: 6.3,
    qcDefaultPending: true,
    copyText: `Si sueltas el resorte, ¿siempre vuelve igual? ⚠️🧲 Con límite elástico de 10 cm, pasar a 15 cm deja deformación permanente (F = 0 N no siempre significa x = 0 cm). 🔥 Reto al final: si llegamos a 12 cm y descargamos, ¿cuánto queda? Comenta tu respuesta 👇 Creado con IA. #tuprofeindustrial #fisica #leydehooke #paes #ingenieria`,
  },
  {
    id: "backup-nocturno-01",
    title: "Dato Nocturno: ¿Por qué a⁰ = 1 y no da cero?",
    duration: "55.5 s",
    theme: "consola_noche",
    status: "Inédito · Falta IG y TikTok",
    statusTone: "inedito",
    note: "v2 con Paso 4 vivo en el plano (0, 1) + Pulse Groove + Outro 2 s.",
    mp4Url: "/motor-assets/videos/NOCTURNO-01-elevado-a-cero.mp4?v=2",
    mp4Name: "NOCTURNO-01-elevado-a-cero.mp4",
    coverUrl: "/motor-assets/portadas/NOCTURNO-01-elevado-a-cero.jpg?v=2",
    coverName: "NOCTURNO-01-elevado-a-cero.jpg",
    finderPath: "~/Documents/tuprofeindustrial/Publicar/COMODINES/nocturno-01-por-que-elevado-a-cero-da-uno.mp4",
    copyText: `¿Por qué cualquier número elevado a cero da 1 y no cero? 🌙⚡

En el Dato Nocturno de hoy: demostración paso a paso con la escalera descendente de potencias y la curva exponencial y = 2ˣ.

👉 Ahora tú: ¿Cuánto da (-3)⁰ y cuánto da -3⁰? Te leo en comentarios.
📲 Envíale esta demostración por DM a un compañero y guárdala.
💬 Comenta «TUTORÍA» para preparar certámenes o nivelación (o «FORMULARIO» por el PDF al DM).

Creado con IA. #tuprofeindustrial #datosnocturnos #ingenieria #calculo #chile`,
  },
  {
    id: "backup-nocturno-02",
    title: "Dato Nocturno: ¿Por qué 2⁻³ = 1/8? (Exp. Negativos)",
    duration: "59.0 s",
    theme: "consola_noche",
    status: "Ya en IG · Falta TikTok",
    statusTone: "parcial",
    note: "v2 con Paso 4 animado (área positiva x < 0), portada limpia sin 2☐³ + Analytical Mind + Outro 2 s.",
    mp4Url: "/motor-assets/videos/NOCTURNO-02-exponente-negativo.mp4?v=2",
    mp4Name: "NOCTURNO-02-exponente-negativo.mp4",
    coverUrl: "/motor-assets/portadas/NOCTURNO-02-exponente-negativo.jpg?v=2",
    coverName: "NOCTURNO-02-exponente-negativo.jpg",
    finderPath: "~/Documents/tuprofeindustrial/Publicar/COMODINES/nocturno-02-por-que-exponente-negativo-invierte.mp4",
    copyText: `¿Por qué un exponente negativo NO da un número negativo? 🌙⚡

2⁻³ no es -8: dividir entre la base invierte la operación y da 1/8.

👉 ¿Cuánto es (-2)⁻³ y cuánto es -(2)⁻³? Te leo en comentarios.
📲 Mándaselo por DM a ese compañero que aún duda con los exponentes negativos.
💬 Comenta «TUTORÍA» y te escribo al DM para reforzar tus ramos (o «FORMULARIO» por el PDF gratis).

Creado con IA. #tuprofeindustrial #datosnocturnos #matematica #calculo #ingenieria`,
  },

  /* ── PAREJAS 3 A 6 · renders 03-12 dic (calendario en lib/grilla-parejas.ts) ── */
  {
    id: "backup-pareja3-ig",
    title: "Caen igual: 5 kg y 2 kg",
    duration: "53.7 s",
    theme: "consola_mito",
    status: "Inédito · Listo para publicar (IG)",
    statusTone: "inedito",
    note: "Pareja 3 · molde mito_realidad · Consola mito: 5 kg y 2 kg soltados desde 20 m llegan en 2,02 s. Copy armado con el gancho y el cierre del guion (esta pareja no tiene publicacion.json).",
    mp4Url: "/motor-assets/videos/PAREJA3-IG-MITO-CAIDA.mp4?v=3",
    mp4Name: "PAREJA3-IG-MITO-CAIDA.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA3-IG-MITO-CAIDA.jpg",
    coverName: "PAREJA3-IG-MITO-CAIDA.jpg",
    finderPath: "~/Downloads/tuprofeindustrial-videos/salida/pareja3-ig-mito-caida/pareja3-ig-mito-caida.mp4",
    copyText: `¿Mito o verdad? Si pesa más, cae más rápido y llega antes. Los soltamos desde veinte metros, al mismo tiempo y sin empujar: en el vacío caen en 2,02 s los dos. El peso cambia la fuerza, no la caída.

👉 Guarda este video para tu examen.

Creado con IA. #tuprofeindustrial #fisica #ingenieria #chile`,
    sizeMb: 3.9,
    qcDefaultPending: true,
  },
  {
    id: "backup-pareja3-tt",
    title: "5 kg y 2 kg caen igual",
    duration: "21.4 s",
    theme: "pizarra_cuadriculada",
    status: "Inédito · Listo para publicar (TikTok)",
    statusTone: "inedito",
    note: "Pareja 3 · carrera A/B en pizarra cuadriculada: 21 s, cierra solo con la misma idea del reel. Copy del guion (sin publicacion.json).",
    mp4Url: "/motor-assets/videos/PAREJA3-TIKTOK-CARRERA-AB.mp4?v=3",
    mp4Name: "PAREJA3-TIKTOK-CARRERA-AB.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA3-TIKTOK-CARRERA-AB.jpg",
    coverName: "PAREJA3-TIKTOK-CARRERA-AB.jpg",
    finderPath: "~/Downloads/tuprofeindustrial-videos/salida/pareja3-tiktok-carrera-ab/pareja3-tiktok-carrera-ab.mp4",
    copyText: `¿Llega antes el de cinco kilos? Los soltamos desde veinte metros, a la vez. Casi todos apuestan por el pesado: los dos, en 2,02 segundos.

👉 Guarda este video para tu prueba.

Creado con IA. #tuprofeindustrial #fisica #ingenieria #chile`,
    sizeMb: 2.1,
    qcDefaultPending: true,
  },
  {
    id: "backup-pareja4-ig",
    title: "El cateto que falta: aquí se resta",
    duration: "37.9 s",
    theme: "consola_reto",
    status: "Inédito · Listo para publicar (IG)",
    statusTone: "inedito",
    note: "Pareja 4 · molde reto · Consola verde: hipotenusa 13 cm y cateto 5 cm → raíz de 144 = 12 cm. Copy del guion (sin publicacion.json).",
    mp4Url: "/motor-assets/videos/PAREJA4-INSTAGRAM-CATETO.mp4?v=2",
    mp4Name: "PAREJA4-INSTAGRAM-CATETO.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA4-INSTAGRAM-CATETO.jpg",
    coverName: "PAREJA4-INSTAGRAM-CATETO.jpg",
    finderPath: "~/Downloads/tuprofeindustrial-videos/salida/pareja4-instagram-cateto/pareja4-instagram-cateto.mp4",
    copyText: `¿Puedes resolverlo mentalmente en 5 segundos?
El 80 % suma los dos lados cuando ya tiene la hipotenusa (13 cm y 5 cm) y cae en la trampa.

🔥 Tu reto al final: si los catetos miden 6 cm y 8 cm, ¿cuánto mide la hipotenusa? Comenta tu resultado sin mirar.

👉 Guárdalo para tu próxima prueba.

Creado con IA. #tuprofeindustrial #matematicas #paes #pitagoras`,
    sizeMb: 3.0,
    qcDefaultPending: true,
  },
  {
    id: "backup-pareja4-tt",
    title: "Reto de cinco segundos: el cateto",
    duration: "62.9 s",
    theme: "pizarra_acrilica",
    status: "Inédito · Listo para publicar (TikTok)",
    statusTone: "inedito",
    note: "Pareja 4 · reto de 62.9 s (ritmo pausado) en pizarra acrílica: ejemplo 3-4-5 y reto 5-12-13. Copy del guion (sin publicacion.json).",
    mp4Url: "/motor-assets/videos/PAREJA4-TIKTOK-CATETO.mp4?v=2",
    mp4Name: "PAREJA4-TIKTOK-CATETO.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA4-TIKTOK-CATETO.jpg",
    coverName: "PAREJA4-TIKTOK-CATETO.jpg",
    finderPath: "~/Downloads/tuprofeindustrial-videos/salida/pareja4-tiktok-cateto/pareja4-tiktok-cateto.mp4",
    copyText: `¿El 80 % falla aquí: sumas o restas cuando ya tienes la hipotenusa?
Primero un ejemplo paso a paso (5 cm y 3 cm) y luego tu reto de 5 segundos (13 cm y 5 cm).

🔥 Comenta si sacaste el cateto antes que terminara la cuenta regresiva.

👉 Guárdalo para practicar.

Creado con IA. #tuprofeindustrial #matematicas #paes #pitagoras`,
    sizeMb: 3.8,
    qcDefaultPending: true,
  },
  {
    id: "backup-pareja6-ig",
    title: "NADIE TE ENSEÑÓ: el % se puede invertir",
    duration: "40.0 s",
    theme: "pizarra_acrilica",
    status: "Inédito · Listo para publicar (IG)",
    statusTone: "inedito",
    note: "Pareja 6 · molde nadie_te_enseno · Pizarra acrílica: 16% de 50 = 50% de 16 = 8 · Kit del motor (publicacion.json).",
    mp4Url: "/motor-assets/videos/PAREJA6-IG-NADIE-TE-ENSENO.mp4",
    mp4Name: "PAREJA6-IG-NADIE-TE-ENSENO.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA6-IG-NADIE-TE-ENSENO.jpg",
    coverName: "PAREJA6-IG-NADIE-TE-ENSENO.jpg",
    finderPath: "~/Downloads/tuprofeindustrial-videos/salida/pareja6-ig-nadie-te-enseno/pareja6-ig-nadie-te-enseno.mp4",
    copyText: `El 16% de 50 se calcula en tres segundos si le das la vuelta: a% de b es lo mismo que b% de a, así que basta con la mitad de 16. El atajo que no enseñan en la sala y que en la PAES ahorra un cálculo por alternativa.

✍️ Ahora tú: ¿Cuánto es el 18% de 50, mentalmente?

¿Con qué porcentaje te conviene invertir la cuenta? 👇

Creado con IA. #tuprofeindustrial #nadieteenseno #matematicas #paes #calculomental`,
    sizeMb: 3.5,
    qcDefaultPending: true,
  },
  {
    id: "backup-pareja6-tt",
    title: "32 POR 11 SIN LÁPIZ",
    duration: "58.1 s",
    theme: "pizarra_cuadriculada",
    status: "Inédito · Listo para publicar (TikTok)",
    statusTone: "inedito",
    note: "Pareja 6 · pizarra cuadriculada con zoom: separa, suma y mete al medio (352) · Kit del motor (publicacion.json).",
    mp4Url: "/motor-assets/videos/PAREJA6-TIKTOK-ZOOM.mp4",
    mp4Name: "PAREJA6-TIKTOK-ZOOM.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA6-TIKTOK-ZOOM.jpg",
    coverName: "PAREJA6-TIKTOK-ZOOM.jpg",
    finderPath: "~/Downloads/tuprofeindustrial-videos/salida/pareja6-tiktok-zoom/pareja6-tiktok-zoom.mp4",
    copyText: `32 × 11 sin lápiz: separa, suma y mete al medio ⚡ ¿Con qué número lo probaste primero? 👇

Creado con IA. #tuprofeindustrial #atajos #matematicas #paes #calculomental`,
    sizeMb: 4.9,
    qcDefaultPending: true,
  },

  /* ── PAREJA 5R · reemplazo de 1/0 (09 dic) · renders del 05 dic ── */
  {
    id: "backup-pareja5r-ig",
    title: "Continuidad: ¿cuándo se rompe una función?",
    duration: "44.3 s",
    theme: "consola_pasos",
    status: "Inédito · Listo para publicar (IG)",
    statusTone: "inedito",
    note: "Pareja 5R · render de continuidad en consola paso a paso (1080×1920, 44,3 s). Auditado visualmente y listo para publicar.",
    mp4Url: "/motor-assets/videos/PAREJA5R-IG-CONTINUIDAD.mp4",
    mp4Name: "PAREJA5R-IG-CONTINUIDAD.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA5R-IG-CONTINUIDAD.jpg",
    coverName: "PAREJA5R-IG-CONTINUIDAD.jpg",
    finderPath: "~/Downloads/tuprofeindustrial-videos/salida/pareja5r-ig-continuidad/pareja5r-ig-continuidad/pareja5r-ig-continuidad.mp4",
    copyText: `Cómo saber si una función es continua en un punto: valor, límite y límites laterales que coinciden. Con f(x) = (x² − 4)/(x − 2), el límite en x = 2 vale 4 pero f(2) no existe: es una discontinuidad evitable. Contenido creado con IA y voz sintética.

✍️ Ahora tú: ¿Y en f(x) = 1/(x − 1), qué pasa en x = 1?

¿Lo resolviste igual? 👇

#tuprofeindustrial #continuidad #limites #calculo #ingenieria`,
    sizeMb: 4.0,
    qcDefaultPending: true,
  },
  {
    id: "backup-pareja5r-tt",
    title: "El hueco que rompe la gráfica",
    duration: "21.1 s",
    theme: "consola_pasos",
    status: "Inédito · Listo para publicar (TikTok)",
    statusTone: "inedito",
    note: "Pareja 5R · corte TikTok sin mención cruzada (Lección 70). Auditado y listo para publicar.",
    mp4Url: "/motor-assets/videos/PAREJA5R-TIKTOK-CONTINUIDAD.mp4?v=2",
    mp4Name: "PAREJA5R-TIKTOK-CONTINUIDAD.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA5R-TIKTOK-CONTINUIDAD.jpg",
    coverName: "PAREJA5R-TIKTOK-CONTINUIDAD.jpg",
    finderPath: "~/Downloads/tuprofeindustrial-videos/salida/pareja5r-tiktok-continuidad/pareja5r-tiktok-continuidad/pareja5r-tiktok-continuidad.mp4",
    copyText: `El hueco que rompe la gráfica: continuidad en un punto ¿Y si definimos f(2) = 4? Cuéntame en comentarios 👇

Creado con IA.

#tuprofeindustrial #continuidad #limites #calculo`,
    sizeMb: 1.9,
    qcDefaultPending: true,
  },

  /* ── PAREJAS 7 Y 8 · institucionales (12 y 13 dic) ── */
  {
    id: "backup-pareja7-ig",
    title: "MITO: ¿toda función es par o impar?",
    duration: "45.0 s",
    theme: "consola_mito",
    status: "Inédito · Listo para publicar (IG)",
    statusTone: "inedito",
    note: "Pareja 7 · render institucional inst-04 (1080×1920, 45 s). Auditado y con copy listo.",
    mp4Url: "/motor-assets/videos/PAREJA7-IG-MITO-PARIDAD.mp4",
    mp4Name: "PAREJA7-IG-MITO-PARIDAD.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA7-IG-MITO-PARIDAD.jpg",
    coverName: "PAREJA7-IG-MITO-PARIDAD.jpg",
    finderPath: "~/Documents/tuprofeindustrial/Institucion_6_Estilos/inst-04-mito-paridad.mp4",
    copyText: `¿Toda función es par o impar? ¡FALSO! ⚠️📉

Con f(x) = x² + x basta evaluar f(-x) = x² - x: no coincide ni con f(x) ni con -f(x). La paridad es una propiedad especial, no obligatoria.

🔥 Ahora tú: ¿g(x) = x³ + 1 es par, impar o ninguna? Te leo abajo.
📲 Envíale este test de 10 segundos a tu compañero de Cálculo y guárdalo.
💬 Comenta «FORMULARIO» por el PDF gratuito al DM o «TUTORÍA» si quieres preparar tus certámenes.

Creado con IA. #tuprofeindustrial #funciones #paridad #calculo #ingenieria`,
    sizeMb: 3.4,
    qcDefaultPending: true,
  },
  {
    id: "backup-pareja7-tt",
    title: "MITO: ¿toda función es par o impar? (TikTok)",
    duration: "24.8 s",
    theme: "consola_mito",
    status: "Inédito · Listo para publicar (TikTok)",
    statusTone: "inedito",
    note: "Pareja 7 · corte TikTok con resultado pausado (Lección 70). Auditado y listo para publicar.",
    mp4Url: "/motor-assets/videos/PAREJA7-TIKTOK-PARIDAD.mp4?v=2",
    mp4Name: "PAREJA7-TIKTOK-PARIDAD.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA7-TIKTOK-PARIDAD.jpg",
    coverName: "PAREJA7-TIKTOK-PARIDAD.jpg",
    finderPath: "~/Downloads/tuprofeindustrial-videos/salida/pareja7-tiktok-paridad/pareja7-tiktok-paridad/pareja7-tiktok-paridad.mp4",
    copyText: `Mito: ¿toda función es par o impar? ¿Y g(x) = x³ + 1? ¿Par, impar o ninguna? Te leo en comentarios 👇

Creado con IA.

#tuprofeindustrial #paridad #funciones #calculo`,
    sizeMb: 2.0,
    qcDefaultPending: true,
  },
  {
    id: "backup-pareja8-ig",
    title: "Signo de una función: ¿positiva o negativa?",
    duration: "42.7 s",
    theme: "consola_noche",
    status: "Inédito · Listo para publicar (IG)",
    statusTone: "inedito",
    note: "Pareja 8 · render institucional inst-06 (1080×1920, 42,7 s). Auditado y con copy listo.",
    mp4Url: "/motor-assets/videos/PAREJA8-IG-SIGNO.mp4",
    mp4Name: "PAREJA8-IG-SIGNO.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA8-IG-SIGNO.jpg",
    coverName: "PAREJA8-IG-SIGNO.jpg",
    finderPath: "~/Documents/tuprofeindustrial/Institucion_6_Estilos/inst-06-noche-signo.mp4",
    copyText: `Signo de una función: positiva o negativa sin adivinar 🧠📈

Para f(x) = x² - 4:
1️⃣ Encuentra los ceros: x = -2 y x = 2.
2️⃣ Evalúa un punto de prueba en el centro: f(0) = -4 < 0.
3️⃣ Concluye los intervalos sin probar mil valores.

🔥 Ahora tú: ¿Dónde es negativa g(x) = x² - 9? Comenta el intervalo.
📲 Guárdalo para tu certamen y compártelo por DM con tu grupo de Cálculo.
💬 Comenta «FORMULARIO» por el PDF al DM o «TUTORÍA» para entrenar ejercicios paso a paso.

Creado con IA. #tuprofeindustrial #funciones #calculo #ingenieria #universidad`,
    sizeMb: 3.6,
    qcDefaultPending: true,
  },
  {
    id: "backup-pareja8-tt",
    title: "Signo de una función (TikTok)",
    duration: "25.9 s",
    theme: "consola_noche",
    status: "Inédito · Listo para publicar (TikTok)",
    statusTone: "inedito",
    note: "Pareja 8 · corte TikTok del signo en consola noche (1080×1920, 25,9 s). Auditado y listo para publicar.",
    mp4Url: "/motor-assets/videos/PAREJA8-TIKTOK-SIGNO.mp4",
    mp4Name: "PAREJA8-TIKTOK-SIGNO.mp4",
    coverUrl: "/motor-assets/portadas/PAREJA8-TIKTOK-SIGNO.jpg",
    coverName: "PAREJA8-TIKTOK-SIGNO.jpg",
    finderPath: "~/Downloads/tuprofeindustrial-videos/salida/pareja8-tiktok-signo/pareja8-tiktok-signo/pareja8-tiktok-signo.mp4",
    copyText: `Signo de una función: positiva o negativa sin adivinar ¿Dónde es negativa g(x) = x² − 9? Te leo en comentarios 👇

Creado con IA.

#tuprofeindustrial #signodeunafuncion #funciones #calculo`,
    sizeMb: 2.0,
    qcDefaultPending: true,
  },
];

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
