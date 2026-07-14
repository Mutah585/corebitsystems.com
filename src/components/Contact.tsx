"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { validationMessages } from "@/lib/validation";

/* --------------------------------------------------------
 * Types
 * ------------------------------------------------------ */

interface ContactApiResponse {
  ok: boolean;
  reason?: "cms_disabled" | "network_error" | "strapi_error";
}

interface ContactProps {
  t: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    error: string;
  };
  lang: "en" | "ru" | "bg";
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          theme?: "light" | "dark";
          size?: "normal" | "compact" | "flexible"; // Добавлено свойство size
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove?: (widgetId?: string) => void;
    };
  }
}

export default function Contact({ t, lang }: ContactProps) {
  const contactRef = useRef<HTMLDivElement | null>(null);
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetId = useRef<string | null>(null);

  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileError, setTurnstileError] = useState(false);

  const safeLocale = lang === "en" || lang === "ru" || lang === "bg" ? lang : "en";
  const errors = validationMessages[safeLocale];

  const { scrollYProgress } = useScroll({
    target: contactRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const renderTurnstile = useCallback(() => {
    if (!window.turnstile || !turnstileRef.current || turnstileWidgetId.current) return;

    try {
      turnstileWidgetId.current = window.turnstile.render(
        turnstileRef.current,
        {
          sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!,
          theme: "dark",
          size: "flexible", // ФИКС: Позволяет виджету адаптироваться под ширину
          callback: (token: string) => {
            setTurnstileToken(token);
            setTurnstileError(false);
          },
          "expired-callback": () => {
            setTurnstileToken(null);
          },
        }
      );
    } catch {
      setTurnstileError(true);
    }
  }, []);

  const loadTurnstile = useCallback(() => {
    if (window.turnstile || document.getElementById("cf-turnstile")) {
      renderTurnstile();
      return;
    }

    const script = document.createElement("script");
    script.id = "cf-turnstile";
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    script.onload = renderTurnstile;
    script.onerror = () => setTurnstileError(true);
    document.body.appendChild(script);
  }, [renderTurnstile]);

  useEffect(() => {
    if (!mounted) return;
    loadTurnstile();

    return () => {
      if (window.turnstile && turnstileWidgetId.current) {
        window.turnstile.remove?.(turnstileWidgetId.current);
      }
    };
  }, [mounted, loadTurnstile]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) { setError(errors.nameRequired); return; }
    if (!email.includes("@")) { setError(errors.emailInvalid); return; }
    if (message.trim().length < 10) { setError(errors.messageShort); return; }
    if (!turnstileToken) { setError("Security check failed. Please try again."); return; }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, email, message,
          formLocale: lang,
          website: "",
          turnstileToken,
        }),
      });

      const data = (await res.json()) as ContactApiResponse;

      if (!data.ok) {
        if (data.reason === "cms_disabled") {
          setError("The contact form is temporarily unavailable. Please email us at info@corebitsystems.io.");
          return;
        }
        setError(t.error);
        return;
      }

      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
      setTurnstileToken(null);

      if (window.turnstile && turnstileWidgetId.current) {
        window.turnstile.reset(turnstileWidgetId.current);
      }

      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SectionWrapper
      parallax
      compact
      overlayOpacity={0.6}
      className="text-[#ededed] pt-12 pb-28"
    >
      <motion.div
        ref={contactRef}
        style={{ opacity }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12"
      >
        {/* LEFT */}
        <motion.div
          className="md:w-1/2 flex flex-col justify-center"
          initial={{ opacity: 0, x: -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-6">
            {t.title}
          </h2>
          <p className="text-[#cccccc] text-base sm:text-lg mb-6">
            {t.subtitle}
          </p>
          <div className="space-y-2 text-sm">
            <p>Email: info@corebitsystems.io</p>
            <p>Phone: +359 88 290 5657</p>
          </div>
        </motion.div>

        {/* RIGHT — FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={{
            boxShadow: "0 0 60px rgba(0,194,194,0.28)",
            borderColor: "rgba(0,226,226,0.6)",
          }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
          className="
            relative md:w-1/2 w-full
            bg-[#1a1a1a]/70 backdrop-blur-md
            p-4 sm:p-6 /* ФИКС: Меньше отступов на мобилках */
            rounded-xl
            border border-[#00C2C2]/20
            shadow-[0_0_40px_rgba(0,194,194,0.14)]
            overflow-hidden /* Гарантия отсутствия вылетов */
          "
        >
          <div className="pointer-events-none absolute -inset-px rounded-xl bg-gradient-to-br from-[#00C2C2]/25 via-transparent to-transparent opacity-40" />

          {success && (
            <div className="mb-4 text-[#00C2C2] text-center font-medium">
              {t.sent}
            </div>
          )}

          {error && (
            <div className="mb-4 text-red-400 text-center">{error}</div>
          )}

          <input
            placeholder={t.name}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 mb-4 rounded-md bg-[#0a0a0a]/50 text-[#ededed] border border-white/10 focus:border-[#00C2C2]/60 focus:ring-2 focus:ring-[#00C2C2]/30 outline-none transition"
          />

          <input
            placeholder={t.email}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-4 rounded-md bg-[#0a0a0a]/50 text-[#ededed] border border-white/10 focus:border-[#00C2C2]/60 focus:ring-2 focus:ring-[#00C2C2]/30 outline-none transition"
          />

          <textarea
            placeholder={t.message}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3 mb-4 h-32 rounded-md resize-none bg-[#0a0a0a]/50 text-[#ededed] border border-white/10 focus:border-[#00C2C2]/60 focus:ring-2 focus:ring-[#00C2C2]/30 outline-none transition"
          />

          {/* КОНТЕЙНЕР ДЛЯ TURNSTILE */}
          <div className="mb-4 w-full flex justify-center min-h-[65px]">
            {turnstileError ? (
              <div className="text-sm text-red-400 text-center">
                Security check unavailable. Please reload the page.
              </div>
            ) : (
              /* ФИКС: 
                 1. -mx-4: Игнорируем padding формы, давая виджету больше места по ширине.
                 2. scale-[0.85]: Уменьшаем виджет до 85% размера.
                 3. sm:scale-100: На планшетах и ПК возвращаем 100%.
                 4. origin-center: Масштабируем от центра.
              */
              <div className="transform scale-[0.85] sm:scale-100 origin-center -mx-4 sm:mx-0">
                 <div ref={turnstileRef} />
              </div>
            )}
          </div>

          <button
            disabled={loading}
            className="w-full bg-[#00C2C2] text-black p-3 rounded-md font-semibold hover:bg-[#00a0a0] transition disabled:opacity-70"
          >
            {loading ? t.sending : t.send}
          </button>
        </motion.form>
      </motion.div>
    </SectionWrapper>
  );
}