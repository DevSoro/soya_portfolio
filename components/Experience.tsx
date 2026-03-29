"use client";

import { useTranslations } from "next-intl";
import AnimatedSection from "./AnimatedSection";
import ExperienceGallery from "./ExperienceGallery";

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
}

export default function Experience() {
  const t = useTranslations("Experience");
  const items = t.raw("items") as ExperienceItem[];

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-green mb-16 text-center">
            {t("title")}
          </h2>
        </AnimatedSection>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-green-lighter" />

          {items.map((item, index) => (
            <AnimatedSection key={index} delay={index * 0.15}>
              <div className="relative pl-12 mb-12">
                <div className="absolute left-4 -translate-x-1/2 w-4 h-4 rounded-full bg-green border-4 border-cream z-10" />

                <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-text-primary">
                        {item.company}
                      </h3>
                      <p className="text-brown font-medium">{item.role}</p>
                    </div>
                    <span className="text-sm text-green font-medium whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <ul className="space-y-2">
                    {item.achievements.map((achievement, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-text-secondary"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <ExperienceGallery />
    </section>
  );
}
