"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { TESTIMONIALS_CONFIG } from "@/config/destinations";
import { TRANSLATIONS } from "@/config/i18n";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import {
  Star,
  Quote,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const AUTOPLAY_MS = 5000;
const BASE_ITEMS = TESTIMONIALS_CONFIG;
const TOTAL_BASE = BASE_ITEMS.length; // 6 items

// Multiplicamos por 3 para lograr un loop infinito sin saltos
const EXTENDED_ITEMS = [...BASE_ITEMS, ...BASE_ITEMS, ...BASE_ITEMS];

export function TestimonialsSection() {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].testimonials;

  // Empezamos en el set del medio (índice 6)
  const [currentIndex, setCurrentIndex] = useState(TOTAL_BASE);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [paused, setPaused] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(3);

  const trackRef = useRef<HTMLDivElement>(null);

  // Detectar breakpoints responsivos
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsToShow(1);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2);
      } else {
        setItemsToShow(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = useCallback((e?: React.MouseEvent | React.TouchEvent) => {
    if (e) e.preventDefault();
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const handlePrev = useCallback((e?: React.MouseEvent | React.TouchEvent) => {
    if (e) e.preventDefault();
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  const handleGoTo = (indexInBase: number, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsTransitioning(true);
    setCurrentIndex(TOTAL_BASE + indexInBase);
  };

  // Reajuste invisible para loop infinito al terminar la animación CSS
  const handleTransitionEnd = () => {
    if (currentIndex >= TOTAL_BASE * 2) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex - TOTAL_BASE);
    } else if (currentIndex < TOTAL_BASE) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex + TOTAL_BASE);
    }
  };

  // Autoplay loop infinito
  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        setIsTransitioning(true);
        setCurrentIndex((prev) => prev + 1);
      }
    }, AUTOPLAY_MS);

    return () => clearInterval(interval);
  }, [paused]);

  const activeDotIndex = ((currentIndex % TOTAL_BASE) + TOTAL_BASE) % TOTAL_BASE;

  return (
    <section className="py-20 lg:py-28 bg-[#0b132b] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            {t.tag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-300">{t.subtitle}</p>
        </div>

        {/* Carrusel Slider */}
        <div
          className="relative max-w-7xl mx-auto overflow-hidden px-1 py-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* Track de tarjetas */}
          <div
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
            className={cn(
              "flex",
              isTransitioning ? "transition-transform duration-500 ease-out" : "transition-none"
            )}
            style={{
              transform: `translateX(-${(currentIndex * 100) / itemsToShow}%)`,
            }}
          >
            {EXTENDED_ITEMS.map((item, idx) => (
              <div
                key={`${item.id}-ext-${idx}`}
                className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3"
              >
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>

          {/* Controles & Indicadores */}
          <div className="flex items-center justify-center gap-5 mt-10">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={language === "es" ? "Anterior" : "Previous"}
              className="w-11 h-11 rounded-full grid place-items-center border border-slate-700 bg-slate-900/90 text-slate-200 transition-all duration-200 hover:border-emerald-500/60 hover:text-emerald-400 hover:scale-105 active:scale-95 focus:outline-none shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5">
              {BASE_ITEMS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => handleGoTo(i, e)}
                  aria-label={`${language === "es" ? "Ir al testimonio" : "Go to testimonial"} ${i + 1}`}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300 focus:outline-none",
                    i === activeDotIndex
                      ? "w-8 bg-emerald-400 shadow-md shadow-emerald-500/40"
                      : "w-2.5 bg-slate-700 hover:bg-slate-500"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label={language === "es" ? "Siguiente" : "Next"}
              className="w-11 h-11 rounded-full grid place-items-center border border-slate-700 bg-slate-900/90 text-slate-200 transition-all duration-200 hover:border-emerald-500/60 hover:text-emerald-400 hover:scale-105 active:scale-95 focus:outline-none shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ item }: { item: (typeof TESTIMONIALS_CONFIG)[0] }) {
  return (
    <article className="glass-card glass-card-hover rounded-3xl p-7 border border-slate-800 relative flex flex-col justify-between h-full min-h-[260px] select-none">
      <Quote
        className="absolute top-6 right-6 w-9 h-9 text-emerald-500/15 pointer-events-none"
        aria-hidden="true"
      />

      <div className="space-y-4">
        <div
          className="flex items-center gap-1 text-amber-400"
          aria-label={`${item.rating}/5`}
        >
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-amber-400 shrink-0"
              aria-hidden="true"
            />
          ))}
        </div>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
          &ldquo;{item.comment}&rdquo;
        </p>

        <div className="pt-3 border-t border-slate-800/60 text-[11px] text-slate-400 space-y-1">
          <div className="flex items-center gap-1.5 font-medium text-slate-300">
            <CheckCircle
              className="w-3.5 h-3.5 text-emerald-400 shrink-0"
              aria-hidden="true"
            />
            <span>
              {item.origin} ➔ {item.destination}
            </span>
          </div>
          <div>{item.vehicleType}</div>
        </div>
      </div>

      <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xs font-bold text-white">{item.author}</h3>
          <span className="text-[10px] text-slate-400 block">{item.role}</span>
        </div>
        <span className="text-[10px] text-slate-400 shrink-0">{item.date}</span>
      </div>
    </article>
  );
}
