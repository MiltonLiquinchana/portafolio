import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./ui/css/Global.css";

const fraunces = Fraunces({
    variable: "--font-display",
    subsets: ["latin"],
    display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
    variable: "--font-sans",
    subsets: ["latin"],
    display: "swap",
});

export const viewport: Viewport = {
    themeColor: "#f6f7f9",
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
 * Configura las fuentes tipográficas editoriales, idioma y contenedor base.
 */
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="es"
            className={`${fraunces.variable} ${jakarta.variable} h-full`}
            style={{ colorScheme: "light" }}
        >
            <body className="min-h-full">
                <a href="#main-content" className="skip-link">
                    Saltar al contenido principal
                </a>
                {children}
            </body>
        </html>
    );
}
