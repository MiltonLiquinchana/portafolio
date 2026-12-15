interface ExperienceItem {
    company: string;
    role: string;
    period: string;
    type: string;
    description: string[];
}

const EXPERIENCE: ExperienceItem[] = [
    {
        company: "CreaTuImagenDigital",
        role: "Desarrollador Full Stack",
        period: "Oct 2023 — Nov 2025",
        type: "Área de TI (Remoto - México)",
        description: [
            "Sistema médico de gestión hospitalaria Auna (auna.pe): desarrollé la API REST con Node.js, Express y TypeScript sobre arquitectura Serverless en AWS con DynamoDB, y automaticé el envío de correos mediante colas SQS y funciones Lambda.",
            "Plataforma web con microservicios Kinesdelmundo (kinesdelmundo.com): implementé las interfaces a partir de diseños de Figma (HTML, CSS, SCSS y JavaScript) y desarrollé y refactoricé microservicios con Spring Boot, documentados con OpenAPI/Swagger.",
            "Gestioné despliegues con Docker, Kubernetes y Jenkins, y documenté especificaciones técnicas en Jira.",
        ],
    },
    {
        company: "INT Nelson Torres",
        role: "Administrador Web (Pasante)",
        period: "Jun 2019 — Nov 2019",
        type: "Pasantía",
        description: [
            "Configuré y administré la página web informativa de la institución utilizando herramientas CMS, manteniendo a la comunidad informada sobre las actividades realizadas.",
        ],
    },
];

/**
 * Componente ExperienceSection
 *
 * Presenta la trayectoria profesional en formato editorial con filetes divisorios.
 */
export default function ExperienceSection() {
    return (
        <section
            id="experience"
            aria-labelledby="experience-heading"
            className="section-wrapper"
        >
            <div className="container">
                <div className="editorial-grid">
                    <div className="editorial-rail">
                        <p className="section-kicker">Experiencia laboral</p>
                        <h2 id="experience-heading" className="heading-lg" style={{ marginBottom: "1rem" }}>
                            Trayectoria profesional
                        </h2>
                        <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                            Dos años de desarrollo remoto en sistemas médicos, plataformas web
                            con microservicios y administración de portales institucionales.
                        </p>
                    </div>

                    <div className="editorial-main" style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
                        {EXPERIENCE.map((exp) => (
                            <article
                                key={exp.company}
                                style={{
                                    borderLeft: "2px solid var(--border-strong)",
                                    paddingLeft: "1.75rem",
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "baseline",
                                        flexWrap: "wrap",
                                        gap: "0.5rem 1.5rem",
                                        marginBottom: "1rem",
                                    }}
                                >
                                    <div>
                                        <h3
                                            style={{
                                                fontFamily: "var(--font-display-family)",
                                                fontSize: "1.35rem",
                                                fontWeight: 600,
                                                color: "var(--text-primary)",
                                            }}
                                        >
                                            {exp.role}
                                        </h3>
                                        <p style={{ fontWeight: 600, color: "var(--accent-primary)", fontSize: "0.95rem" }}>
                                            {exp.company}
                                        </p>
                                    </div>

                                    <div style={{ textAlign: "left" }}>
                                        <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)", fontVariantNumeric: "tabular-nums" }}>
                                            {exp.period}
                                        </p>
                                        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                                            {exp.type}
                                        </p>
                                    </div>
                                </div>

                                <ul
                                    className="prose-measure"
                                    style={{
                                        listStyle: "none",
                                        padding: 0,
                                        margin: 0,
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "0.65rem",
                                    }}
                                >
                                    {exp.description.map((item) => (
                                        <li
                                            key={item}
                                            style={{
                                                display: "flex",
                                                alignItems: "flex-start",
                                                gap: "0.65rem",
                                                fontSize: "0.94rem",
                                                color: "var(--text-secondary)",
                                                lineHeight: 1.7,
                                            }}
                                        >
                                            <span
                                                aria-hidden="true"
                                                style={{
                                                    width: "5px",
                                                    height: "5px",
                                                    borderRadius: "50%",
                                                    backgroundColor: "var(--accent-primary)",
                                                    marginTop: "10px",
                                                    flexShrink: 0,
                                                }}
                                            />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
