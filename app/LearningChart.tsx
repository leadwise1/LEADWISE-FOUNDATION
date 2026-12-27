"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import s from "./foundation.module.css";

const months = [
  ["Apr", 0.21],
  ["May", 111.15],
  ["Jun", 137.58],
  ["Jul", 154.55],
  ["Aug", 154.08],
  ["Sep", 108.76],
  ["Oct", 193.83],
] as const;
const peak = Math.max(...months.map(([, hours]) => hours));

export default function LearningChart() {
  const ref = useRef<HTMLElement>(null);
  const [run, setRun] = useState(0);
  useEffect(() => {
    const chart = ref.current;
    if (!chart || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun(1);
          observer.disconnect();
        }
      },
      { threshold: 0.22 },
    );
    observer.observe(chart);
    return () => observer.disconnect();
  }, []);
  return (
    <figure className={s.chart} ref={ref} id="monthly-hours">
      <figcaption>
        <div>
          <h3>Recorded learning hours</h3>
          <p>April–October 2026 · Earlier reporting period</p>
        </div>
        <button
          type="button"
          onClick={() => setRun((n) => n + 1)}
          aria-label="Replay chart animation"
        >
          <RotateCcw size={17} />
          Replay
        </button>
      </figcaption>
      <ul key={run} className={run ? s.play : undefined}>
        {months.map(([month, hours], index) => (
          <li key={month}>
            <span>{month}</span>
            <span aria-hidden="true">
              <i
                style={{
                  width: (hours / 200) * 100 + "%",
                  animationDelay: index * 75 + "ms",
                }}
                data-peak={hours === peak}
              />
            </span>
            <b>{hours.toFixed(2)}</b>
          </li>
        ))}
      </ul>
    </figure>
  );
}
