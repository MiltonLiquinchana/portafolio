import Link from "next/link";

/**
 * Componente HeroSection
 *
 * Apertura editorial asimétrica en grilla de 12 columnas:
 * - Columna principal (izq.): Titular tipográfico de carácter, rol y acciones principales.
 * - Columna lateral desplazada (der.): Ficha técnica de disponibilidad, ubicación y foco.
 */
export default function HeroSection() {
    return (
        <section
            id="hero"
            aria-label="Presentación"
            style={{
                paddingTop: "clamp(7rem, 14vw, 10.5rem)",
                paddingBottom: "clamp(4.5rem, 9vw, 7.5rem)",
            }}
        >
            <div className="container">
                <div className="editorial-grid">
                    {/* Bloque principal izquierdo (cols 1-7 en desktop) */}
                    <div
                        className="hero-animated"
                        style={{
                            gridColumn: "span 12",
                            animation: "hero-fade-in 0.6s ease-out both",
                        }}
                    >
                        <div className="grid grid-cols-12 gap-y-12 md:gap-x-10 items-start">
                            <div className="col-span-12 lg:col-span-7">
                                <p className="section-kicker">
                                    Desarrollador Frontend / Full Stack
                                </p>

                                <h1
                                    className="heading-xl"
                                    style={{ marginBottom: "1.75rem" }}
                                >
                                    Interfaces claras, arquitectura sólida y código en producción.
                                </h1>

                                <p
                                    className="prose-measure"
                                    style={{
                                        fontSize: "clamp(1.02rem, 1.8vw, 1.15rem)",
                                        color: "var(--text-secondary)",
                                        lineHeight: 1.75,
                                        marginBottom: "2.25rem",
                                    }}
                                >
                                    Soy Milton Liquinchana, desarrollador web con 2 años de experiencia
                                    en equipos remotos. Transformo diseños de Figma en productos con
                                    React, Next.js y Tailwind CSS, respaldados por APIs en Node.js,
                                    Spring Boot y AWS.
                                </p>

                                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem" }}>
                                    <Link href="#projects" className="btn-primary">
                                        Explorar proyectos
                                    </Link>
                                    <Link href="#contact" className="btn-secondary">
                                        Iniciar conversación
                                    </Link>
                                </div>
                            </div>

                            {/* Ficha asimétrica desplazada hacia abajo (cols 9-12 en desktop) */}
                            <aside
                                aria-label="Resumen rápido de disponibilidad"
                                className="col-span-12 lg:col-span-4 lg:col-start-9 lg:mt-16 surface-card"
                                style={{ padding: "1.75rem" }}
                            >
                                <div
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: "0.5rem",
                                        padding: "0.3rem 0.7rem",
                                        borderRadius: "4px",
                                        backgroundColor: "var(--status-soft)",
                                        color: "var(--status-ok)",
                                        fontSize: "0.8rem",
                                        fontWeight: 600,
                                        marginBottom: "1.5rem",
                                    }}
                                >
                                    <span
                                        aria-hidden="true"
                                        style={{
                                            width: "7px",
                                            height: "7px",
                                            borderRadius: "50%",
                                            backgroundColor: "var(--status-ok)",
                                        }}
                                    />
                                    Disponibilidad inmediata
                                </div>

                                <dl
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "1rem",
                                        margin: 0,
                                    }}
                                >
                                    <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "0.85rem" }}>
                                        <dt style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                                            Ubicación y modalidad
                                        </dt>
                                        <dd style={{ margin: 0, fontSize: "0.92rem", fontWeight: 600, color: "var(--text-primary)" }}>
                                            Cayambe, Ecuador (Remoto)
                                        </dd>
                                    </div>

                                    <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "0.85rem" }}>
                                        <dt style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                                            Foco principal
                                        </dt>
                                        <dd style={{ margin: 0, fontSize: "0.92rem", fontWeight: 600, color: "var(--text-primary)" }}>
                                            React, Next.js, Tailwind CSS
                                        </dd>
                                    </div>

                                    <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "0.85rem" }}>
                                        <dt style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                                            Código abierto y perfil
                                        </dt>
                                        <dd style={{ margin: "0.2rem 0 0" }}>
                                            <a
                                                href="https://github.com/MiltonLiquinchana"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="project-link"
                                            >
                                                github.com/MiltonLiquinchana
                                            </a>
                                        </dd>
                                    </div>
                                </dl>
                            </aside>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
