import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cockpit Operativo · @tuprofeindustrial",
  description:
    "Panel interno de programación semanal, seguimiento y Tutorías personalizadas de Matemática, Física e Ingeniería.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Grilla TPI",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function GrillaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
