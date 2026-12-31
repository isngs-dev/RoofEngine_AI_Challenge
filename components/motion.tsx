"use client";

import { LazyMotion, m, MotionConfig, useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;
const loadFeatures = () => import("framer-motion").then((mod) => mod.domAnimation);

export function MotionProvider({ children }: { children: ReactNode }) {
  // Off-screen sections skip layout at first (see globals.css). Lay them out one by one once the page has
  // settled, or all at once if a link is clicked first, so in-page jumps start promptly and land exactly.
  useEffect(() => {
    const pending = [...document.querySelectorAll<HTMLElement>("main > section + section")];
    const show = (count: number) => pending.splice(0, count).forEach((el) => (el.style.contentVisibility = "visible"));
    let timer = setTimeout(function next() {
      show(1);
      if (pending.length) timer = setTimeout(next, 150);
    }, 800);
    const all = () => show(Infinity);
    if (location.hash) all();
    addEventListener("click", all, { capture: true, once: true });
    return () => {
      clearTimeout(timer);
      removeEventListener("click", all, true);
    };
  }, []);

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

export function Reveal({ children, className, delay = 0, y = 20 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </m.div>
  );
}

/**
 * Walks 0..last once the element scrolls into view, then stops. `pick` lets the visitor take over.
 * With reduced motion it jumps to `last` and never moves by itself.
 */
export function useSteps(last: number, everyMs: number) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [taken, setTaken] = useState(false);

  useEffect(() => {
    if (!seen || taken || reduced || step >= last) return;
    const t = setTimeout(() => setStep(step + 1), everyMs);
    return () => clearTimeout(t);
  }, [seen, taken, reduced, step, last, everyMs]);

  const pick = (i: number) => {
    setTaken(true);
    setStep(i);
  };
  return { ref, seen, step: reduced && !taken && seen ? last : step, pick };
}

/** Counts 0..beats-1 over and over while the element is on screen. `still` means reduced motion: show the finished state. */
export function useLoop<T extends HTMLElement>(beats: number, everyMs: number) {
  const ref = useRef<T>(null);
  const visible = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!visible || reduced || paused) return;
    const t = setTimeout(() => setTick((tick + 1) % beats), everyMs);
    return () => clearTimeout(t);
  }, [visible, reduced, paused, tick, beats, everyMs]);

  return { ref, tick, jump: setTick, paused, toggle: () => setPaused(!paused), still: !!reduced && visible };
}

export function PauseButton({ paused, onClick, className = "" }: { paused: boolean; onClick: () => void; className?: string }) {
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={paused ? "Play animation" : "Pause animation"}
      className={`grid shrink-0 place-items-center rounded-full bg-line text-navy transition-colors hover:bg-orange ${className}`}
    >
      <Icon className="size-[45%]" fill="currentColor" aria-hidden="true" />
    </button>
  );
}
