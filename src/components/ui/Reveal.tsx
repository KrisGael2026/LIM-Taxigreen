"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  /** Retraso en ms para escalonar varios Reveal hermanos. */
  delay?: number;
  className?: string;
}

/**
 * Anima la entrada de un bloque cuando aparece en el viewport.
 * Funciona de forma inmediata en móviles usando IntersectionObserver y fallback instantáneo.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Si el navegador no soporta IntersectionObserver o prefers-reduced-motion, mostrar de inmediato
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    // Verificación de geometría inicial: si ya está cerca del viewport, revelar sin esperar scroll
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh * 1.15 && rect.bottom > -50) {
      setVisible(true);
      return;
    }

    // Observer con margen amplio para que se revele justo antes de llegar en móvil
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "120px 0px 80px 0px", // Margen preventivo amplio para móviles
        threshold: 0.01,
      }
    );

    observer.observe(el);

    // Fallback de seguridad: a los 500ms forzar revelado si el observer no se disparó
    const fallbackTimer = setTimeout(() => {
      setVisible(true);
    }, 500);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay && visible ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
