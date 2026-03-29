"use client";

import { useTranslations } from "next-intl";
import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const topRow = [
  "/experience/exp-01.png",
  "/experience/exp-34.jpeg",
  "/experience/exp-22.jpeg",
  "/experience/exp-03.png",
  "/experience/exp-38.jpeg",
  "/experience/exp-10.png",
  "/experience/exp-04.png",
  "/experience/exp-41.jpeg",
  "/experience/exp-24.jpeg",
  "/experience/exp-06.png",
  "/experience/exp-35.jpeg",
  "/experience/exp-08.jpeg",
  "/experience/exp-15.png",
  "/experience/exp-42.jpeg",
  "/experience/exp-09.png",
  "/experience/exp-30.jpeg",
  "/experience/exp-27.jpeg",
  "/experience/exp-12.png",
  "/experience/exp-36.jpeg",
  "/experience/exp-25.png",
  "/experience/exp-07.png",
];

const bottomRow = [
  "/experience/exp-39.jpeg",
  "/experience/exp-02.png",
  "/experience/exp-33.jpeg",
  "/experience/exp-23.jpeg",
  "/experience/exp-05.png",
  "/experience/exp-40.jpeg",
  "/experience/exp-11.png",
  "/experience/exp-26.jpeg",
  "/experience/exp-43.jpeg",
  "/experience/exp-13.png",
  "/experience/exp-44.jpeg",
  "/experience/exp-21.png",
  "/experience/exp-31.jpeg",
  "/experience/exp-14.png",
  "/experience/exp-46.jpeg",
  "/experience/exp-28.jpeg",
  "/experience/exp-45.png",
  "/experience/exp-37.jpeg",
  "/experience/exp-20.png",
  "/experience/exp-32.jpeg",
  "/experience/exp-29.jpeg",
];

const allImages = [...topRow, ...bottomRow];

function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: string[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors text-4xl leading-none cursor-pointer z-10"
      >
        &times;
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 md:left-8 text-white/60 hover:text-white transition-colors text-5xl leading-none cursor-pointer z-10 select-none"
      >
        &#8249;
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 md:right-8 text-white/60 hover:text-white transition-colors text-5xl leading-none cursor-pointer z-10 select-none"
      >
        &#8250;
      </button>

      <motion.img
        key={images[index]}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        src={images[index]}
        alt=""
        onClick={(e) => e.stopPropagation()}
        className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl shadow-2xl"
      />

      <div className="absolute bottom-6 text-white/50 text-sm">
        {index + 1} / {images.length}
      </div>
    </motion.div>
  );
}

function GalleryRow({
  images,
  direction,
  onImageClick,
}: {
  images: string[];
  direction: "left" | "right";
  onImageClick: (src: string) => void;
}) {
  const doubled = [...images, ...images];
  const animClass =
    direction === "left" ? "animate-scroll-left" : "animate-scroll-right";

  return (
    <div className="overflow-hidden group">
      <div
        className={`flex gap-4 w-max ${animClass} group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((src, i) => (
          <div
            key={i}
            onClick={() => onImageClick(src)}
            className="shrink-0 w-80 h-56 md:w-96 md:h-64 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-[1.03]"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ExperienceGallery() {
  const t = useTranslations("Experience");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((src: string) => {
    const idx = allImages.indexOf(src);
    setLightboxIndex(idx >= 0 ? idx : 0);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev !== null ? (prev - 1 + allImages.length) % allImages.length : null
      ),
    []
  );

  const goNext = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev !== null ? (prev + 1) % allImages.length : null
      ),
    []
  );

  return (
    <div className="mt-20">
      <AnimatedSection>
        <p className="text-center text-text-secondary text-sm mb-8 tracking-wide uppercase">
          {t("galleryLabel")}
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <div className="flex flex-col gap-4">
          <GalleryRow
            images={topRow}
            direction="left"
            onImageClick={openLightbox}
          />
          <GalleryRow
            images={bottomRow}
            direction="right"
            onImageClick={openLightbox}
          />
        </div>
      </AnimatedSection>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={allImages}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
