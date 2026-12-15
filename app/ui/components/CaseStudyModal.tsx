"use client";

import { useEffect, useRef, useState } from "react";

export interface CaseStudyDetail {
    context: string;
    architecture: string[];
    outcome: string;
}

export interface CaseStudyProject {
    title: string;
    type: string;
    description: string;
    stack: string[];
    caseStudy: CaseStudyDetail;
    links?: { url: string; label: string }[];
    statusNote?: string;
}

interface CaseStudyButtonProps {
    project: CaseStudyProject;
}

/**
 * Componente CaseStudyButton
 *
 * Disparador y diálogo modal accesible para abrir el caso de estudio de un proyecto.
 * Implementa transiciones interruptibles (entrada 240ms --ease-out, salida 180ms --ease-out),
 * cierre por Escape/backdrop y retorno automático del foco al disparador.
 */
export default function CaseStudyButton({ project }: Readonly<CaseStudyButtonProps>) {
    const [mounted, setMounted] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const closeButtonRef = useRef<HTMLButtonElement | null>(null);
    const unmountTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleOpen = () => {
        if (unmountTimerRef.current) {
            clearTimeout(unmountTimerRef.current);
            unmountTimerRef.current = null;
        }
        setMounted(true);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        unmountTimerRef.current = setTimeout(() => {
            setMounted(false);
            triggerRef.current?.focus();
        }, 180);
    };

    useEffect(() => {
        if (!open) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                handleClose();
            }
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    useEffect(() => {
        return () => {
            if (unmountTimerRef.current) {
                clearTimeout(unmountTimerRef.current);
            }
        };
    }, []);

    const dialogTitleId = `case-study-title-${project.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`;

    return (
        <>
            <button
                ref={triggerRef}
                type="button"
                onClick={handleOpen}
                className="case-study-trigger"
                aria-haspopup="dialog"
                aria-expanded={open}
            >
                Ver caso de estudio
            </button>

            {mounted && (
                <div
                    className="case-study-backdrop"
                    data-state={open ? "open" : "closed"}
                >
                    <button
                        type="button"
                        aria-label="Cerrar caso de estudio"
                        tabIndex={-1}
                        className="case-study-backdrop-hit"
                        onClick={handleClose}
                    />
                    <dialog
                        open
                        aria-modal="true"
                        aria-labelledby={dialogTitleId}
                        className="case-study-dialog"
                        data-state={open ? "open" : "closed"}
                    >
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "flex-start",
                                gap: "1rem",
                                marginBottom: "1.25rem",
                            }}
                        >
                            <div>
                                <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--accent-primary)", marginBottom: "0.35rem" }}>
                                    {project.type}
                                </p>
                                <h3
                                    id={dialogTitleId}
                                    style={{
                                        fontFamily: "var(--font-display-family)",
                                        fontSize: "1.6rem",
                                        fontWeight: 600,
                                        letterSpacing: "-0.02em",
                                        color: "var(--text-primary)",
                                    }}
                                >
                                    {project.title}
                                </h3>
                            </div>

                            <button
                                ref={closeButtonRef}
                                type="button"
                                onClick={handleClose}
                                aria-label="Cerrar caso de estudio"
                                className="case-study-trigger"
                                style={{ padding: "0.45rem 0.65rem", flexShrink: 0 }}
                            >
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                    <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                                </svg>
                            </button>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                            <div>
                                <h4 className="heading-sm" style={{ fontSize: "0.92rem", marginBottom: "0.45rem" }}>
                                    Contexto y objetivo
                                </h4>
                                <p style={{ fontSize: "0.94rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                                    {project.caseStudy.context}
                                </p>
                            </div>

                            <div>
                                <h4 className="heading-sm" style={{ fontSize: "0.92rem", marginBottom: "0.55rem" }}>
                                    Arquitectura y decisiones técnicas
                                </h4>
                                <ul
                                    style={{
                                        listStyle: "none",
                                        padding: 0,
                                        margin: 0,
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "0.5rem",
                                    }}
                                >
                                    {project.caseStudy.architecture.map((item) => (
                                        <li
                                            key={item}
                                            style={{
                                                display: "flex",
                                                alignItems: "flex-start",
                                                gap: "0.6rem",
                                                fontSize: "0.9rem",
                                                color: "var(--text-secondary)",
                                                lineHeight: 1.65,
                                            }}
                                        >
                                            <span
                                                aria-hidden="true"
                                                style={{
                                                    width: "5px",
                                                    height: "5px",
                                                    borderRadius: "50%",
                                                    backgroundColor: "var(--accent-primary)",
                                                    marginTop: "9px",
                                                    flexShrink: 0,
                                                }}
                                            />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="heading-sm" style={{ fontSize: "0.92rem", marginBottom: "0.45rem" }}>
                                    Resultado y estado
                                </h4>
                                <p style={{ fontSize: "0.94rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                                    {project.caseStudy.outcome}
                                </p>
                            </div>

                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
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
                                    paddingTop: "1.1rem",
                                }}
                            >
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem" }}>
                                    {project.links?.map((link) => (
                                        <a
                                            key={link.url}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Visitar ${link.label}`}
                                            className="project-link"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                </div>
                                {project.statusNote && (
                                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                                        {project.statusNote}
                                    </span>
                                )}
                            </div>
                        </div>
                    </dialog>
                </div>
            )}
        </>
    );
}
