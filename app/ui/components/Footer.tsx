import Link from "next/link";

/**
 * Componente Footer
 *
 * Pie de página minimalista con línea divisoria superior y copyright dinámico.
 */
export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer
            role="contentinfo"
            style={{
                borderTop: "1px solid var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
                padding: "2rem 0",
            }}
        >
            <div
                className="container"
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "1rem",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <Link
                        href="#hero"
                        aria-label="Volver al inicio"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "32px",
                            height: "32px",
                            backgroundColor: "var(--text-primary)",
                            borderRadius: "6px",
                            fontWeight: 700,
                            fontSize: "0.75rem",
                            color: "#ffffff",
                            textDecoration: "none",
                            flexShrink: 0,
                        }}
                    >
                        ML
                    </Link>
                    <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                        © {year} Milton Liquinchana. Todos los derechos reservados.
                    </p>
                </div>

                <p style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
                    Cayambe, Ecuador — Disponible para trabajo remoto
                </p>
            </div>
        </footer>
    );
}
