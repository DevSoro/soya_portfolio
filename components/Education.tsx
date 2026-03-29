"use client";

import { useTranslations } from "next-intl";
import AnimatedSection from "./AnimatedSection";

interface EducationItem {
  school: string;
  degree: string;
  period: string;
  description: string;
}

export default function Education() {
  const t = useTranslations("Education");
  const items = t.raw("items") as EducationItem[];

  return (
    <section id="education" className="py-24 md:py-32 bg-cream-dark">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-green mb-16 text-center">
            {t("title")}
          </h2>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto space-y-6">
          {items.map((item, index) => (
            <AnimatedSection key={index} delay={index * 0.15}>
              <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="bg-green/10 md:w-48 flex-shrink-0 flex flex-col items-center justify-center p-6 md:p-8 gap-1">
                    <span className="text-green font-semibold text-sm text-center leading-snug">
                      {item.period}
                    </span>
                  </div>
                  <div className="flex-1 p-6 md:p-8 border-t md:border-t-0 md:border-l border-green-lighter/50">
                    <h3 className="text-xl font-bold text-text-primary">
                      {item.school}
                    </h3>
                    <p className="text-brown font-medium mt-1">{item.degree}</p>
                    <p className="text-text-secondary text-sm mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
