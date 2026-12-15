interface HighlightItem {
    value: string;
    label: string;
}

const HIGHLIGHTS: HighlightItem[] = [
    { value: "2 años", label: "Experiencia en equipos remotos" },
    { value: "Frontend + API", label: "React, Next.js, Node.js y Spring Boot" },
    { value: "Intermedio", label: "Nivel de inglés técnico" },
];

/**
 * Componente AboutSection
 *
 * Sección editorial asimétrica con narrativa profesional y métricas tipográficas.
 */
export default function AboutSection() {
    return (
        <section
            id="about"
            aria-labelledby="about-heading"
            className="section-wrapper"
        >
            <div className="container">
                <div className="editorial-grid">
                    <div className="editorial-rail">
                        <p className="section-kicker">Perfil profesional</p>
                        <h2 id="about-heading" className="heading-lg">
                            Construcción web con criterio de producto
                        </h2>
                    </div>

                    <div className="editorial-main">
                        <div className="prose-measure" style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "3rem" }}>
                            <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: 1.8 }}>
                                Soy Tecnólogo Superior en Desarrollo de Software con 2 años de experiencia
                                colaborando en equipos remotos. Mi enfoque principal está en el frontend
                                moderno con React, Next.js y Tailwind CSS, cuidando tanto la fidelidad visual
                                desde Figma como el rendimiento y la accesibilidad.
                            </p>
                            <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: 1.8 }}>
                                En backend y nube he desarrollado APIs REST y microservicios con Node.js
                                (Express), TypeScript, Java y Spring Boot, trabajando con MySQL, SQL Server,
                                Oracle PL/SQL y DynamoDB, además de arquitectura Serverless en AWS (Lambda, SQS)
                                y flujos CI/CD con Docker, Kubernetes y Jenkins.
                            </p>
                            <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: 1.8 }}>
                                Integro autenticación con Clerk y automatización del flujo de desarrollo
                                asistido por IA con Google Antigravity IDE y VS Code, manteniendo estándares
                                claros de arquitectura y pruebas.
                            </p>
                        </div>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                                gap: "1.5rem",
                                borderTop: "1px solid var(--border-subtle)",
                                paddingTop: "2rem",
                            }}
                        >
                            {HIGHLIGHTS.map(({ value, label }) => (
                                <div key={label}>
                                    <p
                                        style={{
                                            fontFamily: "var(--font-display-family)",
                                            fontSize: "1.75rem",
                                            fontWeight: 600,
                                            color: "var(--text-primary)",
                                            marginBottom: "0.25rem",
                                            fontVariantNumeric: "tabular-nums",
                                        }}
                                    >
                                        {value}
                                    </p>
                                    <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                                        {label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
