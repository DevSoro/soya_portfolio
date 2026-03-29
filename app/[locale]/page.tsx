import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Activities from "@/components/Activities";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Activities />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
