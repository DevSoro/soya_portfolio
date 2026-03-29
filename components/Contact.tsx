"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <section id="contact" className="py-24 md:py-32 bg-dark text-white">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-green-lighter mb-4 text-center">
            {t("title")}
          </h2>
          <p className="text-center text-white/60 mb-16 max-w-lg mx-auto">
            {t("description")}
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <AnimatedSection delay={0.1}>
            <div className="space-y-4">
              <a
                href={`mailto:${t("email")}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-green/20 flex items-center justify-center shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-green-lighter"
                  >
                    <path
                      d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M22 6l-10 7L2 6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/40 mb-0.5">Email</p>
                  <p className="text-white/80 group-hover:text-green-lighter transition-colors">
                    {t("email")}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${t("phone")}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-green/20 flex items-center justify-center shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-green-lighter"
                  >
                    <path
                      d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/40 mb-0.5">Phone</p>
                  <p className="text-white/80 group-hover:text-green-lighter transition-colors">
                    {t("phone")}
                  </p>
                </div>
              </a>

              <a
                href={`https://${t("linkedin")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-green/20 flex items-center justify-center shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-green-lighter"
                  >
                    <path
                      d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-white/40 mb-0.5">LinkedIn</p>
                  <p className="text-white/80 group-hover:text-green-lighter transition-colors">
                    {t("linkedin")}
                  </p>
                </div>
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <form
              className="space-y-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label className="block text-sm text-white/40 mb-1.5">
                  {t("formName")}
                </label>
                <input
                  type="text"
                  placeholder={t("formNamePlaceholder")}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-green/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-white/40 mb-1.5">
                  {t("formEmail")}
                </label>
                <input
                  type="email"
                  placeholder={t("formEmailPlaceholder")}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-green/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-white/40 mb-1.5">
                  {t("formMessage")}
                </label>
                <textarea
                  rows={4}
                  placeholder={t("formMessagePlaceholder")}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-green/50 transition-colors resize-none"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3.5 bg-green text-white rounded-xl font-medium hover:bg-green-light transition-colors"
              >
                {t("formSubmit")}
              </motion.button>
            </form>
          </AnimatedSection>
        </div>

        <div className="mt-24 pt-8 border-t border-white/10 text-center">
          <p className="text-white/30 text-sm">
            &copy; 2025 Soyeon Chung. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
