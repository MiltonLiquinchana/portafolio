import CaseStudyButton, { type CaseStudyDetail } from "./CaseStudyModal";

interface LinkDef {
    url: string;
    label: string;
}

interface Project {
    title: string;
    description: string;
    stack: string[];
    highlights: string[];
    type: string;
    caseStudy: CaseStudyDetail;
    links?: LinkDef[];
    statusNote?: string;
}

const PROJECTS: Project[] = [
    {
        title: "AquaSanIsidro (Proyecto Full Stack)",
        type: "En desarrollo — Repo Privado",
        description:
            "Frontend con Next.js y Tailwind CSS, autenticación con Clerk y backend de microservicios en Spring Boot con MySQL (procedimientos almacenados y triggers).",
        stack: ["Next.js", "Tailwind CSS", "Clerk", "Spring Boot", "MySQL", "Docker", "Kubernetes", "Jenkins"],
        highlights: [
            "Autenticación y gestión de sesiones integrada con Clerk",
            "Microservicios Spring Boot con procedimientos almacenados y triggers en MySQL",
            "CI/CD con Jenkins, Docker y Kubernetes (Minikube) mediante webhooks de GitHub",
        ],
        caseStudy: {
            context:
                "Digitalizar el control de lecturas de medidores, facturación mensual y cobranza de agua potable, separando la interfaz web de los microservicios transaccionales.",
            architecture: [
                "Frontend en Next.js y Tailwind CSS con gestión de sesiones y roles protegida mediante Clerk.",
                "Microservicios en Spring Boot conectados a MySQL con procedimientos almacenados y triggers para garantizar consistencia en facturación.",
                "Pipeline automatizado con webhooks de GitHub hacia Jenkins, empaquetado en Docker y despliegue en Kubernetes (Minikube).",
            ],
            outcome:
                "Demo frontend desplegada en Vercel y pipeline backend en desarrollo activo dentro de repositorio privado.",
        },
        links: [{ url: "https://aqua-app-front-xi.vercel.app", label: "Ver demo" }],
        statusNote: "Repositorio privado de la organización",
    },
    {
        title: "Portafolio Personal",
        type: "En desarrollo activo",
        description:
            "Sitio web desarrollado con Next.js y Tailwind CSS, desplegado en Vercel con Clean Architecture, Redux Toolkit y API de contacto integrada.",
        stack: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Redux Toolkit", "SASS", "Vitest"],
        highlights: [
            "Arquitectura limpia por capas (UI, Controller, Service, Repository)",
            "Pruebas unitarias con Vitest y control de calidad con SonarQube",
            "Indexado con Knowledge Graph (Graphify)",
        ],
        caseStudy: {
            context:
                "Diseñar un portafolio personal que sirva tanto de carta de presentación profesional como de referencia práctica de Clean Architecture en Next.js.",
            architecture: [
                "Separación estricta UI → ContactController → ContactService → ResendContactRepository con manejo centralizado de errores.",
                "Diseño editorial asimétrico en 12 columnas con Fraunces + Plus Jakarta Sans, tokens SCSS y soporte completo de accesibilidad.",
                "Verificación continua con Vitest, análisis estático en SonarQube y grafo de dependencias con Graphify.",
            ],
            outcome:
                "En desarrollo activo y desplegado en Vercel con integración continua.",
        },
        links: [
            { url: "https://portafolio-beige-mu-88.vercel.app", label: "Ver sitio" },
            { url: "https://github.com/MiltonLiquinchana/portafolio", label: "Ver en GitHub" },
        ],
    },
    {
        title: "dotagents-kit",
        type: "Open Source — Licencia MIT",
        description:
            "Kit de herramientas para agentes de IA de programación, automatizando flujos de trabajo locales para proyectos en Next.js, Spring Boot y MySQL.",
        stack: ["AI Agents", "Next.js", "Spring Boot", "MySQL", "MIT License"],
        highlights: [
            "Automatización de flujos de trabajo locales para desarrollo asistido por IA",
            "Soporte para arquitecturas en Next.js, Spring Boot y MySQL",
            "Proyecto Open Source en desarrollo activo bajo licencia MIT",
        ],
        caseStudy: {
            context:
                "Estandarizar flujos de trabajo reproducibles para agentes de programación con IA en proyectos reales de Next.js, Spring Boot y MySQL.",
            architecture: [
                "Conjunto modular de skills, reglas de arquitectura y gates de calidad pre-commit.",
                "Integración con análisis estático (SonarQube) y grafos de conocimiento locales para evitar lecturas innecesarias de contexto.",
                "Distribución abierta bajo licencia MIT para adopción directa en repositorios locales.",
            ],
            outcome:
                "Repositorio Open Source activo en GitHub utilizado para orquestar el desarrollo de este portafolio y proyectos asociados.",
        },
        links: [{ url: "https://github.com/MiltonLiquinchana/dotagents-kit", label: "Ver en GitHub" }],
    },
];

function ExternalLinkIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
                d="M2.5 11.5L11.5 2.5M11.5 2.5H7M11.5 2.5V7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

/**
 * Componente ProjectsSection
 *
 * Server Component con distribución asimétrica: proyecto principal a ancho completo
 * seguido de una grilla secundaria de dos columnas.
 */
export default function ProjectsSection() {
    const [featuredProject, ...secondaryProjects] = PROJECTS;

    const renderCard = (project: Project, isFeatured: boolean) => (
        <article
            key={project.title}
            className="surface-card"
            style={{
                padding: isFeatured ? "2.25rem" : "1.75rem",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                borderTop: isFeatured ? "3px solid var(--accent-primary)" : undefined,
            }}
        >
            <p
                style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: "var(--accent-primary)",
                    marginBottom: "0.6rem",
                }}
            >
                {project.type}
            </p>

            <h3
                style={{
                    fontFamily: "var(--font-display-family)",
                    fontSize: isFeatured ? "1.65rem" : "1.25rem",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: "var(--text-primary)",
                    marginBottom: "0.75rem",
                }}
            >
                {project.title}
            </h3>

            <p
                className="prose-measure"
                style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                    marginBottom: "1.25rem",
                }}
            >
                {project.description}
            </p>

            <ul
                style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0 0 1.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.45rem",
                    flex: 1,
                }}
            >
                {project.highlights.map((h) => (
                    <li
                        key={h}
                        style={{
                            fontSize: "0.86rem",
                            color: "var(--text-secondary)",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.55rem",
                        }}
                    >
                        <span
                            aria-hidden="true"
                            style={{
                                width: "5px",
                                height: "5px",
                                borderRadius: "50%",
                                backgroundColor: "var(--accent-primary)",
                                marginTop: "8px",
                                flexShrink: 0,
                            }}
                        />
                        {h}
                    </li>
                ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.5rem" }}>
                {project.stack.map((tech) => (
                    <span key={tech} className="tech-badge">
                        {tech}
                    </span>
                ))}
            </div>

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                    borderTop: "1px solid var(--border-subtle)",
                    paddingTop: "1rem",
                }}
            >
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem 1.25rem" }}>
                    <CaseStudyButton project={project} />
                    {project.links?.map((link) => (
                        <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visitar ${link.label}`}
                            className="project-link"
                        >
                            <ExternalLinkIcon />
                            {link.label}
                        </a>
                    ))}
                </div>

                {project.statusNote && (
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                        {project.statusNote}
                    </span>
                )}
            </div>
        </article>
    );

    return (
        <section
            id="projects"
            aria-labelledby="projects-heading"
            className="section-wrapper"
        >
            <div className="container">
                <div className="editorial-grid">
                    <div className="editorial-rail">
                        <p className="section-kicker">Proyectos</p>
                        <h2 id="projects-heading" className="heading-lg" style={{ marginBottom: "1rem" }}>
                            Trabajo seleccionado
                        </h2>
                        <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                            Aplicaciones web, microservicios y herramientas open source construidas
                            con React, Next.js, Tailwind CSS y Spring Boot.
                        </p>
                    </div>

                    <div className="editorial-main" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                        {renderCard(featuredProject, true)}

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                                gap: "1.5rem",
                            }}
                        >
                            {secondaryProjects.map((project) => renderCard(project, false))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
