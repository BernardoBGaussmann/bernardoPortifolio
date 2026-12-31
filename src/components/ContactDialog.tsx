"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/portfolio";

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <rect x="1.75" y="3.5" width="12.5" height="9" rx="1" />
      <path d="m2 4 6 4.5L14 4" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.11.82.83-3.03-.2-.31a8.17 8.17 0 0 1-1.26-4.4c0-4.52 3.68-8.2 8.21-8.2 2.19 0 4.25.85 5.8 2.4a8.15 8.15 0 0 1 2.4 5.8c0 4.53-3.68 8.24-8.19 8.24Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.13-.55.13-.17.25-.63.8-.78.97-.14.17-.29.19-.54.07-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.02s.87 2.35.99 2.51c.12.17 1.71 2.62 4.15 3.67.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export function ContactDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const finalMessage = message.trim() || site.defaultContactMessage;
  const emailHref = `mailto:${site.email}?subject=${encodeURIComponent(
    "Contato via portfólio"
  )}&body=${encodeURIComponent(finalMessage)}`;
  const hasWhatsapp = /^\d{10,15}$/.test(site.whatsapp);
  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    finalMessage
  )}`;

  useEffect(() => {
    if (!isOpen) return;

    textareaRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center rounded-[3px] border border-line-strong px-5 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-accent/60 hover:bg-elevated"
      >
        Falar Comigo
      </button>

      {isOpen ? (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
            className="animate-dialog-in relative max-h-[88dvh] w-full overflow-y-auto overscroll-contain rounded-t-xl border border-line-strong bg-surface pb-[env(safe-area-inset-bottom)] shadow-[0_32px_100px_-24px_rgba(0,0,0,0.95),0_0_60px_-30px_color-mix(in_srgb,var(--color-accent)_35%,transparent)] sm:max-w-[460px] sm:rounded-lg sm:pb-0"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <p className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
                Contato
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fechar"
                className="text-muted transition-colors hover:text-ink"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="px-5 py-5">
              <h2
                id="contact-dialog-title"
                className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink"
              >
                Vamos conversar.
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Escreva uma mensagem e escolha como prefere enviar. Se deixar
                em branco, envio uma mensagem pronta.
              </p>

              <label
                htmlFor="contact-message"
                className="mt-5 block font-mono text-[10px] tracking-[0.14em] text-subtle uppercase"
              >
                Sua mensagem
              </label>
              <textarea
                ref={textareaRef}
                id="contact-message"
                rows={4}
                maxLength={500}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={site.defaultContactMessage}
                className="mt-2 w-full resize-none rounded-[3px] border border-line-strong bg-bg px-3.5 py-3 font-mono text-[16px] leading-relaxed text-ink placeholder:text-subtle focus:border-accent/60 focus:outline-none sm:text-[12px]"
              />
              <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-subtle">
                <span>
                  {message.trim()
                    ? "Mensagem personalizada"
                    : "Mensagem padrão será enviada"}
                </span>
                <span>{message.length}/500</span>
              </div>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                <a
                  href={emailHref}
                  className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-ink px-4 py-2.5 text-[13px] font-medium text-bg transition-all hover:bg-white hover:shadow-[0_0_24px_-6px_color-mix(in_srgb,var(--color-accent)_55%,transparent)]"
                >
                  <MailIcon />
                  Por e-mail
                  <ArrowUpRight />
                </a>
                {hasWhatsapp ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-center gap-2 rounded-[3px] border border-accent/50 bg-accent/5 px-4 py-2.5 text-[13px] font-medium text-accent transition-colors hover:bg-accent/10"
                  >
                    <WhatsAppIcon />
                    WhatsApp
                    <ArrowUpRight />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="cursor-not-allowed rounded-[3px] border border-line px-4 py-2.5 text-[13px] text-subtle"
                  >
                    WhatsApp em configuração
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
