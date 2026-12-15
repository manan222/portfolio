"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";

import { CONTACT_INFO, SOCIAL_LINKS } from "../../lib/contacts";

export default function ContactInfo() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative flex h-full flex-col border-b border-white/10 p-8 md:p-10 lg:border-b-0 lg:border-r lg:p-12">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300/80">
          Direct channels
        </p>
        <h3 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl">
          Prefer a quick hello
          <span className="text-cyan-300">?</span>
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
          Reach out through any channel below. I typically respond within one
          business day.
        </p>
      </div>

      <div className="mt-10 space-y-1">
        {CONTACT_INFO.map((item, index) => {
          const Icon = item.icon;
          const isExternal = item.href.startsWith("http");
          const isLink = item.href !== "#";

          const content = (
            <>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-indigo-300 transition-colors duration-300 group-hover:border-indigo-400/40 group-hover:bg-indigo-500/10 group-hover:text-cyan-300">
                <Icon size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-[0.22em] text-gray-500">
                  {item.title}
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-white md:text-base">
                  {item.value}
                </p>
              </div>

              {isLink && (
                <FiArrowUpRight className="h-4 w-4 shrink-0 text-gray-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
              )}
            </>
          );

          const className =
            "group flex items-center gap-4 rounded-2xl px-3 py-4 transition-colors duration-300 hover:bg-white/[0.04]";

          return isLink ? (
            <motion.a
              key={item.title}
              href={item.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className={className}
            >
              {content}
            </motion.a>
          ) : (
            <motion.div
              key={item.title}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className={className}
            >
              {content}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gray-500">
          Social
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {SOCIAL_LINKS.map((social) => {
            const Icon = social.icon;

            return (
              <motion.div
                key={social.name}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              >
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-gray-300 transition-colors duration-300 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
                >
                  <Icon size={16} />
                  {social.name}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.a
        href="/Abdul_Manan_resumee.pdf"
        download="Abdul_Manan_resumee.pdf"
        whileHover={prefersReduced ? undefined : { y: -2 }}
        whileTap={prefersReduced ? undefined : { scale: 0.98 }}
        className="mt-auto inline-flex w-fit items-center gap-2 pt-12 text-sm font-semibold text-indigo-200 transition-colors hover:text-white"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/10">
          <FiDownload size={16} />
        </span>
        Download résumé
      </motion.a>
    </div>
  );
}
