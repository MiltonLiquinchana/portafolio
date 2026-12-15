import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./ui/css/Global.css";

// Configuración de la fuente Inter con subconjuntos y variable CSS
const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
    display: "swap",
});

export const viewport: Viewport = {
    themeColor: "#0a0a0a",
};

/**
 * Metadatos globales de la aplicación para SEO y OpenGraph
 */
export const metadata: Metadata = {
    title: "Milton Liquinchana | Desarrollador Frontend / Full Stack",
    description:
        "Portafolio profesional de Milton Liquinchana — Desarrollador Frontend / Full Stack con 2 años de experiencia en equipos remotos (React, Next.js, Tailwind CSS, Node.js, Spring Boot y AWS). Cayambe, Ecuador.",
    keywords: [
        "Desarrollador Frontend",
        "Full Stack Developer",
        "Milton Liquinchana",
        "React",
        "Next.js",
        "Tailwind CSS",
        "TypeScript",
        "Node.js",
        "Spring Boot",
        "AWS",
        "Ecuador",
    ],
    authors: [{ name: "Milton Liquinchana", url: "mailto:100070nfelipe@gmail.com" }],
    openGraph: {
        title: "Milton Liquinchana | Desarrollador Frontend / Full Stack",
        description:
            "Desarrollador Frontend / Full Stack — React, Next.js, Tailwind CSS, Node.js, Spring Boot y CI/CD. Cayambe, Ecuador (Remoto).",
        type: "website",
        locale: "es_EC",
    },
};

/**
 * Componente RootLayout
 * 
 * Layout raíz que envuelve todas las páginas de la aplicación Next.js.
 * Configura la fuente global, idioma del documento y contenedores HTML base.
 * 
 * @param {Readonly<{ children: React.ReactNode }>} props - Hijos de la jerarquía de páginas
 * @returns {JSX.Element} Estructura HTML raíz.
 */
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" className={`${inter.variable} h-full`} style={{ colorScheme: "dark" }}>
            <body className="min-h-full">
                <a href="#main-content" className="skip-link">
                    Saltar al contenido principal
                </a>
                {children}
            </body>
        </html>
    );
}
