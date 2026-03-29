"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

interface SkillCategory {
  name: string;
  items: string[];
}

const categoryStyles = [
  { bg: "bg-green/10", text: "text-green", border: "border-green/20" },
  { bg: "bg-brown/10", text: "text-brown", border: "border-brown/20" },
  {
    bg: "bg-green-light/10",
    text: "text-green-light",
    border: "border-green-light/20",
  },
  {
    bg: "bg-brown-light/10",
    text: "text-brown-light",
    border: "border-brown-light/20",
  },
  { bg: "bg-green/10", text: "text-green", border: "border-green/20" },
];

export default function Skills() {
  const t = useTranslations("Skills");
  const categories = t.raw("categories") as SkillCategory[];

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-green mb-16 text-center">
            {t("title")}
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category, index) => {
            const style = categoryStyles[index % categoryStyles.length];
            return (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-6 shadow-sm h-full">
                  <h3 className={`text-lg font-bold ${style.text} mb-4`}>
                    {category.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill, i) => (
                      <motion.span
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        className={`px-4 py-2 ${style.bg} ${style.text} text-sm font-medium rounded-full border ${style.border} cursor-default`}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
