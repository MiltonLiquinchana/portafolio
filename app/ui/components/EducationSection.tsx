interface EducationItem {
    title: string;
    institution: string;
    period: string;
}

interface CourseItem {
    title: string;
    institution: string;
    details: string;
}

const EDUCATION: EducationItem[] = [
    {
        title: "Tecnólogo Superior en Desarrollo de Software",
        institution: "Instituto Tecnológico Superior Nelson Torres",
        period: "2020",
    },
];

const COURSES: CourseItem[] = [
    {
        title: "DevOps Integral",
        institution: "Udemy",
        details: "Docker, Kubernetes, Jenkins, GitFlow CI/CD",
    },
];

/**
 * Componente EducationSection
 *
 * Muestra formación académica y capacitación continua en estructura editorial de dos columnas.
 */
export default function EducationSection() {
    return (
        <section
            id="education"
            aria-labelledby="education-heading"
            className="section-wrapper"
        >
            <div className="container">
                <div className="editorial-grid">
                    <div className="editorial-rail">
                        <p className="section-kicker">Formación</p>
                        <h2 id="education-heading" className="heading-lg">
                            Educación y capacitaciones
                        </h2>
                    </div>

                    <div
                        className="editorial-main"
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                            gap: "1.5rem",
                        }}
                    >
                        {EDUCATION.map((item) => (
                            <article key={item.title} className="surface-card" style={{ padding: "1.75rem" }}>
                                <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--accent-primary)", marginBottom: "0.5rem" }}>
                                    Educación formal
                                </p>
                                <h3 className="heading-sm" style={{ marginBottom: "0.4rem" }}>
                                    {item.title}
                                </h3>
                                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "0.35rem" }}>
                                    {item.institution}
                                </p>
                                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", fontVariantNumeric: "tabular-nums" }}>
                                    Titulación: {item.period}
                                </p>
                            </article>
                        ))}

                        {COURSES.map((course) => (
                            <article key={course.title} className="surface-card" style={{ padding: "1.75rem" }}>
                                <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--accent-primary)", marginBottom: "0.5rem" }}>
                                    Capacitación
                                </p>
                                <h3 className="heading-sm" style={{ marginBottom: "0.4rem" }}>
                                    {course.title}
                                </h3>
                                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "0.35rem" }}>
                                    {course.institution}
                                </p>
                                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                                    {course.details}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
