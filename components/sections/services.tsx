import {
  Target,
  Layers,
  Rocket,
  Building2,
  Sigma,
  Atom,
  Cog,
  Check,
} from "lucide-react";

import { Reveal } from "@/components/sections/reveal";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { cn } from "@/lib/utils";

const SERVICES_MESSAGE =
  "Hola! Quiero información sobre tus tutorías personalizadas (hora individual, Programa de Nivelación de Contenidos, Programa PAES M1/M2 o Programa Intensivo de Ingeniería). ¿Me cuentas?";

/**
 * Services — cuatro servicios oficiales diferenciados en grilla 2x2.
 * El Programa de Nivelación de Contenidos se destaca como tarjeta featured
 * durante la etapa de cierre de año, nivelación y preparación universitaria.
 */
const SERVICES = [
  {
    icon: Target,
    name: "Tutoría personalizada",
    tagline: "1 hora, a domicilio u online",
    description:
      "Una hora de tutoría 100% personalizada enfocada en tus dudas reales, a domicilio en Santiago o por videollamada en todo Chile. Ideal para preparar una evaluación próxima o destrabar un tema específico a tu ritmo.",
    points: [
      "1 hora de tutoría 100% personalizada",
      "A domicilio en Santiago u online en todo Chile",
      "Horario flexible coordinado por WhatsApp",
    ],
    price: "$20.000",
    priceLabel: "por 1 hora de tutoría",
    featured: false,
  },
  {
    icon: Layers,
    name: "Programa de Nivelación de Contenidos",
    tagline: "6 horas para cerrar vacíos y avanzar firme",
    description:
      "Seis horas de tutorías personalizadas para nivelar unidades clave (Funciones, Álgebra, Cálculo Cero o Física), preparar exámenes finales o llegar con base sólida al primer año de universidad.",
    points: [
      "6 horas de tutorías personalizadas (ahorras $20.000)",
      "Plan a medida según tus vacíos o temario de examen",
      "Dudas resueltas por WhatsApp entre sesiones",
    ],
    price: "$100.000",
    priceLabel: "por las 6 horas",
    featured: true,
  },
  {
    icon: Rocket,
    name: "Programa PAES M1/M2",
    tagline: "6 horas de preparación estructurada",
    description:
      "Seis horas de tutorías personalizadas para la PAES de Matemáticas (M1 y M2), enfocadas en PAES de Invierno y Admisión 2027. Dominamos los ejes clave, resolvemos ensayos reales y entrenamos gestión de tiempo.",
    points: [
      "6 horas de tutorías personalizadas (M1 y/o M2)",
      "Ensayos reales con retroalimentación ítem por ítem",
      "Dudas resueltas por WhatsApp entre sesiones",
    ],
    price: "$100.000",
    priceLabel: "por las 6 horas",
    featured: false,
  },
  {
    icon: Building2,
    name: "Programa Intensivo de Ingeniería",
    tagline: "36 horas en el mes",
    description:
      "Treinta y seis horas de tutorías personalizadas en un mes para salvar o asegurar ramos exigentes de universidad: Cálculo, Álgebra y Física. Son 9 horas por semana (3 sesiones de 3 horas) resolviendo certámenes reales.",
    points: [
      "36 horas de tutorías personalizadas en el mes",
      "3 sesiones a la semana de 3 horas (9 horas semanales)",
      "Enfoque total en certámenes de Cálculo, Álgebra y Física",
    ],
    price: "$600.000",
    priceLabel: "por las 36 horas del mes",
    featured: false,
  },
] as const;

const SUBJECTS = [
  { icon: Sigma, label: "Matemáticas" },
  { icon: Atom, label: "Física" },
  { icon: Cog, label: "Ingeniería" },
] as const;

export function Services() {
  return (
    <section
      id="servicios"
      className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs tracking-widest text-primary uppercase">
            Servicios
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Tutorías personalizadas para cada etapa
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            Desde 1° medio hasta el último año de ingeniería, a domicilio en
            Santiago y alrededores, y online desde cualquier parte de Chile.
            Elige el formato que necesitas y lo adaptamos a tu nivel y tus
            objetivos.
          </p>
        </Reveal>

        {/* Cuatro tarjetas en grilla 2x2 con el programa destacado resaltado. */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.name}
              delayMs={i * 80}
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>

        {/* Materias y niveles */}
        <Reveal className="mt-10 rounded-2xl border border-border bg-muted/30 p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold">
                Materias que cubro
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {SUBJECTS.map((s) => (
                  <li
                    key={s.label}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium"
                  >
                    <s.icon className="size-4 text-primary" aria-hidden="true" />
                    {s.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:text-right">
              <h3 className="font-display text-lg font-semibold">Niveles</h3>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground md:ml-auto">
                Escolares (1° medio en adelante), preuniversitarios y
                universitarios hasta el último año de ingeniería.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-muted-foreground">
            ¿No sabes cuál te conviene? Cuéntame tu caso y lo definimos juntos.
          </p>
          <WhatsAppCta
            message={SERVICES_MESSAGE}
            label="Consultar por mis tutorías"
            className="px-7 py-3.5 text-base"
          />
        </Reveal>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
}: {
  service: (typeof SERVICES)[number];
}) {
  const Icon = service.icon;
  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none sm:p-7",
        service.featured
          ? "border-accent/60 ring-1 ring-accent/30"
          : "border-border"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-xl",
            service.featured
              ? "bg-accent/15 text-accent-foreground"
              : "bg-primary/10 text-primary"
          )}
        >
          <Icon
            className={cn("size-6", service.featured && "text-accent")}
            aria-hidden="true"
          />
        </span>
        {service.featured && (
          <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
            Más solicitado
          </span>
        )}
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold">
        {service.name}
      </h3>
      <p className="mt-1 text-sm font-medium text-primary">{service.tagline}</p>
      <p className="mt-3 text-sm text-muted-foreground text-pretty">
        {service.description}
      </p>

      <ul className="mt-5 flex flex-col gap-2 border-t border-border/70 pt-4">
        {service.points.map((point) => (
          <li key={point} className="flex items-center gap-2 text-sm">
            <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {service.price && (
        <div className="mt-auto flex items-baseline gap-2 border-t border-border/70 pt-4">
          <span className="text-sm text-muted-foreground">
            {service.priceLabel}
          </span>
          <span className="font-mono text-base font-semibold text-foreground">
            {service.price}
          </span>
        </div>
      )}
    </article>
  );
}
