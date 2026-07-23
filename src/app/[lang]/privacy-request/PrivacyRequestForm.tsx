// src/app/[lang]/privacy-request/PrivacyRequestForm.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import type { PrivacyRequestSection } from "@/types/i18n";

/* --------------------------------------------------------
 * GDPR request types (keys = dict.form.options)
 * ------------------------------------------------------ */
export type PrivacyRequestType =
  | "access"
  | "rectification"
  | "erasure"
  | "restriction"
  | "portability"
  | "objection"
  | "withdraw";

interface FormState {
  fullName: string;
  email: string;
  requestType: PrivacyRequestType | null;
  message: string;
  consent: boolean;
}

interface PrivacyRequestFormProps {
  dict: PrivacyRequestSection;
  locale?: string;
}

export function PrivacyRequestForm({ dict, locale }: PrivacyRequestFormProps) {
  const pathname = usePathname();
  const resolvedLocale = locale ?? (pathname?.split("/")[1] as string) ?? "en";

  const { form } = dict;

  const [formState, setFormState] = useState<FormState>({
    fullName: "",
    email: "",
    requestType: null,
    message: "",
    consent: false,
  });

  const [open, setOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  /* ---------------- Turnstile ---------------- */
  const [mounted, setMounted] = useState(false);

  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetId = useRef<string | null>(null);

  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileError, setTurnstileError] = useState(false);

  /* --------------------------------------------------------
   * Outside click for select
   * ------------------------------------------------------ */
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setFormState((prev) => ({ ...prev, [key]: value }));
  }

  /* --------------------------------------------------------
   * Mount flag (same pattern as Contact)
   * ------------------------------------------------------ */
  useEffect(() => {
    setMounted(true);
  }, []);

  /* --------------------------------------------------------
   * Turnstile loader / renderer
   * ------------------------------------------------------ */
  function loadTurnstile() {
    // if already rendered, do nothing
    if (turnstileWidgetId.current) return;

    // if script already exists (e.g. Contact page loaded it), reuse it
    const existing = document.getElementById("cf-turnstile");
    if (existing) {
      renderTurnstile();
      return;
    }

    // if window.turnstile is already present, just render
    if (window.turnstile) {
      renderTurnstile();
      return;
    }

    const script = document.createElement("script");
    script.id = "cf-turnstile";
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = renderTurnstile;
    script.onerror = () => setTurnstileError(true);
    document.body.appendChild(script);
  }

  function renderTurnstile() {
    if (!window.turnstile) return;
    if (!turnstileRef.current) return;
    if (turnstileWidgetId.current) return;

    try {
      turnstileWidgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!,
        theme: "dark",
        size: "flexible", // ✅ same fix as in Contact
        callback: (token: string) => {
          setTurnstileToken(token);
          setTurnstileError(false);
        },
        "expired-callback": () => {
          setTurnstileToken(null);
        },
      });
    } catch {
      setTurnstileError(true);
    }
  }

  /* --------------------------------------------------------
   * Init Turnstile AFTER mount
   * ------------------------------------------------------ */
  useEffect(() => {
    if (!mounted) return;

    // do not auto-load immediately, we still keep your "load on hover" behaviour
    // but if you want guaranteed load, uncomment next line:
    // loadTurnstile();

    return () => {
      if (window.turnstile && turnstileWidgetId.current) {
        window.turnstile.remove?.(turnstileWidgetId.current);
      }
    };
  }, [mounted]);

  /* --------------------------------------------------------
   * Submit
   * ------------------------------------------------------ */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!formState.consent) {
      setError("You must provide consent to proceed.");
      return;
    }

    if (!formState.requestType) {
      setError("Please select a request type.");
      return;
    }

    if (!turnstileToken) {
      setError("Security check failed. Please try again.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/privacy-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formState.fullName,
          email: formState.email,
          requestType: formState.requestType,
          message: formState.message,
          locale: resolvedLocale,
          turnstileToken,
          website: "", // honeypot
        }),
      });

      const data = (await res.json()) as { ok: boolean };

      if (!data.ok) {
        setError("Something went wrong. Please try again later.");
        return;
      }

      setSuccess(true);
      setFormState({
        fullName: "",
        email: "",
        requestType: null,
        message: "",
        consent: false,
      });
      setTurnstileToken(null);

      if (window.turnstile && turnstileWidgetId.current) {
        window.turnstile.reset(turnstileWidgetId.current);
      }

      setTimeout(() => setSuccess(false), 4000);
    } catch {
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  const requestOptions: { value: PrivacyRequestType; label: string }[] = [
    { value: "access", label: form.options.access },
    { value: "rectification", label: form.options.rectification },
    { value: "erasure", label: form.options.erasure },
    { value: "restriction", label: form.options.restriction },
    { value: "portability", label: form.options.portability },
    { value: "objection", label: form.options.objection },
    { value: "withdraw", label: form.options.withdraw },
  ];

  const selectedLabel =
    requestOptions.find((o) => o.value === formState.requestType)?.label ??
    form.placeholders.requestType;

  return (
    <section
      className="
        mt-16 rounded-2xl border border-white/10
        bg-white/10 px-6 sm:px-8 py-8
        backdrop-blur
      "
      data-testid="privacy-request-form"
      // keep your lazy load trigger
      onMouseEnter={() => {
        if (!mounted) return;
        loadTurnstile();
      }}
    >
      <h2 className="text-2xl font-semibold text-[#00E2E2] mb-6">
        {form.title}
      </h2>

      {success && (
        <div className="mb-6 text-sm text-[#00E2E2]">
          Your request has been submitted successfully.
        </div>
      )}

      {error && <div className="mb-6 text-sm text-red-400">{error}</div>}

      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Full name */}
        <div className="space-y-2">
          <label htmlFor="fullName" className="text-sm text-[#cccccc]">
            {form.fields.fullName}
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            className="corebit-legal-input"
            value={formState.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder={form.placeholders.fullName}
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm text-[#cccccc]">
            {form.fields.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="corebit-legal-input"
            value={formState.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder={form.placeholders.email}
          />
        </div>

        {/* Request type */}
        <div className="space-y-2" ref={selectRef}>
          <label className="text-sm text-[#cccccc]">
            {form.fields.requestType}
          </label>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="corebit-legal-input flex justify-between"
          >
            <span
              className={
                formState.requestType ? "text-[#f1f1f1]" : "text-[#9aa3a3]"
              }
            >
              {selectedLabel}
            </span>
            <span aria-hidden className="text-[#00E2E2]">
              ▾
            </span>
          </button>

          {open && (
            <ul className="mt-2 rounded-xl border border-white/15 bg-[#0b1414] shadow-xl overflow-hidden">
              {requestOptions.map((opt) => (
                <li key={opt.value}>
                  <button
                    type="button"
                    onClick={() => {
                      update("requestType", opt.value);
                      setOpen(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-[#e6e6e6] hover:bg-[#00E2E2]/10"
                  >
                    {opt.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Message */}
        <div className="space-y-2">
          <label htmlFor="message" className="text-sm text-[#cccccc]">
            {form.fields.message}
          </label>
          <textarea
            id="message"
            name="message"
            autoComplete="off"
            rows={4}
            className="corebit-legal-input resize-none"
            value={formState.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder={form.placeholders.message}
          />
        </div>

        {/* Consent */}
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={formState.consent}
            onChange={(e) => update("consent", e.target.checked)}
            className="mt-1 accent-[#00E2E2]"
          />
          <label htmlFor="consent" className="text-sm text-[#cccccc]">
            {form.consent}{" "}
            <Link
              href={`/${resolvedLocale}/privacy`}
              className="underline text-[#00E2E2]"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        {/* Turnstile */}
        <div className="pt-2">
          {turnstileError ? (
            <div className="text-sm text-red-400">
              Security check unavailable. Please reload the page or try again
              later.
            </div>
          ) : (
            <div className="mb-2 w-full flex justify-center min-h-[65px]">
              <div ref={turnstileRef} className="max-w-full" />
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={!formState.consent || loading || !turnstileToken}
            className="
              inline-flex items-center justify-center
              rounded-xl px-6 py-3 font-medium
              bg-[#00E2E2] text-[#001818]
              hover:bg-[#00caca] transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            {form.submit}
          </button>
        </div>
      </form>
    </section>
  );
}
