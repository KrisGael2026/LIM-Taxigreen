"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Registro compartido: un único listener de scroll/resize para todos los
 * <Reveal> de la página, con throttle por tiempo.
 * Se usa geometría (getBoundingClientRect) en vez de IntersectionObserver:
 * no depende de que el navegador entregue callbacks del observer ni frames de rAF.
 */
type Watcher = { el: HTMLElement; show: () => void };

const watchers = new Set<Watcher>();
let lastCheck = 0;
let listening = false;
let sawScroll = false;
let fallbackTimer = 0;
const THROTTLE_MS = 100;
const FALLBACK_MS = 4000;

function isInView(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  // Se revela cuando el bloque entra ~8% dentro del viewport.
  return rect.top < vh * 0.92 && rect.bottom > 0;
}

function check() {
  lastCheck = Date.now();
  for (const watcher of watchers) {
    if (isInView(watcher.el)) {
      watcher.show();
      watchers.delete(watcher);
    }
  }
  if (watchers.size === 0) stopListening();
}

function schedule() {
  // Throttle por tiempo: leer 10 rects es barato y evita depender de rAF.
  if (Date.now() - lastCheck < THROTTLE_MS) return;
  check();
}

function onScroll() {
  sawScroll = true;
  schedule();
}

/**
 * Red de seguridad: si el navegador nunca emite eventos de scroll (webviews raras,
 * automatización), revelamos todo para que ningún bloque quede invisible.
 */
function armFallback() {
  if (fallbackTimer) return;
  fallbackTimer = window.setTimeout(() => {
    fallbackTimer = 0;
    if (sawScroll) return;
    for (const watcher of watchers) watcher.show();
    watchers.clear();
    stopListening();
  }, FALLBACK_MS);
}

function startListening() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  armFallback();
}

function stopListening() {
  if (!listening) return;
  listening = false;
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", schedule);
  if (fallbackTimer) {
    window.clearTimeout(fallbackTimer);
    fallbackTimer = 0;
  }
}

function register(watcher: Watcher) {
  watchers.add(watcher);
  startListening();
  schedule();
  return () => {
    watchers.delete(watcher);
    if (watchers.size === 0) stopListening();
  };
}

interface RevealProps {
  children: React.ReactNode;
  /** Retraso en ms para escalonar varios Reveal hermanos. */
  delay?: number;
  className?: string;
}

/**
 * Anima la entrada de un bloque cuando aparece en el viewport.
 * Se dispara una sola vez por elemento y respeta prefers-reduced-motion (ver globals.css).
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Ya visible en el primer frame (bloques sobre el pliegue): sin esperar scroll.
    if (isInView(el)) {
      setVisible(true);
      return;
    }

    return register({ el, show: () => setVisible(true) });
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
