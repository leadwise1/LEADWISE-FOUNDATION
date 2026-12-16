"use client";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Menu, X, Pause, Play } from "lucide-react";
import { reviews } from "./ReviewsData";
import s from "../app/foundation.module.css";

export function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <nav
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <div className={open ? s.open : undefined}>
        {[
          ["Our foundation", "about"],
          ["Ecosystem", "programs"],
          ["Impact", "impact"],
          ["Perspectives", "perspectives"],
          ["Get involved", "cta"],
        ].map(([label, id]) => (
          <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
export function Updates() {
  const [email, setEmail] = useState("");
  const draft =
    "mailto:mentor@letsleadwise.org?subject=LeadWise%20updates&body=" +
    encodeURIComponent(
      "Please send LeadWise Foundation news and program updates to " +
        email +
        ".",
    );
  return (
    <div>
      <h3>Stay connected</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = draft;
        }}
      >
        <input
          aria-label="Email for foundation updates"
          type="email"
          required
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button aria-label="Open email request">
          <ArrowRight />
        </button>
      </form>
      <small>Send the request in your email app to ask for updates.</small>
    </div>
  );
}
export function Voices() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % reviews.length),
      8000,
    );
    return () => clearInterval(timer);
  }, [playing]);
  function move(delta: number) {
    setPlaying(false);
    setIndex((i) => (i + delta + reviews.length) % reviews.length);
  }
  return (
    <section id="reviews" className={s.voices}>
      <p className={s.label}>Community voices</p>
      <blockquote aria-live={playing ? "off" : "polite"}>
        “{reviews[index].content}”
        <cite>
          {reviews[index].name} · {reviews[index].title} at{" "}
          {reviews[index].company} · {reviews[index].rating}/5
        </cite>
      </blockquote>
      <div>
        <button aria-label="Previous review" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <button
          aria-label={playing ? "Pause reviews" : "Play reviews"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <select
          aria-label="Choose review"
          value={index}
          onChange={(e) => move(Number(e.target.value) - index)}
        >
          {reviews.map((review, i) => (
            <option key={i} value={i}>
              {i + 1} of {reviews.length}
            </option>
          ))}
        </select>
        <button aria-label="Next review" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}
