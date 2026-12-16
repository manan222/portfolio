"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { FiArrowUpRight, FiChevronDown, FiDownload } from "react-icons/fi";

import { CONTACT_INFO, SOCIAL_LINKS } from "../../lib/contacts";

export default function ContactInfo() {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex h-full flex-col border-b border-white/10 p-5 sm:p-8 md:p-10 lg:border-b-0 lg:border-r lg:p-12">
      <div>
        <p className="text-label text-indigo-300/80">Direct channels</p>
        <h3 className="text-title mt-3 text-white sm:mt-4">
          Prefer a quick hello
          <span className="text-cyan-300">?</span>
        </h3>
        <p className="text-body mt-3 max-w-sm text-gray-400 sm:mt-4">
          Reach out through any channel below. I typically respond within one
          business day.
        </p>
      </div>

      <div className="mt-5 sm:mt-8">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-left transition-colors hover:border-white/20 hover:bg-white/[0.06] sm:rounded-2xl sm:px-4 sm:py-3.5"
        >
          <span>
            <span className="text-title block !text-base text-white sm:!text-lg">
              Contact details
            </span>
            <span className="text-caption mt-0.5 block text-gray-500">
              Email, phone, WhatsApp & location
            </span>
          </span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="text-gray-400"
          >
            <FiChevronDown size={18} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={prefersReduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-2 space-y-0.5 rounded-xl border border-white/10 bg-white/[0.02] p-1 sm:mt-3 sm:rounded-2xl sm:p-1.5">
                {CONTACT_INFO.map((item, index) => {
                  const Icon = item.icon;
                  const isExternal = item.href.startsWith("http");
                  const isLink = item.href !== "#";

                  const content = (
                    <>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-indigo-300 transition-colors duration-300 group-hover:border-indigo-400/40 group-hover:bg-indigo-500/10 group-hover:text-cyan-300 sm:h-10 sm:w-10 sm:rounded-xl">
                        <Icon size={15} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-label text-gray-500">{item.title}</p>
                        <p className="mt-0.5 truncate text-caption font-semibold text-white sm:text-sm">
                          {item.value}
                        </p>
                      </div>

                      {isLink && (
                        <FiArrowUpRight className="h-3.5 w-3.5 shrink-0 text-gray-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                      )}
                    </>
                  );

                  const className =
                    "group flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors duration-300 hover:bg-white/[0.04] sm:gap-3.5 sm:rounded-xl sm:px-3 sm:py-3";

                  return isLink ? (
                    <motion.a
                      key={item.title}
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.25 }}
                      className={className}
                    >
                      {content}
                    </motion.a>
                  ) : (
                    <motion.div
                      key={item.title}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.25 }}
                      className={className}
                    >
                      {content}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5 sm:mt-8">
        <p className="text-label text-gray-500">Social</p>
        <div className="mt-3 flex flex-wrap gap-2">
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
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-caption text-gray-300 transition-colors duration-300 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
                >
                  <Icon size={14} />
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
        className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-caption font-semibold text-indigo-200 transition-colors hover:text-white sm:pt-10 sm:text-sm"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/10 sm:h-9 sm:w-9">
          <FiDownload size={15} />
        </span>
        Download résumé
      </motion.a>
    </div>
  );
}
