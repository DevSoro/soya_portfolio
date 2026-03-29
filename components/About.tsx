"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

export default function About() {
  const t = useTranslations("About");
  const keywords = t.raw("keywords") as string[];

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-green mb-16 text-center">
            {t("title")}
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <AnimatedSection delay={0.1}>
            <div className="relative">
              <div className="w-full aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden">
                <Image
                  src="/profile.png"
                  alt={t("title")}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-brown-lighter/30 -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-green-lighter/40 -z-10" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div>
              <p className="text-text-secondary text-lg leading-relaxed mb-8">
                {t("description")}
              </p>
              <div className="flex flex-wrap gap-3">
                {keywords.map((keyword, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-green/10 text-green rounded-full text-sm font-medium"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
