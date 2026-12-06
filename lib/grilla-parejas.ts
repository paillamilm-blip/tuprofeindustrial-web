/**
 * Calendario de parejas de la grilla móvil.
 *
 * Fuente única de datos: este módulo solo guarda la programación (día, horario, molde y el
 * porqué de la recomendación) y referencias a los videos que ya viven en
 * `app/grilla/grilla-data.ts` (carriles `dual` de DAYS_DATA o entradas de BACKUP_VIDEOS).
 * Nunca copia duración, tamaño ni URL: eso se resuelve desde la grilla.
 */

export type RedKey = "ig" | "tiktok";

/** Rol editorial de cada pieza dentro de la semana: alcance, confianza o acción. */
export type RolDePieza = "alcance" | "confianza" | "accion";

/** Objetivo vigente de la semana de parejas (6–13 dic). */
export const OBJETIVO_SEMANA = "Guardados + seguidores";

/** Cómo se lee cada rol en la vista semanal. */
export const ROL_PIEZA_ETIQUETA: Record<RolDePieza, string> = {
  alcance: "Alcance · mito/error",
  confianza: "Confianza · paso a paso",
  accion: "Acción · guardar/seguir",
};

/**
 * La regla acordada por red: Instagram es la pieza guardable y TikTok la pieza de alcance.
 * El KPI de cada tarjeta sale de aquí para que ninguna pieza quede sin objetivo visible.
 */
export const OBJETIVO_POR_RED: Record<
  RedKey,
  { objetivo: string; rol: string; kpi: string; formato: string }
> = {
  ig: {
    objetivo: "Guardados + seguidores",
    rol: "Acción · guardar",
    kpi: "Guardados y seguidores",
    formato: "IG guardable: explicación clara + «Guarda esto» en el copy",
  },
  tiktok: {
    objetivo: "Alcance + seguidores",
    rol: "Alcance · hook visual",
    kpi: "Alcance (3 s) y seguidores",
    formato: "TikTok de alcance: hook visual; «Seguir» solo en copy/comentario, no en la voz",
  },
};

/** Ventana de la estrategia B: Reel al mediodía, TikTok corto al atardecer. */
export const HORAS_POR_DEFECTO: { ig: string; tiktok: string } = {
  ig: "11:00",
  tiktok: "18:00",
};

export interface PistaDeGrilla {
  theme: string;
  durationTarget?: string;
  mp4Url?: string;
  mp4Label?: string;
  coverUrl?: string;
  finderPath?: string;
}

export interface AccionDeGrilla {
  id: string;
  time: string;
  title: string;
  dual?: { ig?: PistaDeGrilla; tiktok?: PistaDeGrilla };
}

export interface DiaDeGrillaConAcciones {
  actions: AccionDeGrilla[];
  /** Rótulo corto del día ("Jue"), tal como lo guarda la grilla. */
  shortLabel?: string;
  /** Rótulo completo del día ("Jueves 03 Dic"): es lo que se nombra en la nota de horas. */
  fullLabel?: string;
}

export interface BackupDeGrilla {
  id: string;
  title: string;
  duration: string;
  theme: string;
  status: string;
  mp4Url: string;
  mp4Name: string;
  sizeMb?: number;
  coverUrl?: string;
  finderPath?: string;
  qcDefaultPending?: boolean;
  /** true = el tema está decidido pero la pieza todavía no se ha renderizado. */
  pendiente?: boolean;
}

export interface FuentesGrilla {
  daysData: Record<string, DiaDeGrillaConAcciones>;
  backupVideos: BackupDeGrilla[];
}

export interface ParejaCalendario {
  pareja: number;
  /** Nombre corto del tema común de la pareja. */
  nombre: string;
  /** Materia y eje, tal como se revisó con el usuario. */
  materia: string;
  /** Molde narrativo del motor (el que eligió el experto en moldes). */
  molde: string;
  /** Rol editorial del slot: alcance (mito/error), confianza (paso a paso) o acción (guardar/seguir). */
  rol: RolDePieza;
  isoFecha: string;
  /** Rótulo del día, en el mismo formato que usa la grilla. */
  dia: string;
  horaIg: string;
  horaTt: string;
  /** "repo" = la hora ya existe en DAYS_DATA · "por-defecto" = 11:00 / 18:00. */
  origenHoras: "repo" | "por-defecto";
  /** Recomendación de 1-2 líneas: por qué ese día y en ese orden. */
  porQue: string;
  /** Referencia a la fuente: "accion:<id>#ig|tiktok" o "backup:<id>". */
  ig: string;
  tiktok: string;
}

export const PAREJAS_CALENDARIO: ParejaCalendario[] = [
  {
    pareja: 3,
    nombre: "Caída",
    materia: "Física · Caída libre",
    molde: "mito_realidad",
    rol: "alcance",
    isoFecha: "2026-12-06",
    dia: "domingo 06 Dic",
    horaIg: HORAS_POR_DEFECTO.ig,
    horaTt: HORAS_POR_DEFECTO.tiktok,
    origenHoras: "por-defecto",
    porQue:
      "El gancho se entiende sin sonido: dos pesos y una pregunta. El Instagram explica el mito y el TikTok de 21 s lo cierra con la misma idea, sin depender del otro video. Va primero porque no pide contexto.",
    ig: "backup:backup-pareja3-ig",
    tiktok: "backup:backup-pareja3-tt",
  },
  {
    pareja: 4,
    nombre: "Cateto",
    materia: "Matemática · Pitágoras",
    molde: "reto",
    rol: "accion",
    isoFecha: "2026-12-07",
    dia: "lunes 07 Dic",
    horaIg: HORAS_POR_DEFECTO.ig,
    horaTt: HORAS_POR_DEFECTO.tiktok,
    origenHoras: "por-defecto",
    porQue:
      "Formato corto y concreto para el segundo día: 34,5 s en Instagram y 26 s en TikTok. El reto del cateto se resuelve con una resta y cambia de materia respecto del mito de caída, sin repetir molde.",
    ig: "backup:backup-pareja4-ig",
    tiktok: "backup:backup-pareja4-tt",
  },
  {
    pareja: 1,
    nombre: "Ángulo",
    materia: "Física · Ángulo",
    molde: "pov",
    rol: "confianza",
    isoFecha: "2026-12-08",
    dia: "martes 08 Dic",
    horaIg: "21:00",
    horaTt: "21:00",
    origenHoras: "repo",
    porQue:
      "Vuelve a física con una habilidad de examen: el Instagram ordena el procedimiento y el TikTok muestra el tiro que da en el blanco. Es el más útil para guardar antes de una prueba y no se parece a los dos anteriores.",
    ig: "accion:jue-2100-video#ig",
    tiktok: "accion:jue-2100-video#tiktok",
  },
  {
    pareja: 5,
    nombre: "Continuidad",
    materia: "Cálculo · Límites laterales",
    molde: "por_definir",
    rol: "confianza",
    isoFecha: "2026-12-09",
    dia: "miércoles 09 Dic",
    horaIg: HORAS_POR_DEFECTO.ig,
    horaTt: HORAS_POR_DEFECTO.tiktok,
    origenHoras: "por-defecto",
    porQue:
      "Reemplaza la pareja de 1/0, que ya se publicó. El Instagram de 44,3 s y el TikTok de 21,1 s ya están renderizados; ambos entran a la grilla con QC pendiente y sin aprobar.",
    ig: "backup:backup-pareja5r-ig",
    tiktok: "backup:backup-pareja5r-tt",
  },
  {
    pareja: 2,
    nombre: "Resorte",
    materia: "Física · Ley de Hooke",
    molde: "tres_errores",
    rol: "alcance",
    isoFecha: "2026-12-10",
    dia: "jueves 10 Dic",
    horaIg: HORAS_POR_DEFECTO.ig,
    horaTt: HORAS_POR_DEFECTO.tiktok,
    origenHoras: "por-defecto",
    porQue:
      "Es el más guardable para estudiar, pero también el más largo: 80,7 s y 82 s, fuera de la ventana corta de TikTok. Va después de los formatos breves para no competir contra ellos y queda anotado para recortar si se quiere cumplir la estrategia B.",
    ig: "backup:backup-hooke-ig",
    tiktok: "backup:backup-hooke-tt",
  },
  {
    pareja: 6,
    nombre: "Porcentaje",
    materia: "Matemática · Porcentaje",
    molde: "nadie_te_enseno",
    rol: "accion",
    isoFecha: "2026-12-11",
    dia: "viernes 11 Dic",
    horaIg: HORAS_POR_DEFECTO.ig,
    horaTt: HORAS_POR_DEFECTO.tiktok,
    origenHoras: "por-defecto",
    porQue:
      "Se deja casi al final porque es la pareja menos pareja: el Instagram habla del porcentaje invertido y el TikTok de 32 por 11. Si se publica, conviene ajustar el título o el cierre para que ambos prometan la misma idea; el TikTok de 58,1 s también pide recorte.",
    ig: "backup:backup-pareja6-ig",
    tiktok: "backup:backup-pareja6-tt",
  },
  {
    pareja: 7,
    nombre: "Paridad",
    materia: "Matemática · Paridad de funciones",
    molde: "mito_realidad",
    rol: "alcance",
    isoFecha: "2026-12-12",
    dia: "sábado 12 Dic",
    horaIg: HORAS_POR_DEFECTO.ig,
    horaTt: HORAS_POR_DEFECTO.tiktok,
    origenHoras: "por-defecto",
    porQue:
      "El Instagram de 45 s abre el mito de que toda función es par o impar y el TikTok de 24,8 s lo cierra. Ambos ya están renderizados; el Instagram sigue sin copy en el guion y la pareja queda por revisar.",
    ig: "backup:backup-pareja7-ig",
    tiktok: "backup:backup-pareja7-tt",
  },
  {
    pareja: 8,
    nombre: "Signo",
    materia: "Matemática · Signo de una función",
    molde: "dato_nocturno",
    rol: "confianza",
    isoFecha: "2026-12-13",
    dia: "domingo 13 Dic",
    horaIg: HORAS_POR_DEFECTO.ig,
    horaTt: HORAS_POR_DEFECTO.tiktok,
    origenHoras: "por-defecto",
    porQue:
      "El Instagram de 42,7 s y el TikTok de 25,9 s ya están renderizados: el método del signo, primero explicado y después en formato corto. La pareja cierra la semana y queda por revisar.",
    ig: "backup:backup-pareja8-ig",
    tiktok: "backup:backup-pareja8-tt",
  },
];

export interface TarjetaVideoPareja {
  /** Referencia original dentro de la fuente de la grilla. */
  ref: string;
  /** Clave del store de Control de Calidad: coincide con la de la grilla y el panel. */
  qcKey: string;
  red: "Instagram" | "TikTok";
  redKey: RedKey;
  titulo: string;
  /** Texto tal como lo guarda la grilla, recortado a la duración. */
  duracion: string;
  tamanoMb: number;
  /** Nombre del archivo MP4, sin extensión. */
  slug: string;
  mp4Url: string;
  portadaUrl?: string;
  finderPath?: string;
  /** Tema del carril, ya validado por el blindaje Grilla ↔ Motor. */
  theme: string;
  /** true si el video además tiene su bloque en el mando diario de la grilla. */
  enMandoDiario: boolean;
  /** true = tema decidido, pieza aún sin render; no hay MP4 ni portada que abrir. */
  pendiente?: boolean;
}

export interface BloquePareja {
  pareja: number;
  nombre: string;
  materia: string;
  molde: string;
  rol: RolDePieza;
  isoFecha: string;
  dia: string;
  horaIg: string;
  horaTt: string;
  origenHoras: "repo" | "por-defecto";
  /** Carril del mando diario del que salió la hora; solo cuando origenHoras es "repo". */
  carrilRepo?: CarrilRepo;
  porQue: string;
  tarjetas: TarjetaVideoPareja[];
}

/**
 * Carril real de DAYS_DATA que aporta la hora. Se muestra en la página para que el 21:00
 * de la Pareja 1 se lea como la hora de su carril (Jueves 03 Dic) y no como un horario
 * inventado: el día del calendario es otro y queda dicho en la misma nota.
 */
export interface CarrilRepo {
  accionId: string;
  /** Rótulo completo del día del carril, leído de DAYS_DATA. */
  diaLabel: string;
  hora: string;
}

function primerSegmento(texto?: string): string {
  const inicio = (texto ?? "").split("·")[0].trim();
  return inicio;
}

function extraerMegabytes(...candidatos: (string | number | undefined)[]): number {
  for (const valor of candidatos) {
    if (typeof valor === "number" && valor > 0) return valor;
    const coincidencia = String(valor ?? "").match(/\(?\s*(\d+(?:[.,]\d+)?)\s*MB\s*\)?/i);
    if (coincidencia) return Number(coincidencia[1].replace(",", "."));
  }
  return 0;
}

function slugDesdeUrl(url: string): string {
  const limpio = url.split("?")[0];
  const nombre = limpio.split("/").pop() ?? limpio;
  return nombre.replace(/\.mp4$/i, "");
}

function tarjetaDesdeRef(
  ref: string,
  redKey: RedKey,
  fuente: FuentesGrilla
): TarjetaVideoPareja | null {
  const red: "Instagram" | "TikTok" = redKey === "ig" ? "Instagram" : "TikTok";

  if (ref.startsWith("backup:")) {
    const item = fuente.backupVideos.find((b) => b.id === ref.slice(7));
    if (!item) return null;
    return {
      ref,
      qcKey: item.id,
      red,
      redKey,
      titulo: item.title,
      duracion: item.duration,
      tamanoMb: extraerMegabytes(item.sizeMb, item.mp4Name, item.title),
      slug: slugDesdeUrl(item.mp4Url),
      mp4Url: item.mp4Url,
      portadaUrl: item.coverUrl,
      finderPath: item.finderPath,
      theme: item.theme,
      enMandoDiario: false,
      pendiente: item.pendiente === true,
    };
  }

  const coincidencia = ref.match(/^accion:([^#]+)#(ig|tiktok)$/);
  if (!coincidencia) return null;
  const [, actionId, canal] = coincidencia;
  const lane = canal === "ig" ? "ig" : "tiktok";
  for (const dia of Object.values(fuente.daysData)) {
    const accion = dia.actions.find((a) => a.id === actionId);
    const pista = accion?.dual?.[lane];
    if (!accion || !pista?.mp4Url) continue;
    return {
      ref,
      qcKey: `${accion.id}_${canal === "ig" ? "ig" : "tt"}`,
      red,
      redKey,
      titulo: accion.title,
      duracion: primerSegmento(pista.durationTarget) || accion.time,
      tamanoMb: extraerMegabytes(pista.mp4Label),
      slug: slugDesdeUrl(pista.mp4Url),
      mp4Url: pista.mp4Url,
      portadaUrl: pista.coverUrl,
      finderPath: pista.finderPath,
      theme: pista.theme,
      enMandoDiario: true,
    };
  }
  return null;
}

/** Carril de DAYS_DATA que aporta la hora de una pareja programada desde el repo. */
function carrilDesdeRef(ref: string, fuente: FuentesGrilla): CarrilRepo | undefined {
  const coincidencia = ref.match(/^accion:([^#]+)#/);
  if (!coincidencia) return undefined;
  const actionId = coincidencia[1];
  for (const dia of Object.values(fuente.daysData)) {
    const accion = dia.actions.find((a) => a.id === actionId);
    if (!accion) continue;
    return {
      accionId: accion.id,
      diaLabel: dia.fullLabel || dia.shortLabel || accion.id,
      hora: accion.time,
    };
  }
  return undefined;
}

/** Traduce el calendario a bloques listos para pintar, sin duplicar ningún metadato. */
export function resolvParejas(fuente: FuentesGrilla): BloquePareja[] {
  return PAREJAS_CALENDARIO.map((pareja) => {
    const tarjetas = [
      tarjetaDesdeRef(pareja.ig, "ig", fuente),
      tarjetaDesdeRef(pareja.tiktok, "tiktok", fuente),
    ].filter((t): t is TarjetaVideoPareja => Boolean(t));
    return {
      pareja: pareja.pareja,
      nombre: pareja.nombre,
      materia: pareja.materia,
      molde: pareja.molde,
      rol: pareja.rol,
      isoFecha: pareja.isoFecha,
      dia: pareja.dia,
      horaIg: pareja.horaIg,
      horaTt: pareja.horaTt,
      origenHoras: pareja.origenHoras,
      carrilRepo:
        pareja.origenHoras === "repo" ? carrilDesdeRef(pareja.ig, fuente) : undefined,
      porQue: pareja.porQue,
      tarjetas,
    };
  });
}

/**
 * Línea que aclara de dónde sale el horario del día. Cuando la hora viene del repo se
 * nombra el carril concreto; cuando no, se dice que es el horario por defecto.
 */
export function notaDeHoras(bloque: BloquePareja): string {
  if (bloque.origenHoras === "repo" && bloque.carrilRepo) {
    const { diaLabel, hora } = bloque.carrilRepo;
    return `Hora del carril del repo: ${diaLabel} · ${hora} en el mando diario (en el calendario esta pareja va ${bloque.dia}).`;
  }
  return `Horario por defecto: IG ${HORAS_POR_DEFECTO.ig} · TikTok ${HORAS_POR_DEFECTO.tiktok} (el repo no tiene hora authored para esta pareja).`;
}

/** Parejas cuyas dos tarjetas están aprobadas en Control de Calidad. */
export function contarParejasRevisadas(
  bloques: readonly BloquePareja[],
  estaAprobado: (qcKey: string) => boolean
): number {
  return bloques.filter(
    (bloque) =>
      bloque.tarjetas.length > 0 &&
      bloque.tarjetas.every((t) => !t.pendiente && estaAprobado(t.qcKey))
  ).length;
}

/** Texto breve para compartir o copiar el plan de un día. */
export function lineaDePlan(bloque: BloquePareja): string {
  const detalle = bloque.tarjetas
    .map((t) =>
      t.pendiente
        ? `${t.red}: pendiente de render`
        : `${t.red}: ${t.titulo} (${t.duracion}, ${t.slug})`
    )
    .join(" · ");
  return `${bloque.dia} · Pareja ${bloque.pareja} (${bloque.materia}, molde ${bloque.molde}) · IG ${bloque.horaIg} / TikTok ${bloque.horaTt}${
    bloque.origenHoras === "por-defecto"
      ? " [hora por defecto]"
      : bloque.carrilRepo
        ? ` [hora del carril del repo: ${bloque.carrilRepo.diaLabel} ${bloque.carrilRepo.hora}]`
        : " [hora del carril del repo]"
  } · ${detalle}`;
}
