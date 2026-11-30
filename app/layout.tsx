import type { Metadata } from "next";
import Script from "next/script";
import { Sora, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

/*
 * TYPOGRAPHY — deliberate, non-Inter pairing (see rationale in app/globals.css):
 *  - Sora (display): geometric, slightly futuristic face for headings + wordmark.
 *    Signals "modern + innovative" without resorting to Inter/Geist defaults.
 *  - IBM Plex Sans (body): engineered, scientific-heritage sans; highly legible
 *    at 16px/1.5 and a natural companion to Sora for the engineering story.
 *  - IBM Plex Mono: numeric/calculator contexts, reinforcing the technical tone.
 * All three are loaded with display: "swap" to avoid blocking render.
 */
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title:
    "TuProfeIndustrial | Tutorías de Matemáticas, Física e Ingeniería en Chile",
  description:
    "Ingeniero Industrial, Docente e Innovador con IA. Tutorías personalizadas a domicilio en Santiago y online en todo Chile: Matemáticas, Física e Ingeniería, Programa de Nivelación de Contenidos, Programa PAES M1/M2 y Programa Intensivo de Ingeniería. Agenda por WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${sora.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Script
          id="metricool-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"6d110f2718a3f4f1719231b310051097"})});`,
          }}
        />
      </body>
    </html>
  );
}
