import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/sections/reveal";

/**
 * FAQ — acordeón accesible (primitivo shadcn sobre @radix-ui/react-accordion).
 * Radix maneja el aria (aria-expanded, aria-controls, roles) y la operación por
 * teclado. Respuestas en español profesional, honestas con el estado actual
 * (precios a consultar, agenda por WhatsApp).
 */
const FAQS = [
  {
    q: "¿Las tutorías son a domicilio o online?",
    a: "Ambas cosas. Doy tutorías a domicilio en Santiago y alrededores, y online desde cualquier parte de Chile con buena conexión. En las online usamos videollamada y pizarra digital para que todo quede claro y, si quieres, con material de apoyo que puedes repasar después.",
  },
  {
    q: "¿Puedo tomar tutorías si vivo fuera de Santiago?",
    a: "Sí, de forma online. Las tutorías presenciales a domicilio son en Santiago y alrededores; si vives en otra región, nos conectamos por videollamada y pizarra digital como si estuviera ahí. Igual escríbeme por WhatsApp con tu comuna y lo revisamos.",
  },
  {
    q: "¿Cuánto cuestan las tutorías?",
    a: "Tengo cuatro opciones claras con aranceles transparentes:\n• Tutoría personalizada: $20.000 por 1 hora (a domicilio en Santiago u online en todo Chile).\n• Programa de Nivelación de Contenidos: $100.000 por 6 horas de tutorías personalizadas para cerrar vacíos de base, nivelar Funciones / Cálculo Cero o preparar exámenes.\n• Programa PAES M1/M2: $100.000 por 6 horas de tutorías personalizadas, con ensayos reales y resolución de dudas por WhatsApp.\n• Programa Intensivo de Ingeniería: $600.000 por 36 horas de tutorías personalizadas en el mes (9 horas a la semana, en 3 sesiones de 3 horas) para salvar o asegurar ramos como Cálculo, Álgebra y Física.",
  },
  {
    q: "¿Qué horarios tienes disponibles?",
    a: "Trabajo con horarios flexibles, incluyendo tardes y fines de semana según disponibilidad. Coordinamos el día y la hora por WhatsApp para que calcen con tu rutina de estudio.",
  },
  {
    q: "¿Cómo agendo mi primera tutoría?",
    a: "Es simple: me escribes por WhatsApp, me cuentas qué materia y nivel necesitas, y definimos un plan. La primera coordinación es sin costo para asegurarnos de que te puedo ayudar de verdad.",
  },
  {
    q: "¿Qué materias y niveles cubres?",
    a: "Enseño Matemáticas, Física e ingeniería, desde 1° medio hasta el último año de ingeniería universitaria. Esto incluye escolares, preparación preuniversitaria (PAES) y nivelación de ramos universitarios.",
  },
] as const;

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="font-mono text-xs tracking-widest text-primary uppercase">
            Preguntas frecuentes
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Resuelve tus dudas antes de empezar
          </h2>
        </Reveal>

        <Reveal delayMs={80} className="mt-8">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-pretty">{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
