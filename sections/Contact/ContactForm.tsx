"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { sendEmail } from "@/app/actions";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const fieldClass =
  "peer w-full border-0 border-b border-white/15 bg-transparent px-0 py-3.5 text-white outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-transparent focus:border-cyan-400 focus:ring-0";

const labelClass =
  "pointer-events-none absolute left-0 top-3.5 origin-left text-sm text-gray-500 transition-all duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-5 peer-focus:scale-90 peer-focus:text-cyan-300 peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-90 peer-[:not(:placeholder-shown)]:text-gray-400";

export default function ContactForm() {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [banner, setBanner] = useState<"success" | null>(null);
  const lastSuccess = useRef(false);

  const [state, formAction, isPending] = useActionState(sendEmail, {
    success: false,
    error: null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  useEffect(() => {
    if (!state.success || lastSuccess.current) return;
    lastSuccess.current = true;

    const frame = window.requestAnimationFrame(() => {
      setForm(INITIAL_FORM);
      setBanner("success");
    });
    const timer = window.setTimeout(() => {
      setBanner(null);
      lastSuccess.current = false;
    }, 4000);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [state.success]);

  return (
    <div className="relative p-5 sm:p-8 md:p-10 lg:p-12">
      <div className="mb-6 flex items-end justify-between gap-4 sm:mb-10">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-cyan-300/80 sm:text-xs sm:tracking-[0.28em]">
            Correspondence
          </p>
          <h3 className="text-title mt-2 text-white sm:mt-3">
            Send a message
          </h3>
        </div>
        <span className="hidden rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-gray-500 sm:inline-flex">
          Encrypted via form
        </span>
      </div>

      <form action={formAction} className="space-y-8">
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="relative">
            <input
              id="name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full name"
              required
              className={fieldClass}
            />
            <label htmlFor="name" className={labelClass}>
              Full name
            </label>
          </div>

          <div className="relative">
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email address"
              required
              className={fieldClass}
            />
            <label htmlFor="email" className={labelClass}>
              Email address
            </label>
          </div>
        </div>

        <div className="relative">
          <input
            id="subject"
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
            required
            className={fieldClass}
          />
          <label htmlFor="subject" className={labelClass}>
            Subject
          </label>
        </div>

        <div className="relative">
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder="Your message"
            required
            className={`${fieldClass} resize-none`}
          />
          <label htmlFor="message" className={labelClass}>
            Your message
          </label>
        </div>

        <AnimatePresence mode="wait">
          {banner === "success" && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              className="flex items-center gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
            >
              <FiCheckCircle className="shrink-0" size={18} />
              Thank you — your message has been sent successfully.
            </motion.div>
          )}

          {state.error && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              className="flex items-center gap-3 rounded-2xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              <FiAlertCircle className="shrink-0" size={18} />
              {state.error}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xs text-xs leading-5 text-gray-500">
            By sending this form, you agree to be contacted about your inquiry.
          </p>

          <motion.button
            whileHover={
              prefersReduced || isPending ? undefined : { y: -2, scale: 1.01 }
            }
            whileTap={prefersReduced || isPending ? undefined : { scale: 0.98 }}
            type="submit"
            disabled={isPending}
            className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(79,70,229,0.35)] transition disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Sending…
              </>
            ) : (
              <>
                Send message
                <FiSend size={16} />
              </>
            )}
          </motion.button>
        </div>
      </form>
    </div>
  );
}
