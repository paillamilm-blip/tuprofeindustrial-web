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
    fullLabel: "Lunes 21 Dic",
    isoDate: "2026-12-21",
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
          "Corto (35.8 s · 4 redes) · cuaderno_del_profe Verde · B-roll 2.0s + Manim (hueco en (2, 4) y requiere_etiqueta_ia).",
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
            label: "📸 Copy IG / FB / TikTok (Etiqueta IA)",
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
    fullLabel: "Martes 22 Dic",
    isoDate: "2026-12-22",
    actions: [
      {
        id: "mar22-1230-video",
        time: "12:30",
        minutesFromMidnight: 12 * 60 + 30,
        category: "video",
        role: "matias",
        title: "Mito vs. realidad · Trampa de funciones o álgebra universitaria",
        detail: "Planificado · Pilar mito_realidad (Morado) · Dominio, continuidad o potencias · CTA: enviar a un compañero.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Martes 22-12",
      },
      {
        id: "mar22-1830-video",
        time: "18:30",
        minutesFromMidnight: 18 * 60 + 30,
        category: "video",
        role: "matias",
        title: "Datos · Experimento visual 1 (matemática o ingeniería aplicada)",
        detail: "Planificado · Pilar datos (Ámbar) · Impacto gráfico desde el segundo 1 · CTA: «INFO» por DM.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Martes 22-12",
      },
    ],
    videos: [],
    carousels: [],
    stories: [],
  },
  mie02: {
    key: "mie02",
    shortLabel: "Mié",
    fullLabel: "Miércoles 23 Dic",
    isoDate: "2026-12-23",
    actions: [
      {
        id: "mie23-1230-video",
        time: "12:30",
        minutesFromMidnight: 12 * 60 + 30,
        category: "video",
        role: "matias",
        title: "Nadie te enseñó · Método rápido para Cálculo 1 o Física",
        detail: "Planificado · Pilar nadie_te_enseno (Azul) · Estilo «en 10 segundos» · CTA: guardar y comentar ramo.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Miercoles 23-12",
      },
      {
        id: "mie23-1830-video",
        time: "18:30",
        minutesFromMidnight: 18 * 60 + 30,
        category: "video",
        role: "matias",
        title: "POV · Situación real de examen de repetición + solución directa",
        detail: "Planificado · Pilar pov (Cian) · Resolución en vivo · CTA: «EXAMEN» por DM.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Miercoles 23-12",
      },
    ],
    videos: [],
    carousels: [],
    stories: [],
  },
  jue03: {
    key: "jue03",
    shortLabel: "Jue",
    fullLabel: "Jueves 24 Dic",
    isoDate: "2026-12-24",
    actions: [
      {
        id: "jue24-1230-video",
        time: "12:30",
        minutesFromMidnight: 12 * 60 + 30,
        category: "video",
        role: "matias",
        title: "3 errores · Fallos de base de media en ingreso a ingeniería",
        detail: "Planificado · Pilar tres_errores (Rojo) · Nivelación de verano · CTA: «VERANO» por DM.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Jueves 24-12",
      },
      {
        id: "jue24-1830-video",
        time: "18:30",
        minutesFromMidnight: 18 * 60 + 30,
        category: "video",
        role: "matias",
        title: "Datos Chile · Curiosidad aplicada (sismos, transporte o energía)",
        detail: "Planificado · Pilar datos (Ámbar) · Contexto local chileno · CTA: compartir.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Jueves 24-12",
      },
    ],
    videos: [],
    carousels: [],
    stories: [],
  },
  vie04: {
    key: "vie04",
    shortLabel: "Vie",
    fullLabel: "Viernes 25 Dic",
    isoDate: "2026-12-25",
    actions: [
      {
        id: "vie25-1230-video",
        time: "12:30",
        minutesFromMidnight: 12 * 60 + 30,
        category: "video",
        role: "matias",
        title: "Retos y acertijos · Problema corto con respuesta inesperada",
        detail: "Planificado · Pilar reto (Verde) · Debate en comentarios · CTA: comentar alternativa.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Viernes 25-12",
      },
      {
        id: "vie25-1830-video",
        time: "18:30",
        minutesFromMidnight: 18 * 60 + 30,
        category: "video",
        role: "matias",
        title: "Nadie te enseñó · Experimento visual 2 en ingeniería aplicada",
        detail: "Planificado · Pilar nadie_te_enseno (Azul) · Gráfica llamativa en fondo oscuro · CTA: «INFO» por DM.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Viernes 25-12",
      },
    ],
    videos: [],
    carousels: [],
    stories: [],
  },
  sab05: {
    key: "sab05",
    shortLabel: "Sáb",
    fullLabel: "Sábado 26 Dic",
    isoDate: "2026-12-26",
    actions: [
      {
        id: "sab26-1230-video",
        time: "12:30",
        minutesFromMidnight: 12 * 60 + 30,
        category: "video",
        role: "matias",
        title: "Mito vs. realidad · Creencia falsa en raíces, pendientes o vectores",
        detail: "Planificado · Pilar mito_realidad (Morado) · Contraste visual · CTA: guardar para repasar.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Sabado 26-12",
      },
      {
        id: "sab26-1830-video",
        time: "18:30",
        minutesFromMidnight: 18 * 60 + 30,
        category: "video",
        role: "matias",
        title: "POV · Preparar PAES de invierno o nivelación con tiempo",
        detail: "Planificado · Pilar pov (Cian) · Contraste planificación vs. última hora · CTA: «VERANO» por DM.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Sabado 26-12",
      },
    ],
    videos: [],
    carousels: [],
    stories: [],
  },
  dom06: {
    key: "dom06",
    shortLabel: "Dom",
    fullLabel: "Domingo 27 Dic",
    isoDate: "2026-12-27",
    actions: [
      {
        id: "dom27-1230-video",
        time: "12:30",
        minutesFromMidnight: 12 * 60 + 30,
        category: "video",
        role: "matias",
        title: "Datos · Dato curioso numérico o geométrico rápido",
        detail: "Planificado · Pilar datos (Ámbar) · Comprensión en segundos · CTA: compartir.",
        finderPath: "/Users/documentos/Documents/tuprofeindustrial/Publicar/Domingo 27-12",
      },
      {
        id: "dom27-1830-video",
        time: "18:30",
        minutesFromMidnight: 18 * 60 + 30,
        category: "video",
        role: "matias",
        title: "3 errores · Los fallos que más descuentan puntos en repetición",
        detail: "Planificado · Pilar tres_errores (Rojo) · Cierre de semana · CTA: «EXAMEN» por DM.",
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
