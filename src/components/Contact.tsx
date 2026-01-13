// src/components/Contact.tsx
"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { validationMessages } from "@/lib/validation";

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

export default function Contact({ t, lang }: ContactProps) {
  const contactRef = useRef<HTMLDivElement | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const safeLocale =
    lang === "en" || lang === "ru" || lang === "bg" ? lang : "en";
  const errors = validationMessages[safeLocale];

  const { scrollYProgress } = useScroll({
    target: contactRef,
    offset: ["start end", "end start"],
  });

  // мягкое появление всей секции
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError(errors.nameRequired);
      return;
    }

    if (!email.includes("@")) {
      setError(errors.emailInvalid);
      return;
    }

    if (message.trim().length < 10) {
      setError(errors.messageShort);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          formLocale: lang,
          website: "", // honeypot
        }),
      });

      const data = (await res.json()) as ContactApiResponse;

      if (!data.ok) {
        if (data.reason === "cms_disabled") {
          setError(
            "The contact form is temporarily unavailable. Please email us at info@corebitsystems.io."
          );
          return;
        }

        setError(t.error);
        return;
      }

      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");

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
        {/* LEFT — TEXT */}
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
            p-6 rounded-xl
            border border-[#00C2C2]/20
            shadow-[0_0_40px_rgba(0,194,194,0.14)]
          "
        >
          {/* edge glow */}
          <div
            className="
              pointer-events-none absolute -inset-px rounded-xl
              bg-gradient-to-br from-[#00C2C2]/25 via-transparent to-transparent
              opacity-40
            "
          />

          {success && (
            <div className="mb-4 text-[#00C2C2] text-center font-medium relative z-10">
              {t.sent}
            </div>
          )}

          {error && (
            <div className="mb-4 text-red-400 text-center relative z-10">
              {error}
            </div>
          )}

          <div className="relative z-10">
            <input
              placeholder={t.name}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="
                w-full p-3 mb-4 rounded-md
                bg-[#0a0a0a]/50 text-[#ededed]
                border border-white/10
                focus:border-[#00C2C2]/60
                focus:ring-2 focus:ring-[#00C2C2]/30
                outline-none transition
              "
            />

            <input
              placeholder={t.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full p-3 mb-4 rounded-md
                bg-[#0a0a0a]/50 text-[#ededed]
                border border-white/10
                focus:border-[#00C2C2]/60
                focus:ring-2 focus:ring-[#00C2C2]/30
                outline-none transition
              "
            />

            <textarea
              placeholder={t.message}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="
                w-full p-3 mb-4 h-32 rounded-md resize-none
                bg-[#0a0a0a]/50 text-[#ededed]
                border border-white/10
                focus:border-[#00C2C2]/60
                focus:ring-2 focus:ring-[#00C2C2]/30
                outline-none transition
              "
            />

            <button
              disabled={loading}
              className="
                w-full bg-[#00C2C2] text-black
                p-3 rounded-md font-semibold
                hover:bg-[#00a0a0]
                transition disabled:opacity-70
              "
            >
              {loading ? t.sending : t.send}
            </button>
          </div>
        </motion.form>
      </motion.div>
    </SectionWrapper>
  );
}
