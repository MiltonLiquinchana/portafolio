"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface NavLinkItem {
    href: string;
    label: string;
}

const NAV_LINKS: NavLinkItem[] = [
    { href: "#about", label: "Sobre mí" },
    { href: "#stack", label: "Habilidades" },
    { href: "#projects", label: "Proyectos" },
    { href: "#experience", label: "Experiencia" },
    { href: "#contact", label: "Contacto" },
];

/**
 * Barra de navegación superior minimalista con soporte responsivo y cierre por teclado.
 */
export default function Navbar() {
    const [scrolled, setScrolled] = useState<boolean>(false);
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header
            role="banner"
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                transition: "background-color 0.25s ease, border-color 0.25s ease",
                backgroundColor: scrolled ? "rgba(246, 247, 249, 0.92)" : "var(--bg-primary)",
                borderBottom: scrolled ? "1px solid var(--border-subtle)" : "1px solid transparent",
                backdropFilter: scrolled ? "blur(10px)" : "none",
                WebkitBackdropFilter: scrolled ? "blur(10px)" : "none",
            }}
        >
            <div
                className="container"
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    height: "72px",
                }}
            >
                <Link
                    href="#hero"
                    aria-label="Inicio — Milton Liquinchana"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.65rem",
                        textDecoration: "none",
                        color: "var(--text-primary)",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        letterSpacing: "-0.02em",
                    }}
                >
                    <span
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "36px",
                            height: "36px",
                            borderRadius: "6px",
                            backgroundColor: "var(--text-primary)",
                            overflow: "hidden",
                        }}
                    >
                        <Image src="/logomflq.svg" alt="" width={28} height={28} priority />
                    </span>
                    <span>Milton Liquinchana</span>
                </Link>

                <nav
                    aria-label="Navegación principal"
                    style={{ display: "flex", gap: "2rem", alignItems: "center" }}
                    className="hidden-mobile"
                >
                    {NAV_LINKS.map(({ href, label }) => (
                        <Link key={href} href={href} className="nav-link">
                            {label}
                        </Link>
                    ))}
                    <Link
                        href="#contact"
                        className="btn-primary"
                        style={{ padding: "0.55rem 1.15rem", fontSize: "0.875rem" }}
                    >
                        Contactar
                    </Link>
                </nav>

                <button
                    type="button"
                    aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="show-mobile"
                    style={{
                        background: "transparent",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "6px",
                        cursor: "pointer",
                        padding: "0.5rem",
                        color: "var(--text-primary)",
                        display: "none",
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                        {menuOpen ? (
                            <>
                                <line x1="3" y1="3" x2="19" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <line x1="19" y1="3" x2="3" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </>
                        ) : (
                            <>
                                <line x1="3" y1="6" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </>
                        )}
                    </svg>
                </button>
            </div>

            {menuOpen && (
                <nav
                    id="mobile-menu"
                    aria-label="Menú móvil"
                    className="mobile-menu-panel"
                    style={{
                        backgroundColor: "var(--bg-surface)",
                        borderTop: "1px solid var(--border-subtle)",
                        borderBottom: "1px solid var(--border-subtle)",
                        padding: "1.5rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                        overscrollBehavior: "contain",
                    }}
                >
                    {NAV_LINKS.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={closeMenu}
                            className="nav-link"
                            style={{ fontSize: "1rem", paddingBlock: "0.25rem" }}
                        >
                            {label}
                        </Link>
                    ))}
                    <Link
                        href="#contact"
                        onClick={closeMenu}
                        className="btn-primary"
                        style={{ justifyContent: "center", marginTop: "0.5rem" }}
                    >
                        Contactar
                    </Link>
                </nav>
            )}
        </header>
    );
}
