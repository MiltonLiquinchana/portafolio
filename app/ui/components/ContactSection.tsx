"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { ContactControllerInterface } from "@/controllers/ContactControllerInterface";
import { ContactController } from "@/controllers/ContactController";
import { SUCCESS_TOAST_CONFIG, ERROR_TOAST_CONFIG } from "@/utils/ToastConfiguration";
import { SOCIAL_LINKS } from "@/utils/constant/SocialLink";

interface FormState {
    name: string;
    email: string;
    message: string;
}

/**
 * Valida formato básico de correo electrónico sin backtracking superlineal.
 */
function isValidEmail(email: string): boolean {
    const trimmed = email.trim();
    const atIndex = trimmed.indexOf("@");
    const dotIndex = trimmed.lastIndexOf(".");
    return (
        atIndex > 0 &&
        dotIndex > atIndex + 1 &&
        dotIndex < trimmed.length - 1 &&
        !trimmed.includes(" ")
    );
}

/**
 * Componente ContactSection
 *
 * Interfaz de contacto con Clean Architecture (ContactController vía useRef + useEffect)
 * y validación inline accesible por campo.
 */
export default function ContactSection() {
    const [form, setForm] = useState<FormState>({
        name: "",
        email: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState<boolean>(false);
    const [sending, setSending] = useState<boolean>(false);
    const [errors, setErrors] = useState<Partial<FormState>>({});

    const controladorContact = useRef<ContactControllerInterface | null>(null);

    useEffect(() => {
        const mostrarMensajeError = (mensajeError: string) =>
            toast.error(mensajeError, ERROR_TOAST_CONFIG);
        controladorContact.current ??= new ContactController(mostrarMensajeError);
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setForm((prevForm) => ({
            ...prevForm,
            [name]: value,
        }));
        if (errors[name as keyof FormState]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!controladorContact.current) {
            return;
        }

        const nextErrors: Partial<FormState> = {};
        if (!form.name.trim()) nextErrors.name = "Ingresa tu nombre completo.";
        if (!form.email.trim()) {
            nextErrors.email = "Ingresa tu correo electrónico.";
        } else if (!isValidEmail(form.email)) {
            nextErrors.email = "Ingresa un correo electrónico válido.";
        }
        if (!form.message.trim()) nextErrors.message = "Cuéntame brevemente sobre tu proyecto.";

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            const firstInvalid = Object.keys(nextErrors)[0];
            document.getElementById(`contact-${firstInvalid}`)?.focus();
            toast.error("Por favor, revisa los campos marcados", ERROR_TOAST_CONFIG);
            return;
        }
        setErrors({});

        setSending(true);
        const response = await controladorContact.current.sendMessage(form);

        if (response.success) {
            setSubmitted(true);
            setForm({ name: "", email: "", message: "" });
            toast.success("¡Mensaje enviado con éxito!", SUCCESS_TOAST_CONFIG);
        } else {
            toast.error("No se pudo enviar el mensaje. Intenta nuevamente.", ERROR_TOAST_CONFIG);
        }

        setSending(false);
    };

    const handleReset = () => {
        setSubmitted(false);
    };

    return (
        <section
            id="contact"
            aria-labelledby="contact-heading"
            className="section-wrapper"
        >
            <div className="container">
                <div className="editorial-grid">
                    {/* Rail izquierdo: encabezado y medios directos */}
                    <div className="editorial-rail">
                        <p className="section-kicker">Contacto</p>
                        <h2 id="contact-heading" className="heading-lg" style={{ marginBottom: "1rem" }}>
                            Hablemos de tu próximo proyecto
                        </h2>
                        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "2rem" }}>
                            Disponible de forma inmediata para equipos remotos o proyectos freelance.
                            Escríbeme por el formulario o directamente por mis canales.
                        </p>

                        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                            {SOCIAL_LINKS.map(({ label, href, value, icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={`Contactar por ${label}: ${value}`}
                                    target={href.startsWith("mailto") || href.startsWith("tel") ? undefined : "_blank"}
                                    rel={href.startsWith("mailto") || href.startsWith("tel") ? undefined : "noopener noreferrer"}
                                    className="surface-card"
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.9rem",
                                        padding: "1rem 1.15rem",
                                        textDecoration: "none",
                                        color: "inherit",
                                    }}
                                >
                                    <span style={{ color: "var(--accent-primary)", display: "inline-flex", flexShrink: 0 }}>
                                        {icon}
                                    </span>
                                    <div style={{ minWidth: 0 }}>
                                        <p style={{ fontWeight: 600, fontSize: "0.82rem", color: "var(--text-muted)" }}>
                                            {label}
                                        </p>
                                        <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)", wordBreak: "break-word" }}>
                                            {value}
                                        </p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Columna derecha: formulario */}
                    <div className="editorial-main">
                        <div className="surface-card" style={{ padding: "clamp(1.5rem, 4vw, 2.5rem)" }}>
                            {submitted ? (
                                <div style={{ textAlign: "center", padding: "2rem 1rem" }}>
                                    <div
                                        style={{
                                            width: "48px",
                                            height: "48px",
                                            borderRadius: "50%",
                                            backgroundColor: "var(--status-soft)",
                                            color: "var(--status-ok)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            margin: "0 auto 1.25rem",
                                        }}
                                    >
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <h3 className="heading-sm" style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>
                                        ¡Mensaje enviado!
                                    </h3>
                                    <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", marginBottom: "1.5rem" }}>
                                        Gracias por escribir. Te responderé lo antes posible.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={handleReset}
                                        className="btn-primary"
                                        style={{ justifyContent: "center" }}
                                    >
                                        Enviar otro mensaje
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate aria-label="Formulario de contacto">
                                    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                                        <div>
                                            <label
                                                htmlFor="contact-name"
                                                style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.45rem" }}
                                            >
                                                Nombre
                                            </label>
                                            <input
                                                id="contact-name"
                                                name="name"
                                                type="text"
                                                autoComplete="name"
                                                required
                                                placeholder="Tu nombre completo"
                                                value={form.name}
                                                onChange={handleChange}
                                                aria-invalid={Boolean(errors.name)}
                                                aria-describedby={errors.name ? "contact-name-error" : undefined}
                                                className="form-field"
                                            />
                                            {errors.name && (
                                                <p id="contact-name-error" role="alert" style={{ color: "#dc2626", fontSize: "0.8rem", marginTop: "0.35rem" }}>
                                                    {errors.name}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-email"
                                                style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.45rem" }}
                                            >
                                                Email
                                            </label>
                                            <input
                                                id="contact-email"
                                                name="email"
                                                type="email"
                                                inputMode="email"
                                                spellCheck={false}
                                                autoComplete="email"
                                                required
                                                placeholder="tu@email.com"
                                                value={form.email}
                                                onChange={handleChange}
                                                aria-invalid={Boolean(errors.email)}
                                                aria-describedby={errors.email ? "contact-email-error" : undefined}
                                                className="form-field"
                                            />
                                            {errors.email && (
                                                <p id="contact-email-error" role="alert" style={{ color: "#dc2626", fontSize: "0.8rem", marginTop: "0.35rem" }}>
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="contact-message"
                                                style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.45rem" }}
                                            >
                                                Mensaje
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                name="message"
                                                rows={5}
                                                required
                                                placeholder="Cuéntame sobre tu proyecto…"
                                                value={form.message}
                                                onChange={handleChange}
                                                aria-invalid={Boolean(errors.message)}
                                                aria-describedby={errors.message ? "contact-message-error" : undefined}
                                                className="form-field"
                                            />
                                            {errors.message && (
                                                <p id="contact-message-error" role="alert" style={{ color: "#dc2626", fontSize: "0.8rem", marginTop: "0.35rem" }}>
                                                    {errors.message}
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn-primary"
                                            disabled={sending}
                                            style={{ width: "100%", justifyContent: "center", opacity: sending ? 0.75 : 1 }}
                                        >
                                            {sending ? (
                                                <>
                                                    <span
                                                        aria-hidden="true"
                                                        style={{
                                                            width: "14px",
                                                            height: "14px",
                                                            borderRadius: "50%",
                                                            border: "2px solid currentColor",
                                                            borderTopColor: "transparent",
                                                            animation: "spin 0.7s linear infinite",
                                                            display: "inline-block",
                                                        }}
                                                    />
                                                    <span>Enviando…</span>
                                                </>
                                            ) : (
                                                "Enviar mensaje"
                                            )}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
