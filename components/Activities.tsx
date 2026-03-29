"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

interface ActivityItem {
  organization: string;
  role: string;
  period: string;
  current: boolean;
}

export default function Activities() {
  const t = useTranslations("Activities");
  const items = t.raw("items") as ActivityItem[];

  return (
    <section id="activities" className="py-24 md:py-32 bg-cream-dark">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-green mb-16 text-center">
            {t("title")}
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {items.map((activity, index) => (
            <AnimatedSection key={index} delay={index * 0.07}>
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow h-full flex items-start gap-4"
              >
                <div
                  className={`mt-1 w-3 h-3 rounded-full shrink-0 ${
                    activity.current ? "bg-green" : "bg-brown-lighter"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-text-primary leading-snug">
                    {activity.organization}
                  </h3>
                  <p className="text-brown font-medium text-sm mt-0.5">
                    {activity.role}
                  </p>
                  <p className="text-text-secondary text-xs mt-1.5">
                    {activity.period}
                  </p>
                </div>
                {activity.current && (
                  <span className="shrink-0 px-2.5 py-0.5 bg-green/10 text-green text-xs font-medium rounded-full">
                    Current
                  </span>
                )}
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
