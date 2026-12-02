# TuProfeIndustrial · Web de captacion

Landing page publica orientada a alumnos para **captar trafico desde redes sociales**, ofrecer una **calculadora de notas interactiva** (escala chilena 1.0 - 7.0) y **cerrar alumnos por WhatsApp**.

Este repositorio es un producto de software autonomo, **solo frontend/web**. No contiene codigo Python, no renderiza videos y no depende de Manim ni FFmpeg.

## Que incluye

Landing de conversion completa, dividida en secciones (una por componente en
`components/sections/`, con `app/page.tsx` como raiz de composicion):

- **Cabecera sticky** con wordmark, navegacion por anclas, enlace "saltar al contenido" y CTA compacto de WhatsApp.
- **Hero** con la propuesta de valor (Ingeniero Industrial + diplomado en Docencia e innovacion + herramientas de IA en cada clase), el eslogan **"Aprender es para todos"** y CTA principal.
- **Carrusel-interruptor de herramientas gratis** (`#herramientas`): tablero bajo el hero con las cinco herramientas en tarjetas que se mueven con el dedo, arrastrando con el mouse o con las flechas del teclado. **La tarjeta que pinchas es la unica herramienta que queda visible abajo**: las otras cuatro salen del scroll, asi el alumno no recorre cinco bloques largos para llegar a la que elegio. Se abre lo que se pincha (no lo que queda centrado), el arrastre largo nunca abre nada por accidente y la pagina acerca la herramienta abierta. Las secciones siguen existiendo donde estaban, con sus anclas de siempre (`#diagnostico`, `#calculadora`, `#simulador-paes`, `#simulacro-m1`, `#ruta`): el servidor renderiza las cinco completas (SEO y navegacion sin JavaScript intactos) y el cliente las oculta despues de hidratar. Si alguien llega con un enlace directo (`#simulacro-m1` desde un video o el PDF), esa herramienta se abre sola.
- **Calculadora de notas** con dos modos:
  - **Mi promedio**: promedio ponderado de tus evaluaciones y si apruebas (desde 4.0).
  - **Que nota necesito**: la nota que necesitas en la evaluacion restante para llegar a tu meta, con mensajes claros cuando es imposible o cuando ya la tienes asegurada.
- **Diagnostico interactivo PAES / Ingenieria**: test de 5 preguntas que entrega un plan recomendado (clases personalizadas, Intensivo PAES o nivelacion de Ingenieria) y abre WhatsApp con ese plan ya pre-escrito. La modalidad ofrece clases a domicilio en Santiago y alrededores, u online en todo Chile.
- **Servicios/Clases**: clases personalizadas, intensivo PAES y nivelacion de ingenieria (tarjetas diferenciadas), materias (Matemáticas, Física, ingenieria) y niveles (1° medio hasta ultimo año de ingenieria). CTA de WhatsApp al final.
- **Calculadora de puntaje PAES** (`#simulador-paes`): compara tu puntaje actual con tu puntaje objetivo, calcula cuanto debes subir y recomienda el intensivo o refuerzo que mas te conviene, con su propio CTA de WhatsApp. El ancla conserva `#simulador-paes` porque ese enlace ya circula en videos, PDFs y WhatsApp.
- **Simulacro PAES M1 gratis** (`#simulacro-m1`): PDF real en `public/simulacro-paes-m1.pdf` + formulario de nombre, correo y consentimiento (Ley 21.719) que da de alta en MailerLite con la **Server Action** `app/actions/lead.ts`. El alta usa `MAILERLITE_API_TOKEN` y `MAILERLITE_GROUP_ID` (server-only, nunca `NEXT_PUBLIC_`, ver `.env.example`): si faltan o el proveedor falla, la UI **no finge el exito** - entrega el PDF igual y pide escribir por WhatsApp. Loguea solo el codigo de estado, nunca correos ni nombres.
- **Ruta de aprendizaje visual**: roadmap que muestra el camino desde tu nivel actual hasta tu meta, etapa por etapa.
- **Asesorias e Innovacion (OCULTA desde 2026-10-30)**: seccion aparte de las clases que refuerza su faceta de **Innovador en productos digitales con IA** y presenta los proyectos que asesora, tanto digitales como PYME: **paginas web, aplicaciones, pizzerias, confiterias saludables, innovacion en comidas y fundaciones**. El autor pidio que la landing hable solo de clases, asi que `advisory.tsx` sigue en el repo pero ya no se monta en `app/page.tsx`, ni aparece en el menu, el footer ni el hero. Para volver a mostrarla: importar y montar `<Advisory />` otra vez.
- **Quien soy / Tu profe**: bio profesional + placeholder accesible de foto (reemplazar por imagen real).
- **Testimonios/Resultados**: 4 reseñas reales de alumnos (admisión Escuela Naval, nivelación universitaria, preparación PAES y enseñanza media). Editables en el arreglo `TESTIMONIALS`.
- **Preguntas frecuentes (FAQ)**: acordeon accesible (shadcn + Radix) con modalidad, cobertura del domicilio (Santiago y alrededores; fuera de eso, online), precios, horarios, agenda y niveles.
- **CTA final** + footer con el wordmark.
- **CTA de WhatsApp** destacado y fijo (sticky) en mobile.

## Identidad visual

La identidad se creo desde cero (el negocio no tenia logo). Se documenta en el
bloque de comentarios al inicio de [`app/globals.css`](app/globals.css):

- **Paleta** en tokens `oklch`: primario *teal de ingenieria* (~hue 195) y acento *ambar señal* (~hue 72), con neutros frios intencionales. Sin AI-purple ni grises planos.
- **Tipografia** (via `next/font`): **Sora** (titulos/wordmark), **IBM Plex Sans** (cuerpo) e **IBM Plex Mono** (numerico).
- **Wordmark**: componente accesible en [`components/brand/wordmark.tsx`](components/brand/wordmark.tsx). La marca es un **engranaje teal con las letras TP entrelazadas y un contorno oscuro**, recreado fielmente como SVG inline (sin fondo, escalable y basado en tokens). Para usar un logo raster propio sin fondo, deja el archivo en `public/logo.png` y cambia `WordmarkGlyph` por un `<Image/>` de `next/image` (`import Image from "next/image"`) apuntando a `/logo.png`, conservando el `role="img"` / `aria-label` del lockup.

## Placeholders por reemplazar

- **Numero de WhatsApp**: `NEXT_PUBLIC_WHATSAPP_PHONE` (ver seccion mas abajo).
- **Foto del profesor**: caja marcada en la seccion "Quien soy" (`components/sections/about.tsx`). Es el unico placeholder que queda por reemplazar.

> Los testimonios ya son reales. Si necesitas editarlos, cambia el arreglo `TESTIMONIALS` en `components/sections/testimonials.tsx` (cada reseña usa `placeholder: false`).

## Redes sociales

Los enlaces a **TikTok** e **Instagram** (ambos **@tuprofeindustrial**) están en el pie de página. Para cambiar las URLs edita los `href` en [`components/sections/site-footer.tsx`](components/sections/site-footer.tsx):

- TikTok: `https://www.tiktok.com/@tuprofeindustrial`
- Instagram: `https://www.instagram.com/tuprofeindustrial`

## Stack tecnologico

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- [React 19](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com) (configurado via CSS en `app/globals.css`, sin `tailwind.config`)
- [Shadcn UI](https://ui.shadcn.com) (estilo new-york)
- Despliegue sugerido: [Vercel](https://vercel.com)

## Estructura relevante

```
app/
  layout.tsx         # metadata en espanol, lang="es", fuentes next/font
  page.tsx           # raiz de composicion de la landing (ordena las secciones)
  globals.css        # Tailwind v4 + tokens de marca (oklch) + Design Read
  actions/
    lead.ts          # Server Action del alta en MailerLite (token server-only)
components/
  brand/
    wordmark.tsx         # wordmark/logo accesible "TuProfeIndustrial"
  sections/              # una seccion de la landing por archivo
    site-header.tsx, hero.tsx, herramientas-carrusel.tsx,
    calculator-section.tsx, diagnostico-section.tsx, services.tsx,
    paes-section.tsx, simulacro-section.tsx (Simulacro M1 gratis),
    roadmap-section.tsx, advisory.tsx (Asesorias e Innovacion, oculta),
    about.tsx, testimonials.tsx, faq.tsx, closing-cta.tsx,
    site-footer.tsx, reveal.tsx (entrada sutil respetando reduced-motion)
  grade-calculator.tsx   # calculadora interactiva (client component)
  diagnostico.tsx        # diagnostico interactivo PAES/Ingenieria (client)
  paes-simulator.tsx     # calculadora de puntaje PAES (client)
  roadmap.tsx            # ruta de aprendizaje visual (client)
  whatsapp-cta.tsx       # boton CTA de WhatsApp
  ui/                    # primitivas de Shadcn UI (incluye accordion)
lib/
  grades.ts          # logica pura de la calculadora (escala 1.0 - 7.0)
  grades.test.ts     # pruebas unitarias de la logica
  calculator-input.ts / calculator-input.test.ts  # parseo de entradas
  diagnostico.ts / diagnostico.test.ts  # logica del diagnostico + mensaje WA
  paes.ts / paes.test.ts            # logica de la calculadora de puntaje PAES
  roadmap.ts / roadmap.test.ts      # etapas de la ruta de aprendizaje
  whatsapp.ts        # constructor del enlace wa.me + numero placeholder
  utils.ts           # helper cn (clsx + tailwind-merge)
.env.example         # variables de entorno de ejemplo
```

## Requisitos

- Node.js 22+ (probado con v22) y npm.

## Como ejecutar en local

```bash
# 1. Instalar dependencias
npm install

# 2. (Opcional pero recomendado) configurar el numero de WhatsApp
cp .env.example .env.local
# edita .env.local y reemplaza NEXT_PUBLIC_WHATSAPP_PHONE por tu numero real

# 3. Levantar el servidor de desarrollo
npm run dev
# abre http://localhost:3000

# Build de produccion
npm run build

# Servir el build de produccion
npm start
```

## Como correr las pruebas

Las pruebas de la logica de la calculadora (`lib/grades.ts`) usan el runner nativo
de Node (`node --test`) ejecutado con `tsx`:

```bash
npm test
```

Cubren: promedio ponderado, limite de aprobacion en 4.0 (aprueba/reprueba),
calculo de la nota requerida, caso imposible (nota necesaria > 7.0) y caso ya
asegurado (nota necesaria <= 1.0).

## Donde se cambia el numero de WhatsApp

El numero se lee desde la variable de entorno **`NEXT_PUBLIC_WHATSAPP_PHONE`**.
Debe ir en **formato internacional, sin el signo `+` y sin espacios ni guiones**.
Ejemplo para Chile: `56912345678` (56 = codigo pais, 9 + numero movil).

Hay dos lugares relacionados:

1. **Variable de entorno (lo que debes configurar).**
   - En local: en `.env.local` (copiado desde `.env.example`).
   - En Vercel: en **Project Settings -> Environment Variables**, define
     `NEXT_PUBLIC_WHATSAPP_PHONE` con tu numero real y vuelve a desplegar.
2. **Fallback placeholder en el codigo.** En
   [`lib/whatsapp.ts`](lib/whatsapp.ts) la constante `WHATSAPP_PHONE` usa
   `56900000000` solo como respaldo cuando la variable de entorno no esta
   definida (marcado con el comentario `REEMPLAZAR con el numero real`). En
   produccion siempre debe primar la variable de entorno; el fallback existe
   para que la app no se rompa en desarrollo.

> Importante: `NEXT_PUBLIC_WHATSAPP_PHONE` se inyecta en tiempo de build. Si la
> cambias en Vercel, vuelve a desplegar para que tome efecto.

> Aviso en desarrollo: si la variable no esta definida y se usa el numero
> PLACEHOLDER, la app imprime una advertencia en consola (solo fuera de
> produccion) desde `warnIfPlaceholderPhone` en
> [`lib/whatsapp.ts`](lib/whatsapp.ts). Es un recordatorio barato para no
> publicar con el numero equivocado; no aparece en produccion.

## Como desplegar en Vercel

1. Sube este repositorio a GitHub/GitLab.
2. En [Vercel](https://vercel.com/new), importa el repositorio. Vercel detecta
   Next.js automaticamente (no requiere configuracion especial de build).
3. En **Environment Variables** agrega `NEXT_PUBLIC_WHATSAPP_PHONE` con tu
   numero real.
4. Deploy. Cada push a la rama de produccion genera un nuevo despliegue.

El build de produccion usado por Vercel es `npm run build`.


## Grilla Operativa (`/grilla`) e Instalacion en Cualquier PC

La ruta `/grilla` es el cockpit operativo diario de `@tuprofeindustrial` con:
- **🔍 Control de Calidad:** reproductor de video integrado, casilla de correcciones (copiar y pegar) y botón **`✅ Está listo`** persistente.
- **📂 Botón `Subir` portable:** abre la carpeta o archivo directo en Finder (macOS), Explorer (Windows) o gestor Linux usando rutas relativas a `os.homedir()` (`~/Documents/tuprofeindustrial/Publicar/...`), o `TPI_PUBLICAR_DIR`.
- **Copias en 1 clic:** botones `📸 IG`, `🎵 TT`, `📘 FB` y `📌 Pin` copian el texto exacto sin abrir pestañas.

### Pasos para instalar en cualquier PC nueva

```bash
git clone <url-del-repo> tuprofeindustrial-web
cd tuprofeindustrial-web
npm install
cp .env.example .env.local
# Configura en .env.local: NEXT_PUBLIC_WHATSAPP_PHONE, GRILLA_PIN y GRILLA_SESSION_SECRET
npm test
npm run build
npm run dev   # Puente local seguro: el script ya fuerza -H 127.0.0.1 --port 3000 (no expone la red Wi-Fi)
```

### Sincronización automática de Control de Calidad
Antes de hacer `git push` o correr `npm test`, el script `scripts/sync-qc-defaults.mjs` verifica `.qc-local-state.json` para que ningún video aprobado con `✅ Está listo` conserve `qcDefaultPending: true` en `app/grilla/grilla-data.ts`. Si alguno quedó pendiente, ejecuta `npm run sync-qc`.

### Sincronía instantánea móvil ↔ Mac (Upstash Redis / Vercel KV)
`/api/qc-state` usa automáticamente **Upstash Redis / Vercel KV** (capa gratuita) si existen `KV_REST_API_URL` + `KV_REST_API_TOKEN` (o `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`), y en local usa `.qc-local-state.json` como respaldo. Para activarlo en Vercel: **Project → Storage → Create Database → Upstash Redis** y redesplegar.

### Candado de `/api/qc-state` y `/api/open-finder`
`lib/grilla-api-guard.ts` es la única puerta de ambos:
- **Origin:** se rechaza con `403` cualquier origen que no sea `tuprofeindustrial-web.vercel.app`, `localhost` o `127.0.0.1` (el CORS por sí solo no impide que la petición se ejecute).
- **Sesión:** en Vercel (`process.env.VERCEL`) y con `GRILLA_PIN` definido, hay que llegar con la cookie firmada de `/grilla`; si no, `401`. La cookie se emite con `path: "/"` para que el cockpit del celular pueda escribir estado en Redis.
- **Puente local:** en el `npm run dev` de tu Mac la cookie cross-site nunca llega desde la versión publicada, así que ahí manda el `-H 127.0.0.1` (solo tu máquina escucha) y el filtro de Origin. Nunca abras el dev server a la red.

### Candado de `public/motor-assets/` (`proxy.ts`)
Los MP4, portadas y láminas que el reproductor de Control de Calidad descarga viven en `public/motor-assets/`, así que Next los servía sin pedir nada: bastaba adivinar la URL. `proxy.ts` (la convención de Next 16 que reemplaza a `middleware.ts`, que ya está deprecada) corre solo sobre `/motor-assets/:path*` y responde `401` cuando el deploy está en Vercel con `GRILLA_PIN` y la petición no trae la sesión vigente. En local (`npm run dev`) el archivo pasa de largo porque no existen `VERCEL` ni `GRILLA_PIN`, así que el reproductor no se rompe. Ojo: `proxy` siempre corre en Node y **no** acepta `export const runtime`.

