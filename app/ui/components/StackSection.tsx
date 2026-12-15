interface TechItem {
    name: string;
}

interface TechGroup {
    category: string;
    items: TechItem[];
}

const TECH_GROUPS: TechGroup[] = [
    {
        category: "Frontend",
        items: [
            { name: "React" },
            { name: "Next.js" },
            { name: "Tailwind CSS" },
            { name: "TypeScript" },
            { name: "JavaScript" },
            { name: "HTML" },
            { name: "CSS / SCSS" },
            { name: "Figma" },
            { name: "Bootstrap" },
        ],
    },
    {
        category: "Backend",
        items: [
            { name: "Node.js (Express)" },
            { name: "Spring Boot" },
            { name: "Java" },
            { name: "APIs REST" },
            { name: "Microservicios" },
        ],
    },
    {
        category: "Bases de Datos",
        items: [
            { name: "MySQL" },
            { name: "SQL Server" },
            { name: "Oracle PL/SQL" },
            { name: "DynamoDB" },
        ],
    },
    {
        category: "Herramientas & Cloud",
        items: [
            { name: "Git" },
            { name: "GitHub / GitLab" },
            { name: "AWS (Lambda, SQS)" },
            { name: "Docker" },
            { name: "Kubernetes" },
            { name: "Jenkins" },
            { name: "Jira" },
            { name: "Linux (básico)" },
        ],
    },
    {
        category: "Otros",
        items: [
            { name: "Desarrollo móvil" },
            { name: "Clerk" },
            { name: "VS Code" },
            { name: "Google Antigravity IDE" },
            { name: "OpenAPI / Swagger" },
        ],
    },
];

/**
 * Componente StackSection
 *
 * Muestra las competencias técnicas organizadas en bloques limpios con filetes arquitectónicos.
 */
export default function StackSection() {
    return (
        <section
            id="stack"
            aria-labelledby="stack-heading"
            className="section-wrapper"
        >
            <div className="container">
                <div className="editorial-grid">
                    <div className="editorial-rail">
                        <p className="section-kicker">Habilidades</p>
                        <h2 id="stack-heading" className="heading-lg" style={{ marginBottom: "1rem" }}>
                            Stack técnico y herramientas
                        </h2>
                        <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                            Tecnologías utilizadas en producción para construir interfaces,
                            servicios backend y despliegues automatizados.
                        </p>
                    </div>

                    <div className="editorial-main">
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                                gap: "2rem 2.5rem",
                            }}
                        >
                            {TECH_GROUPS.map(({ category, items }) => (
                                <article
                                    key={category}
                                    style={{
                                        borderTop: "2px solid var(--text-primary)",
                                        paddingTop: "1.25rem",
                                    }}
                                >
                                    <h3 className="heading-sm" style={{ marginBottom: "1rem" }}>
                                        {category}
                                    </h3>
                                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                                        {items.map(({ name }) => (
                                            <span key={name} className="tech-badge">
                                                {name}
                                            </span>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
