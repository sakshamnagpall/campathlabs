"use client";

import { useEffect, useRef, useState } from "react";
import { ClockIcon, ShieldIcon } from "@/components/icons";

type StatCardProps = {
  title: string;
  value: number;
  suffix?: string;
  icon?: "clock" | "shield";
};

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

export function StatCard({ title, value, suffix = "+", icon = "shield" }: StatCardProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(progress * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="glass-tile rounded-[18px] p-4 text-white shadow-[0_8px_20px_rgba(31,40,51,0.18)]"
    >
      <div className="mb-2.5 inline-flex rounded-xl bg-[var(--crimson)]/22 p-2 text-white">
        {icon === "clock" ? <ClockIcon /> : <ShieldIcon />}
      </div>
      <p className="font-stat text-2xl font-bold">
        {count}
        {suffix}
      </p>
      <p className="mt-1 text-sm text-white/80">{title}</p>
    </div>
  );
}

